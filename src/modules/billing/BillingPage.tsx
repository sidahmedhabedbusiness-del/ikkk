import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Crown,
  Check,
  Sparkles,
  Wallet,
  ReceiptText,
  CalendarDays,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
  Gift,
} from 'lucide-react';
import type { BillingPeriod, Invoice, PlanId, Subscription } from '../../core/types/models';
import type { PlanDef } from '../../core/config/plans';
import { PLANS, planById } from '../../core/config/plans';
import { billingService } from '../../core/services/billingService';
import { pageService } from '../../core/services/pageService';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Button, Badge, ConfirmModal, Switch, Spinner, Input, Modal } from '../../shared/components/ui';
import { formatDateAr } from '../../shared/utils/time';

const periodAr = (p: BillingPeriod) => (p === 'monthly' ? 'شهريًا' : 'سنويًا');

interface BillingData {
  subscription: Subscription | null;
  invoices: Invoice[];
  pagesCount: number;
}

export default function BillingPage() {
  const { user, refresh } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [data, setData] = useState<BillingData | null>(null);
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const [checkoutPlan, setCheckoutPlan] = useState<PlanDef | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [canceling, setCanceling] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const [subscription, invoices, pages] = await Promise.all([
      billingService.current(user.id),
      billingService.invoices(user.id),
      pageService.listMine(user.id),
    ]);
    setData({ subscription, invoices, pagesCount: pages.length });
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCancel = async () => {
    if (!user) return;
    setCanceling(true);
    try {
      await billingService.cancel(user.id);
      await Promise.all([load(), refresh()]);
      setCancelOpen(false);
      toast('أُلغي الاشتراك — عُدت للباقة المجانية', 'info');
    } finally {
      setCanceling(false);
    }
  };

  const handleCheckoutSuccess = async () => {
    setCheckoutPlan(null);
    await Promise.all([load(), refresh()]);
    toast('فعّلنا باقتك الجديدة — مبروك الترقية');
  };

  if (!user || !data) {
    return (
      <div className="flex justify-center py-28">
        <Spinner className="size-8 text-primary-600" />
      </div>
    );
  }

  const currentPlan = planById(user.plan);
  const limit = currentPlan.pagesLimit;
  const unlimited = !Number.isFinite(limit);
  const wallet = user.wallet ?? 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-black text-ink-900 sm:text-3xl">الاشتراك والفواتير</h1>
        <p className="mt-1 text-sm text-ink-500">إدارة باقتك، الدفع، وسجل الفواتير — كلها في مكان واحد.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* باقتك الحالية */}
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 p-6 text-white sm:p-7 lg:col-span-2">
          <div className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-primary-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-1/3 size-48 rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge tone="primary" className="border-white/20 bg-white/10 text-white">
                باقتك الحالية
              </Badge>
              <h2 className="mt-3 flex items-center gap-2 font-display text-3xl font-black">
                <Crown className="size-7 text-amber-300" />
                {currentPlan.name}
              </h2>
              <p className="mt-1 text-sm text-white/50">{currentPlan.tagline}</p>
            </div>
            {user.plan !== 'free' && (
              <Button
                variant="outline"
                size="sm"
                className="border-white/20 bg-transparent text-white/80 hover:border-white/40 hover:bg-white/10"
                onClick={() => setCancelOpen(true)}
              >
                إلغاء الاشتراك
              </Button>
            )}
          </div>

          <div className="relative mt-6 space-y-3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/55">
              {data.subscription ? (
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-4" />
                  التجديد القادم: {formatDateAr(data.subscription.renewsAt)}
                  <span className="text-white/35">({periodAr(data.subscription.period)})</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-4" />
                  باقة مجانية — بلا تاريخ تجديد
                </span>
              )}
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-white/50">
                <span>استخدام الصفحات</span>
                <span>{unlimited ? `${data.pagesCount} / غير محدود` : `${data.pagesCount} / ${limit}`}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-primary-400 to-emerald-400 transition-all duration-700"
                  style={{
                    width: unlimited
                      ? '16%'
                      : `${Math.min(100, (data.pagesCount / limit) * 100)}%`,
                  }}
                />
              </div>
            </div>
            {user.plan === 'free' && (
              <p className="flex items-center gap-1.5 text-[11px] text-white/45">
                <Sparkles className="size-3.5 text-amber-300" />
                رقِّ باقتك لإزالة شارة «إطلاق» من صفحاتك وزيادة عدد الصفحات.
              </p>
            )}
          </div>
        </div>

        {/* محفظة الإحالات */}
        <div className="flex flex-col rounded-3xl border border-ink-100 bg-white p-6">
          <span className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Wallet className="size-5" />
          </span>
          <p className="text-[11px] font-bold text-ink-400">رصيد محفظة الإحالات</p>
          <p className="mt-1 font-display text-4xl font-black text-ink-900">
            {wallet}
            <span className="ms-1.5 text-sm font-bold text-ink-400">ر.س</span>
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-400">
            يُخصم تلقائيًا من قيمة أي ترقية. اكسب 25 ر.س عن كل صديق يسجّل عبر رابطك.
          </p>
          <Button variant="secondary" size="sm" className="mt-4 self-start" onClick={() => navigate('/app/referrals')}>
            <Gift className="size-4" />
            ادعُ أصدقاءك واكسب
          </Button>
        </div>
      </div>

      {/* خطط الاشتراك */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-black text-ink-900">الخطط والأسعار</h2>
        <div className="flex items-center rounded-xl bg-ink-100 p-1">
          {(
            [
              { key: 'monthly', label: 'شهري' },
              { key: 'yearly', label: 'سنوي — وفّر شهرين' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              onClick={() => setPeriod(opt.key)}
              className={`rounded-lg px-4 py-2 text-xs font-black transition ${
                period === opt.key ? 'bg-white text-primary-600 shadow-sm' : 'text-ink-500 hover:text-ink-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = user.plan === plan.id;
          const price = period === 'monthly' ? plan.monthly : plan.yearly;
          const monthlyEq = Math.round(plan.yearly / 12);
          const isPopular = plan.id === 'pro';
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative flex flex-col rounded-3xl border bg-white p-6 ${
                isPopular ? 'border-primary-400 shadow-xl shadow-primary-600/10' : 'border-ink-100'
              }`}
            >
              {plan.highlight && (
                <span
                  className={`absolute -top-3 right-5 rounded-full px-3 py-1 text-[10px] font-black text-white ${
                    isPopular ? 'bg-primary-600' : 'bg-ink-800'
                  }`}
                >
                  {plan.highlight}
                </span>
              )}
              <h3 className="font-display text-lg font-black text-ink-900">{plan.name}</h3>
              <p className="text-xs text-ink-400">{plan.tagline}</p>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-black text-ink-900">{price}</span>
                <span className="text-xs font-bold text-ink-400">ر.س / {periodAr(period)}</span>
              </p>
              {period === 'yearly' && plan.monthly > 0 && (
                <p className="mt-0.5 text-[11px] font-bold text-emerald-600">
                  ما يعادل {monthlyEq} ر.س شهريًا فقط
                </p>
              )}
              <ul className="my-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-ink-600">
                    <Check className={`size-4 shrink-0 ${isPopular ? 'text-primary-600' : 'text-emerald-500'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              {isCurrent ? (
                <Button variant="secondary" disabled>
                  باقتك الحالية
                </Button>
              ) : plan.id === 'free' ? (
                <Button variant="ghost" onClick={() => setCancelOpen(true)}>
                  التخفيض للمجانية
                </Button>
              ) : (
                <Button variant={isPopular ? 'primary' : 'dark'} onClick={() => setCheckoutPlan(plan)}>
                  الترقية إلى {plan.name}
                </Button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* الفواتير */}
      <div className="mt-12">
        <h2 className="mb-4 font-display text-xl font-black text-ink-900">سجل الفواتير</h2>
        {data.invoices.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink-200 bg-white/60 px-6 py-10 text-center">
            <ReceiptText className="mx-auto mb-3 size-8 text-ink-300" />
            <p className="text-sm font-bold text-ink-500">لا توجد فواتير بعد</p>
            <p className="mt-1 text-xs text-ink-400">ستظهر هنا كل مدفوعاتك فور إتمامها.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-right text-sm">
                <thead>
                  <tr className="border-b border-ink-100 text-[11px] font-bold text-ink-400">
                    <th className="px-5 py-3">الفاتورة</th>
                    <th className="px-5 py-3">الباقة</th>
                    <th className="px-5 py-3">الفترة</th>
                    <th className="px-5 py-3">المبلغ</th>
                    <th className="px-5 py-3">التاريخ</th>
                    <th className="px-5 py-3">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {data.invoices.map((inv) => (
                    <tr key={inv.id} className="border-b border-ink-50 last:border-0">
                      <td className="px-5 py-3.5 font-bold text-ink-700" dir="ltr">
                        {inv.number}
                      </td>
                      <td className="px-5 py-3.5 text-ink-600">{planById(inv.plan).name}</td>
                      <td className="px-5 py-3.5 text-ink-600">{periodAr(inv.period)}</td>
                      <td className="px-5 py-3.5 font-black text-ink-900">
                        {inv.amount} ر.س
                        {inv.walletApplied > 0 && (
                          <span className="ms-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                            منها {inv.walletApplied} من الرصيد
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[12px] text-ink-400">{formatDateAr(inv.paidAt)}</td>
                      <td className="px-5 py-3.5">
                        <Badge tone="success">مدفوعة</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* نافذة الدفع */}
      {checkoutPlan && (
        <CheckoutModal
          plan={checkoutPlan}
          period={period}
          wallet={wallet}
          userId={user.id}
          userName={user.name}
          onClose={() => setCheckoutPlan(null)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      <ConfirmModal
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={handleCancel}
        loading={canceling}
        title="إلغاء الاشتراك؟"
        message="ستعود فورًا للباقة المجانية: 3 صفحات كحد أقصى وستظهر شارة «إطلاق» على صفحاتك المنشورة. صفحاتك الحالية تبقى محفوظة ولا تُحذف."
        confirmLabel="نعم، إلغاء الاشتراك"
      />
    </div>
  );
}

/* -------------------------------- نافذة الدفع -------------------------------- */

function CheckoutModal({
  plan,
  period,
  wallet,
  userId,
  userName,
  onClose,
  onSuccess,
}: {
  plan: PlanDef;
  period: BillingPeriod;
  wallet: number;
  userId: string;
  userName: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [useWallet, setUseWallet] = useState(wallet > 0);
  const [name, setName] = useState(userName);
  const [number, setNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [error, setError] = useState('');
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  const price = period === 'monthly' ? plan.monthly : plan.yearly;
  const discount = useWallet ? Math.min(wallet, price) : 0;
  const total = price - discount;

  const pay = async () => {
    if (!name.trim() || number.replace(/\s/g, '').length < 12) {
      setError('تحقق من بيانات البطاقة — الرقم أو الاسم غير مكتمل');
      return;
    }
    setError('');
    setStep('processing');
    try {
      const result = await billingService.checkout(userId, plan.id as PlanId, period, discount > 0);
      setInvoice(result.invoice);
      setStep('success');
    } catch (e) {
      setError((e as Error).message);
      setStep('form');
    }
  };

  return (
    <Modal open onClose={step === 'processing' ? () => {} : onClose} title="">
      {step === 'form' && (
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
              <CreditCard className="size-6" />
            </span>
            <div>
              <p className="font-display text-base font-black text-ink-900">
                الترقية إلى باقة {plan.name}
              </p>
              <p className="text-xs text-ink-400">فوترة {periodAr(period)} · إلغاء في أي وقت</p>
            </div>
          </div>

          {/* ملخص */}
          <div className="mb-5 space-y-2 rounded-2xl bg-ink-50 p-4 text-sm">
            <div className="flex justify-between text-ink-600">
              <span>باقة {plan.name} ({periodAr(period)})</span>
              <span className="font-bold">{price} ر.س</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-ink-500">
                خصم من رصيد الإحالات ({wallet} ر.س متاح)
                <Switch checked={useWallet && wallet > 0} onChange={setUseWallet} srLabel="استخدام الرصيد" />
              </span>
              <span className="font-bold text-emerald-600">-{discount} ر.س</span>
            </div>
            <div className="flex justify-between border-t border-ink-200 pt-2 font-black text-ink-900">
              <span>الإجمالي المستحق</span>
              <span>{total} ر.س</span>
            </div>
          </div>

          {/* بطاقة تجريبية */}
          <div className="space-y-3">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم على البطاقة" />
            <Input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="رقم البطاقة"
              dir="ltr"
              className="text-left"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" dir="ltr" className="text-left" />
              <Input value="123" readOnly dir="ltr" className="text-left opacity-60" />
            </div>
          </div>

          {error && <p className="mt-3 text-xs font-bold text-red-600">{error}</p>}

          <div className="mt-5 flex items-center gap-2">
            <Button size="lg" className="flex-1" onClick={pay}>
              {total === 0 ? 'تفعيل مجاني بالرصيد' : `ادفع ${total} ر.س بأمان`}
            </Button>
            <Button size="lg" variant="ghost" onClick={onClose}>
              تراجع
            </Button>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-ink-400">
            <ShieldCheck className="size-3.5 text-emerald-500" />
            بيئة تجريبية آمنة — لن يتم خصم أي مبلغ حقيقي
          </p>
        </div>
      )}

      {step === 'processing' && (
        <div className="flex flex-col items-center py-10 text-center">
          <span className="relative mb-5 flex size-16 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary-200" />
            <span className="relative flex size-14 items-center justify-center rounded-full bg-primary-600 text-white">
              <CreditCard className="size-6" />
            </span>
          </span>
          <p className="font-display text-base font-black text-ink-900">جارٍ معالجة الدفع الآمن…</p>
          <p className="mt-1 text-xs text-ink-400">لا تغلق هذه النافذة</p>
        </div>
      )}

      {step === 'success' && invoice && (
        <div className="flex flex-col items-center py-4 text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="mb-4 flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500"
          >
            <BadgeCheck className="size-9" />
          </motion.span>
          <p className="font-display text-xl font-black text-ink-900">تم تفعيل باقة {plan.name}</p>
          <p className="mt-1.5 text-sm text-ink-500">
            فاتورة <span dir="ltr" className="font-bold">{invoice.number}</span> بقيمة {invoice.amount} ر.س
            {invoice.walletApplied > 0 && ` — خُصم منها ${invoice.walletApplied} ر.س من رصيدك`}
          </p>
          <Button size="lg" className="mt-6 w-full" onClick={onSuccess}>
            تم، لننطلق
          </Button>
        </div>
      )}
    </Modal>
  );
}
