import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gift,
  Copy,
  Link2,
  Users,
  Coins,
  Wallet,
  TrendingUp,
  CheckCircle2,
  Share2,
  MessageCircle,
  Twitter,
  Sparkles,
} from 'lucide-react';
import type { Referral } from '../../core/types/models';
import type { ReferralStats } from '../../core/services/referralService';
import { referralService, referralLink } from '../../core/services/referralService';
import { copyText } from '../../core/services/share';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Button, Spinner } from '../../shared/components/ui';
import { timeAgoAr } from '../../shared/utils/time';

/** برنامج الإحالة: كود خاص، رصيد تلقائي، وتتبع الدعوات */
export default function ReferralsPage() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [referrals, setReferrals] = useState<Referral[] | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    const [s, list] = await Promise.all([referralService.stats(user.id), referralService.list(user.id)]);
    setStats(s);
    setReferrals(list);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const copy = async (text: string, message: string) => {
    const ok = await copyText(text);
    toast(ok ? message : 'تعذّر النسخ، انسخ يدويًا', ok ? 'success' : 'error');
  };

  if (!user || !stats || referrals === null) {
    return (
      <div className="flex justify-center py-28">
        <Spinner className="size-8 text-primary-600" />
      </div>
    );
  }

  const link = referralLink(stats.code);
  const shareText = encodeURIComponent(
    `جرّب منصة «إطلاق» لإنشاء صفحات هبوط عربية مبهرة خلال دقائق — سجّل عبر رابطي: ${link}`,
  );

  const statCards = [
    { icon: Users, label: 'أصدقاء انضموا', value: stats.invited, tone: 'bg-primary-50 text-primary-600' },
    { icon: Coins, label: 'مكافأة كل إحالة', value: `${stats.rewardEach} ر.س`, tone: 'bg-amber-50 text-amber-600' },
    { icon: TrendingUp, label: 'إجمالي ما كسبته', value: `${stats.earned} ر.س`, tone: 'bg-sky-50 text-sky-600' },
    { icon: Wallet, label: 'رصيدك المتاح الآن', value: `${stats.wallet} ر.س`, tone: 'bg-emerald-50 text-emerald-600' },
  ];

  const steps = [
    { icon: Share2, title: 'شارك رابطك', desc: 'أرسله لأصدقائك عبر واتساب أو إكس أو أي مكان.' },
    { icon: Users, title: 'يُسجَّل صديقك', desc: 'عند إنشائه حسابًا عبر رابطك تُحسب لك الإحالة فورًا.' },
    { icon: Coins, title: 'اربح رصيدًا', desc: `${stats.rewardEach} ر.س في محفظتك — تُخصم تلقائيًا من ترقية باقتك.` },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-black text-ink-900 sm:text-3xl">برنامج الإحالة</h1>
        <p className="mt-1 text-sm text-ink-500">ادعُ أصدقاءك إلى «إطلاق» واكسبوا جميعًا — رصيدك يدفع عنك ترقيتك.</p>
      </div>

      {/* كود الإحالة */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-primary-700 via-primary-600 to-fuchsia-600 p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute -left-14 -top-14 size-52 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-white/70">
              <Sparkles className="size-4" />
              كود الإحالة الخاص بك
            </p>
            <p className="font-display text-3xl font-black tracking-wide sm:text-4xl" dir="ltr">
              {stats.code}
            </p>
            <p className="mt-2 max-w-md truncate text-xs text-white/60" dir="ltr">
              {link}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="dark" className="bg-white/15 hover:bg-white/25" onClick={() => copy(stats.code, 'نُسخ كود الإحالة')}>
              <Copy className="size-4" />
              نسخ الكود
            </Button>
            <Button
              className="bg-white text-primary-700 hover:bg-primary-50"
              onClick={() => copy(link, 'نُسخ رابط الدعوة — أرسله لأصدقائك')}
            >
              <Link2 className="size-4" />
              نسخ الرابط
            </Button>
          </div>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2 border-t border-white/15 pt-4">
          <span className="flex items-center text-xs font-bold text-white/60">مشاركة سريعة:</span>
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold transition hover:bg-white/25"
          >
            <MessageCircle className="size-3.5" />
            واتساب
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold transition hover:bg-white/25"
          >
            <Twitter className="size-3.5" />
            إكس (تويتر)
          </a>
        </div>
      </motion.div>

      {/* الإحصائيات */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3.5 rounded-2xl border border-ink-100 bg-white p-4"
            >
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${s.tone}`}>
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-display text-xl font-black leading-none text-ink-900">{s.value}</p>
                <p className="mt-1 text-[11px] font-bold text-ink-400">{s.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* كيف يعمل */}
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="relative rounded-2xl border border-ink-100 bg-white p-5">
              <span className="pointer-events-none absolute left-4 top-3 font-display text-4xl font-black text-ink-100">
                {i + 1}
              </span>
              <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <Icon className="size-5" />
              </span>
              <p className="font-display text-sm font-black text-ink-900">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-500">{s.desc}</p>
            </div>
          );
        })}
      </div>

      {/* سجل الدعوات */}
      <div className="mt-10">
        <h2 className="mb-4 font-display text-xl font-black text-ink-900">دعواتك</h2>
        {referrals.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink-200 bg-white/60 px-6 py-12 text-center">
            <Gift className="mx-auto mb-3 size-9 text-ink-300" />
            <p className="font-display text-base font-black text-ink-700">لا توجد دعوات بعد</p>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-ink-400">
              انسخ رابطك بالأعلى وأرسله لأول صديق — أول {stats.rewardEach} ر.س على بعد دعوة واحدة.
            </p>
            <Button size="sm" className="mt-5" onClick={() => copy(link, 'نُسخ رابط الدعوة')}>
              <Copy className="size-4" />
              نسخ رابط الدعوة
            </Button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white">
            {referrals.map((r, index) => (
              <div
                key={r.id}
                className={`flex items-center gap-4 px-5 py-4 ${index !== referrals.length - 1 ? 'border-b border-ink-50' : ''}`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 font-display text-sm font-black text-primary-700">
                  {r.refereeName.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-ink-900">{r.refereeName}</p>
                  <p className="text-[11px] text-ink-400">انضم {timeAgoAr(r.createdAt)}</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-black text-emerald-600">
                  <CheckCircle2 className="size-3.5" />
                  مسجّل
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-600" dir="ltr">
                  +{r.reward}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
