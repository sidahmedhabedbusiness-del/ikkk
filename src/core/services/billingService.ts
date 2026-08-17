import type { BillingPeriod, ID, Invoice, PlanId, Subscription, User } from '../types/models';
import { STORAGE_KEYS } from '../config/app';
import { db, delay } from './storage';
import { planById } from '../config/plans';
import { uid } from '../../shared/utils/id';

/**
 * خدمة الاشتراكات والفوترة (تجريبية — بوابة دفع محاكاة)
 * ------------------------------------------------------------
 * عند ربط بوابة دفع حقيقية (Stripe / مدى / HyperPay) يُستبدل
 * تنفيذ checkout فقط ويبقى العقد كما هو.
 */

export interface CheckoutResult {
  invoice: Invoice;
  subscription: Subscription;
}

export interface IBillingService {
  /** باقة المستخدم الحالية (متزامن — يستخدمها pageService للحدود) */
  planOf(userId: ID): PlanId;
  current(userId: ID): Promise<Subscription | null>;
  invoices(userId: ID): Promise<Invoice[]>;
  checkout(userId: ID, planId: PlanId, period: BillingPeriod, useWallet: boolean): Promise<CheckoutResult>;
  cancel(userId: ID): Promise<void>;
}

class LocalBillingService implements IBillingService {
  private readUsers(): User[] {
    return db.read<User[]>(STORAGE_KEYS.users, []);
  }

  private writeUsers(users: User[]): void {
    db.write(STORAGE_KEYS.users, users);
  }

  private readSubs(): Subscription[] {
    return db.read<Subscription[]>(STORAGE_KEYS.subscriptions, []);
  }

  private readInvoices(): Invoice[] {
    return db.read<Invoice[]>(STORAGE_KEYS.invoices, []);
  }

  planOf(userId: ID): PlanId {
    const plan = this.readUsers().find((u) => u.id === userId)?.plan;
    return plan === 'pro' || plan === 'business' ? plan : 'free';
  }

  async current(userId: ID): Promise<Subscription | null> {
    await delay(250);
    return (
      this.readSubs()
        .filter((s) => s.userId === userId && s.status === 'active')
        .sort((a, b) => b.startedAt.localeCompare(a.startedAt))[0] ?? null
    );
  }

  async invoices(userId: ID): Promise<Invoice[]> {
    await delay(250);
    return this.readSubsInvoicesSorted(userId);
  }

  private readSubsInvoicesSorted(userId: ID): Invoice[] {
    return this.readInvoices()
      .filter((i) => i.userId === userId)
      .sort((a, b) => b.paidAt.localeCompare(a.paidAt));
  }

  async checkout(
    userId: ID,
    planId: PlanId,
    period: BillingPeriod,
    useWallet: boolean,
  ): Promise<CheckoutResult> {
    if (planId === 'free') throw new Error('الباقة المجانية لا تحتاج إلى دفع');

    const plan = planById(planId);
    const users = this.readUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) throw new Error('المستخدم غير موجود');

    const user = users[idx];
    const price = period === 'monthly' ? plan.monthly : plan.yearly;
    const wallet = typeof user.wallet === 'number' ? user.wallet : 0;
    const walletApplied = useWallet ? Math.min(wallet, price) : 0;
    const total = price - walletApplied;

    // محاكاة معالجة بوابة الدفع
    await delay(1700);

    const now = new Date();
    const renews = new Date(now.getTime());
    renews.setDate(renews.getDate() + (period === 'monthly' ? 30 : 365));

    // إنهاء أي اشتراك نشط سابق
    const subs = this.readSubs().map((s) =>
      s.userId === userId && s.status === 'active'
        ? { ...s, status: 'canceled' as const, canceledAt: now.toISOString() }
        : s,
    );

    const subscription: Subscription = {
      id: uid('sub'),
      userId,
      plan: planId,
      period,
      amount: total,
      status: 'active',
      startedAt: now.toISOString(),
      renewsAt: renews.toISOString(),
    };

    const seq = String(this.readInvoices().length + 1).padStart(3, '0');
    const invoice: Invoice = {
      id: uid('inv'),
      number: `INV-${now.getFullYear()}-${seq}`,
      userId,
      plan: planId,
      period,
      amount: total,
      walletApplied,
      status: 'paid',
      paidAt: now.toISOString(),
    };

    users[idx] = { ...user, plan: planId, wallet: wallet - walletApplied };

    db.write(STORAGE_KEYS.subscriptions, [subscription, ...subs]);
    db.write(STORAGE_KEYS.invoices, [invoice, ...this.readInvoices()]);
    this.writeUsers(users);

    return { invoice, subscription };
  }

  async cancel(userId: ID): Promise<void> {
    await delay(500);
    const now = new Date().toISOString();
    const subs = this.readSubs().map((s) =>
      s.userId === userId && s.status === 'active'
        ? { ...s, status: 'canceled' as const, canceledAt: now }
        : s,
    );
    db.write(STORAGE_KEYS.subscriptions, subs);

    const users = this.readUsers().map((u) =>
      u.id === userId ? { ...u, plan: 'free' as const } : u,
    );
    this.writeUsers(users);
  }
}

export const billingService: IBillingService = new LocalBillingService();
