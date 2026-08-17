import type { ID, Referral, User } from '../types/models';
import { STORAGE_KEYS, REFERRAL_REWARD } from '../config/app';
import { db, delay } from './storage';
import { uid } from '../../shared/utils/id';

/**
 * خدمة برنامج الإحالة
 * ------------------------------------------------------------
 * كود فريد لكل مستخدم، ورصيد محفظة تلقائي عند كل تسجيل عبر الرابط،
 * الرصيد يُخصم من ترقية الباقة (billingService).
 */

/** كود إحالة ثابت مشتق من معرف المستخدم */
export function makeReferralCode(userId: string): string {
  const base = userId.replace(/[^a-z0-9]/gi, '').toUpperCase();
  return `ITLQ-${base.slice(-5)}`;
}

/** رابط التسجيل عبر الإحالة */
export function referralLink(code: string): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#/register?ref=${code}`;
}

export interface ReferralStats {
  code: string;
  invited: number;
  rewardEach: number;
  earned: number;
  wallet: number;
}

export interface IReferralService {
  lookup(code: string): Promise<User | null>;
  stats(userId: ID): Promise<ReferralStats>;
  list(userId: ID): Promise<Referral[]>;
  attribute(code: string, referee: User): Promise<boolean>;
}

class LocalReferralService implements IReferralService {
  private readUsers(): User[] {
    return db.read<User[]>(STORAGE_KEYS.users, []);
  }

  private writeUsers(users: User[]): void {
    db.write(STORAGE_KEYS.users, users);
  }

  private readReferrals(): Referral[] {
    return db.read<Referral[]>(STORAGE_KEYS.referrals, []);
  }

  async lookup(code: string): Promise<User | null> {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return null;
    return this.readUsers().find((u) => u.referralCode?.toUpperCase() === normalized) ?? null;
  }

  async stats(userId: ID): Promise<ReferralStats> {
    await delay(300);
    const user = this.readUsers().find((u) => u.id === userId);
    const mine = this.readReferrals().filter((r) => r.referrerId === userId);
    return {
      code: user?.referralCode ?? makeReferralCode(userId),
      invited: mine.length,
      rewardEach: REFERRAL_REWARD,
      earned: mine.reduce((sum, r) => sum + r.reward, 0),
      wallet: user?.wallet ?? 0,
    };
  }

  async list(userId: ID): Promise<Referral[]> {
    await delay(300);
    return this.readReferrals()
      .filter((r) => r.referrerId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  /** تُستدعى بعد تسجيل مستخدم جديد عبر رابط إحالة */
  async attribute(code: string, referee: User): Promise<boolean> {
    const referrer = await this.lookup(code);
    if (!referrer || referrer.id === referee.id) return false;

    const referrals = this.readReferrals();
    if (referrals.some((r) => r.refereeId === referee.id)) return false;

    const referral: Referral = {
      id: uid('ref'),
      referrerId: referrer.id,
      refereeId: referee.id,
      refereeName: referee.name,
      reward: REFERRAL_REWARD,
      createdAt: new Date().toISOString(),
    };
    db.write(STORAGE_KEYS.referrals, [referral, ...referrals]);

    // إضافة المكافأة لمحفظة المُحيل + وسم المُحال
    const users = this.readUsers();
    const updated = users.map((u) => {
      if (u.id === referrer.id) return { ...u, wallet: (u.wallet ?? 0) + REFERRAL_REWARD };
      if (u.id === referee.id) return { ...u, referredBy: referrer.id };
      return u;
    });
    this.writeUsers(updated);
    return true;
  }
}

export const referralService: IReferralService = new LocalReferralService();
