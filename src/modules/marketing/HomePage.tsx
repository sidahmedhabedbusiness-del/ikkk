import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserPlus,
  KeyRound,
  PencilRuler,
  Save,
  Globe,
  Share2,
  Trash2,
  Copy,
  MonitorPlay,
  Palette,
  LayoutTemplate,
  FolderKanban,
  ArrowLeft,
  Rocket,
  Sparkles,
  Blocks,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LandingPage, TemplateDef } from '../../core/types/models';
import { templateService } from '../../core/services/templateService';
import { useAuth } from '../../core/store/AuthContext';
import { Logo } from '../../shared/components/Logo';
import { Button, Badge } from '../../shared/components/ui';
import { PageRenderer } from '../builder/renderer/PageRenderer';

/** الصفحة التسويقية للمنتج نفسه — الواجهة العامة */

const features: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: UserPlus, title: 'إنشاء حساب فوري', desc: 'سجّل بالبريد فقط وابدأ العمل في الحال.' },
  { icon: KeyRound, title: 'تسجيل دخول آمن', desc: 'جلسات محفوظة وإمكانية ربط مصادقة متقدمة لاحقًا.' },
  { icon: LayoutTemplate, title: 'إنشاء صفحات هبوط', desc: 'من صفحة فارغة أو قالب عربي احترافي جاهز.' },
  { icon: PencilRuler, title: 'تعديل مرن', desc: 'حرّر النصوص والصور والأقسام بلا قيود.' },
  { icon: MonitorPlay, title: 'معاينة مباشرة', desc: 'شاهد كل تغيير لحظيًا على الجوال والحاسب.' },
  { icon: Save, title: 'حفظ موثوق', desc: 'احفظ مسوداتك وعد لها متى شئت.' },
  { icon: Globe, title: 'نشر بنقرة واحدة', desc: 'صفحتك مباشرة برابط عام في ثانية.' },
  { icon: Share2, title: 'مشاركة الرابط', desc: 'انسخ رابط المشاركة وأرسله لعملائك.' },
  { icon: Palette, title: 'تخصيص التصميم', desc: 'ألوان، خطوط عربية، وضع داكن، واستدارة زوايا.' },
  { icon: Copy, title: 'نسخ وتكرار', desc: 'كرّر أي صفحة ناجحة لحملة جديدة في لحظة.' },
  { icon: Trash2, title: 'حذف وإدارة', desc: 'إدارة كاملة لصفحاتك من لوحة واحدة.' },
  { icon: Blocks, title: 'جاهز للتوسّع', desc: 'بنية وحدات تستقبل لوحة الإدارة والمدفوعات.' },
];

const steps = [
  { num: '1', title: 'اختر قالبًا', desc: 'ستة قوالب عربية مصممة لمجالات مختلفة — أو ابدأ من صفحة فارغة.' },
  { num: '2', title: 'خصّص كل تفصيلة', desc: 'عدّل النصوص والألوان والخطوط وشاهد النتيجة مباشرة في المعاينة.' },
  { num: '3', title: 'انشر وشارك', desc: 'بنقرة واحدة تصبح صفحتك مباشرة برابط جاهز للمشاركة.' },
];

function buildMockPage(tpl: TemplateDef): LandingPage {
  return {
    id: 'mock',
    ownerId: 'mock',
    title: tpl.blueprint.title,
    slug: 'demo',
    description: '',
    status: 'published',
    design: tpl.blueprint.design,
    sections: tpl.blueprint.sections.map((s) => ({
      ...s,
      enabled: s.type === 'hero' || s.type === 'features',
    })),
    views: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

export default function HomePage() {
  const { user } = useAuth();
  const [templates, setTemplates] = useState<TemplateDef[]>([]);

  useEffect(() => {
    templateService.list().then(setTemplates);
  }, []);

  const mock = templates.length ? buildMockPage(templates[0]) : null;

  return (
    <div className="min-h-screen bg-paper">
      {/* ======================= الواجهة ======================= */}
      <div className="relative overflow-hidden bg-ink-950">
        {/* توهجات */}
        <div className="animate-drift pointer-events-none absolute -top-32 right-[10%] size-[420px] rounded-full bg-primary-600/30 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 left-[5%] size-[380px] rounded-full bg-fuchsia-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 size-[300px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

        {/* التنقل */}
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
          <Logo light />
          <nav className="hidden items-center gap-7 text-sm font-bold text-white/70 md:flex">
            <a href="#features" className="transition hover:text-white">المزايا</a>
            <a href="#how" className="transition hover:text-white">كيف يعمل</a>
            <a href="#templates" className="transition hover:text-white">القوالب</a>
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <Link to="/app">
                <Button size="sm">لوحة التحكم</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-white/80 hover:bg-white/10 hover:text-white">
                    دخول
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">ابدأ مجانًا</Button>
                </Link>
              </>
            )}
          </div>
        </header>

        {/* العنوان */}
        <div className="relative z-10 mx-auto max-w-4xl px-5 pb-10 pt-10 text-center sm:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-white/85 backdrop-blur">
              <Sparkles className="size-3.5 text-primary-300" />
              منشئ صفحات هبوط عربي — بدون برمجة
            </span>
            <h1 className="font-display text-4xl font-black leading-[1.25] text-white sm:text-6xl sm:leading-[1.2]">
              أطلق صفحة هبوط
              <span className="bg-gradient-to-l from-primary-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
                {' '}
                تُبهر زوّارك
              </span>
              ، في دقائق
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-[1.9] text-white/60 sm:text-lg">
              اختر قالبًا، خصّص التصميم، وانشر برابط عام — كل ذلك من متصفحك،
              بواجهة عربية صُمّمت لك.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to={user ? '/app' : '/register'}>
                <Button size="lg">
                  <Rocket className="size-5" />
                  أنشئ صفحتك مجانًا
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10">
                  جرّب الحساب التجريبي
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-bold text-white/45">
              <span>بدون بطاقة ائتمانية</span>
              <span className="size-1 rounded-full bg-white/25" />
              <span>نشر فوري برابط عام</span>
              <span className="size-1 rounded-full bg-white/25" />
              <span>معاينة مباشرة</span>
            </div>
          </motion.div>
        </div>

        {/* متصفح تجريبي حي */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 mx-auto w-full max-w-4xl px-5"
        >
          <div className="animate-float-slow overflow-hidden rounded-t-2xl border border-white/10 bg-white shadow-2xl shadow-primary-900/40">
            <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-50 px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-red-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="mx-auto rounded-lg bg-white px-6 py-1 text-[10px] font-bold text-ink-400 shadow-sm" dir="ltr">
                itlaq.app/p/your-brand
              </span>
            </div>
            <div className="pointer-events-none relative h-[360px] select-none overflow-hidden sm:h-[420px]">
              {mock && <PageRenderer page={mock} />}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* ======================= المزايا ======================= */}
      <section id="features" className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
        <motion.div {...fadeUp} className="mx-auto mb-14 max-w-2xl text-center">
          <Badge tone="primary">كل شيء مبني لك</Badge>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl">
            كل ما تحتاجه لإطلاق صفحتك
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
            من إنشاء الحساب حتى مشاركة الرابط — رحلة كاملة مصممة بعناية، وبنية جاهزة للمستقبل.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: (i % 4) * 0.06 }}
                className="group rounded-3xl border border-ink-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5"
              >
                <span className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mb-1.5 font-display text-[15px] font-black text-ink-900">{f.title}</h3>
                <p className="text-[13px] leading-relaxed text-ink-500">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ======================= كيف يعمل ======================= */}
      <section id="how" className="border-y border-ink-100 bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5">
          <motion.div {...fadeUp} className="mx-auto mb-14 max-w-xl text-center">
            <Badge tone="primary">ثلاث خطوات فقط</Badge>
            <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl">كيف يعمل؟</h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.12 }}
                className="relative rounded-3xl bg-paper p-7"
              >
                <span className="pointer-events-none absolute -top-3 left-5 font-display text-7xl font-black text-primary-100">
                  {s.num}
                </span>
                <h3 className="relative mb-2.5 font-display text-xl font-black text-ink-900">{s.title}</h3>
                <p className="relative text-sm leading-[1.9] text-ink-500">{s.desc}</p>
                {i < 2 && (
                  <ArrowLeft className="absolute -left-6 top-1/2 hidden size-5 -translate-y-1/2 text-ink-300 md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= القوالب ======================= */}
      <section id="templates" className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-24">
        <motion.div {...fadeUp} className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="primary">قوالب جاهزة</Badge>
            <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl">
              ابدأ من تصميم يليق بمشروعك
            </h2>
          </div>
          <Link to={user ? '/app/templates' : '/register'}>
            <Button variant="outline">
              تصفّح كل القوالب
              <ArrowLeft className="size-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.div {...fadeUp} className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2">
          {templates.map((tpl) => (
            <Link
              key={tpl.id}
              to={user ? '/app/templates' : '/register'}
              className="group relative h-52 w-72 shrink-0 snap-start overflow-hidden rounded-3xl"
            >
              <img src={tpl.image} alt={tpl.name} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
              <div className="absolute bottom-4 right-4 text-right">
                <span className="mb-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-black text-white" style={{ background: tpl.accent }}>
                  {tpl.category}
                </span>
                <p className="font-display text-lg font-black text-white">{tpl.name}</p>
              </div>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* ======================= دعوة ختامية ======================= */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-24">
        <motion.div {...fadeUp} className="relative overflow-hidden rounded-[2.5rem]">
          <img src="/images/hero-art.png" alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-ink-950/80 via-ink-950/60 to-primary-950/70" />
          <div className="relative px-8 py-16 text-center sm:py-20">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-black leading-snug text-white sm:text-5xl sm:leading-snug">
              فكرتك القادمة تستحق صفحة تليق بها
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              انضم إلى المبدعين وأصحاب المشاريع الذين يطلقون أفكارهم بثقة كل يوم.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to={user ? '/app' : '/register'}>
                <Button size="lg">
                  <Rocket className="size-5" />
                  ابدأ الآن — مجانًا
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ======================= الذيل ======================= */}
      <footer className="border-t border-white/10 bg-ink-950 py-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 text-center">
          <Logo light />
          <p className="max-w-md text-xs leading-relaxed text-white/45">
            منصة عربية لإنشاء ونشر صفحات الهبوط بنقرات بسيطة — ببنية تقنية جاهزة للوحة الإدارة، الإحصائيات، والمدفوعات قريبًا.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['إدارة المستخدمين', 'الإحصائيات', 'المدفوعات'].map((m) => (
              <span key={m} className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold text-white/50">
                {m} · قريبًا
              </span>
            ))}
          </div>
          <p className="text-[11px] text-white/30">© {new Date().getFullYear()} إطلاق — جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
