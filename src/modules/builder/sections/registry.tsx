import type { FC } from 'react';
import {
  PanelsTopLeft,
  LayoutGrid,
  Info,
  MessageSquareQuote,
  Tags,
  CircleHelp,
  Megaphone,
  PanelBottom,
  Rocket,
  Zap,
  ShieldCheck,
  Star,
  Heart,
  Globe,
  BarChart3,
  Smartphone,
  Users,
  Sparkles,
  Check,
  Mail,
  Phone,
  ChevronDown,
  Quote,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SectionContent, SectionType } from '../../../core/types/models';

/**
 * سجل الأقسام (Section Registry)
 * ------------------------------------------------------------
 * نقطة التوسع الرئيسية للمحرر: كل قسم = تعريف حقول + قوائم + مُعرض.
 * لإضافة نوع قسم جديد مستقبلًا: عرفه هنا وأضفه لـ sectionOrder
 * والافتراضيات يتم التعامل معه تلقائيًا في كل واجهات المحرر.
 */

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'image' | 'select' | 'checkbox';
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
}

export interface ListFieldDef {
  key: string;
  label: string;
  addLabel: string;
  itemFields: FieldDef[];
  newItem: () => any;
}

export interface SectionDef {
  type: SectionType;
  label: string;
  description: string;
  icon: LucideIcon;
  fields: FieldDef[];
  lists: ListFieldDef[];
  Renderer: FC<{ content: SectionContent }>;
}

/* --------------------------- أدوات عرض مشتركة --------------------------- */

function Shell({
  children,
  surface = false,
  className = '',
}: {
  children: ReactNode;
  surface?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden px-6 py-14 md:py-20 ${className}`}
      style={surface ? { background: 'var(--pg-surface)' } : undefined}
    >
      <div className="relative mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

function SectionHead({ heading, subheading }: { heading: string; subheading?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2
        className="text-3xl font-black leading-[1.25] md:text-4xl"
        style={{ fontFamily: 'var(--pg-font-display)' }}
      >
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--pg-muted)' }}>
          {subheading}
        </p>
      )}
    </div>
  );
}

function PgButton({
  href,
  children,
  onPrimary = false,
}: {
  href?: string;
  children: ReactNode;
  onPrimary?: boolean;
}) {
  return (
    <a
      href={href || '#'}
      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-black transition-transform hover:-translate-y-0.5"
      style={
        onPrimary
          ? { background: '#ffffff', color: 'var(--pg-primary)', borderRadius: 'var(--pg-radius)' }
          : {
              background: 'var(--pg-primary)',
              color: '#ffffff',
              borderRadius: 'var(--pg-radius)',
              boxShadow: '0 12px 30px -12px var(--pg-primary)',
            }
      }
    >
      {children}
    </a>
  );
}

const card: React.CSSProperties = {
  background: 'var(--pg-surface)',
  border: '1px solid var(--pg-border)',
  borderRadius: 'var(--pg-radius)',
};

const featureIcons: Record<string, LucideIcon> = {
  rocket: Rocket,
  zap: Zap,
  shield: ShieldCheck,
  star: Star,
  heart: Heart,
  globe: Globe,
  chart: BarChart3,
  smartphone: Smartphone,
  users: Users,
  sparkles: Sparkles,
};

const iconOptions = [
  { value: 'rocket', label: 'صاروخ — انطلاق' },
  { value: 'zap', label: 'صاعقة — سرعة' },
  { value: 'shield', label: 'درع — أمان' },
  { value: 'star', label: 'نجمة — تميز' },
  { value: 'heart', label: 'قلب — عناية' },
  { value: 'globe', label: 'كوكب — عولمية' },
  { value: 'chart', label: 'رسم بياني — نمو' },
  { value: 'smartphone', label: 'هاتف — تطبيق' },
  { value: 'users', label: 'مستخدمون — مجتمع' },
  { value: 'sparkles', label: 'بريق — إبداع' },
];

/* ------------------------------- الواجهة ------------------------------- */

const HeroRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const centered = content.layout === 'centered';
  const textBlock = (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : ''}>
      {content.badge && (
        <span
          className="mb-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black"
          style={{
            background: 'color-mix(in srgb, var(--pg-primary) 12%, transparent)',
            color: 'var(--pg-primary)',
          }}
        >
          <Sparkles className="size-3.5" />
          {content.badge}
        </span>
      )}
      <h1
        className="text-4xl font-black leading-[1.2] md:text-[3.4rem] md:leading-[1.15]"
        style={{ fontFamily: 'var(--pg-font-display)' }}
      >
        {content.heading}
      </h1>
      {content.subheading && (
        <p
          className="mt-5 text-lg leading-[1.9]"
          style={{ color: 'var(--pg-muted)' }}
        >
          {content.subheading}
        </p>
      )}
      <div className={`mt-8 flex flex-wrap items-center gap-4 ${centered ? 'justify-center' : ''}`}>
        <PgButton href={content.ctaUrl}>{content.ctaText || 'ابدأ الآن'}</PgButton>
      </div>
      {content.note && (
        <p
          className={`mt-4 flex items-center gap-1.5 text-xs ${centered ? 'justify-center' : ''}`}
          style={{ color: 'var(--pg-muted)' }}
        >
          <Check className="size-4" style={{ color: 'var(--pg-primary)' }} />
          {content.note}
        </p>
      )}
    </div>
  );

  const imageBlock = content.image ? (
    <img
      src={content.image}
      alt=""
      className={centered ? 'mt-14 aspect-[16/8] w-full object-cover' : 'aspect-[4/3] w-full object-cover'}
      style={{
        borderRadius: 'var(--pg-radius)',
        boxShadow: '0 30px 60px -30px rgba(15,13,29,0.45)',
      }}
    />
  ) : null;

  return (
    <Shell>
      {/* توهج خلفي خفيف */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 h-96 w-96 rounded-full blur-[120px]"
        style={{
          insetInlineStart: '-6rem',
          background: 'color-mix(in srgb, var(--pg-primary) 22%, transparent)',
        }}
      />
      {centered ? (
        <div className="relative">
          {textBlock}
          {imageBlock}
        </div>
      ) : (
        <div className="relative grid items-center gap-12 md:grid-cols-2">
          {textBlock}
          {imageBlock}
        </div>
      )}
    </Shell>
  );
};

/* ------------------------------- المميزات ------------------------------- */

const FeaturesRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const items: any[] = content.items ?? [];
  const cols = Number(content.columns) === 2 ? 'md:grid-cols-2' : Number(content.columns) === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3';
  return (
    <Shell surface>
      <SectionHead heading={content.heading} subheading={content.subheading} />
      <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
        {items.map((item, i) => {
          const Icon = featureIcons[item.icon] ?? Sparkles;
          return (
            <div key={i} className="p-6 transition-transform hover:-translate-y-1" style={card}>
              <span
                className="mb-4 flex size-11 items-center justify-center"
                style={{
                  background: 'color-mix(in srgb, var(--pg-primary) 12%, transparent)',
                  color: 'var(--pg-primary)',
                  borderRadius: 'calc(var(--pg-radius) * 0.7)',
                }}
              >
                <Icon className="size-5" />
              </span>
              <h3 className="mb-1.5 text-lg font-black" style={{ fontFamily: 'var(--pg-font-display)' }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--pg-muted)' }}>
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* -------------------------------- من نحن -------------------------------- */

const AboutRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const bullets: string[] = content.bullets ?? [];
  return (
    <Shell>
      <div className="grid items-center gap-12 md:grid-cols-2">
        {content.image && (
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4"
              style={{
                border: '2px solid color-mix(in srgb, var(--pg-primary) 40%, transparent)',
                borderRadius: 'var(--pg-radius)',
              }}
            />
            <img
              src={content.image}
              alt=""
              className="relative aspect-[4/3] w-full object-cover"
              style={{ borderRadius: 'var(--pg-radius)' }}
            />
          </div>
        )}
        <div>
          <h2
            className="mb-4 text-3xl font-black leading-snug md:text-4xl"
            style={{ fontFamily: 'var(--pg-font-display)' }}
          >
            {content.heading}
          </h2>
          <p className="text-base leading-[1.9]" style={{ color: 'var(--pg-muted)' }}>
            {content.text}
          </p>
          {bullets.length > 0 && (
            <ul className="mt-6 space-y-3">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm font-bold">
                  <Check className="size-5 shrink-0" style={{ color: 'var(--pg-primary)' }} />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Shell>
  );
};

/* ---------------------------- آراء العملاء ---------------------------- */

const TestimonialsRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const items: any[] = content.items ?? [];
  return (
    <Shell surface>
      <SectionHead heading={content.heading} />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <figure key={i} className="flex flex-col p-6" style={card}>
            <Quote
              className="mb-4 size-7 -scale-x-100"
              style={{ color: 'color-mix(in srgb, var(--pg-primary) 55%, transparent)' }}
            />
            <blockquote className="flex-1 text-sm leading-[1.9]">{item.text}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t pt-4" style={{ borderColor: 'var(--pg-border)' }}>
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-black"
                style={{
                  background: 'color-mix(in srgb, var(--pg-primary) 14%, transparent)',
                  color: 'var(--pg-primary)',
                }}
              >
                {String(item.name ?? 'ع').charAt(0)}
              </span>
              <span>
                <span className="block text-sm font-black">{item.name}</span>
                <span className="block text-xs" style={{ color: 'var(--pg-muted)' }}>
                  {item.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Shell>
  );
};

/* -------------------------------- الأسعار -------------------------------- */

const PricingRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const plans: any[] = content.plans ?? [];
  return (
    <Shell>
      <SectionHead heading={content.heading} subheading={content.subheading} />
      <div className="grid items-stretch gap-5 md:grid-cols-3">
        {plans.map((plan, i) => {
          const highlighted = !!plan.highlighted;
          const features = String(plan.features ?? '')
            .split('\n')
            .map((f: string) => f.trim())
            .filter(Boolean);
          return (
            <div
              key={i}
              className={`relative flex flex-col p-7 ${highlighted ? 'md:-translate-y-3' : ''}`}
              style={
                highlighted
                  ? {
                      ...card,
                      border: '2px solid var(--pg-primary)',
                      boxShadow: '0 24px 50px -24px var(--pg-primary)',
                    }
                  : card
              }
            >
              {highlighted && (
                <span
                  className="absolute -top-3.5 right-1/2 translate-x-1/2 rounded-full px-3.5 py-1 text-[11px] font-black text-white"
                  style={{ background: 'var(--pg-primary)' }}
                >
                  الأكثر طلبًا
                </span>
              )}
              <h3 className="text-lg font-black" style={{ fontFamily: 'var(--pg-font-display)' }}>
                {plan.name}
              </h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-black" style={{ color: 'var(--pg-primary)', fontFamily: 'var(--pg-font-display)' }}>
                  {plan.price}
                </span>
                <span className="text-sm font-bold">ر.س</span>
                <span className="text-xs" style={{ color: 'var(--pg-muted)' }}>
                  {plan.period}
                </span>
              </p>
              <ul className="my-6 flex-1 space-y-2.5">
                {features.map((f: string, j: number) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 shrink-0" style={{ color: 'var(--pg-primary)' }} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="block py-3 text-center text-sm font-black transition hover:opacity-80"
                style={
                  highlighted
                    ? { background: 'var(--pg-primary)', color: '#fff', borderRadius: 'var(--pg-radius)' }
                    : {
                        border: '1.5px solid var(--pg-primary)',
                        color: 'var(--pg-primary)',
                        borderRadius: 'var(--pg-radius)',
                      }
                }
              >
                {plan.cta || 'اختر الباقة'}
              </a>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------------------- الأسئلة الشائعة ---------------------------- */

const FaqRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const items: any[] = content.items ?? [];
  return (
    <Shell surface>
      <SectionHead heading={content.heading} />
      <div className="mx-auto max-w-3xl space-y-3">
        {items.map((item, i) => (
          <details key={i} className="group px-5 py-4 [&[open]_.faq-chev]:-rotate-180" style={card}>
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-black [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown className="faq-chev size-5 shrink-0 transition-transform duration-200" style={{ color: 'var(--pg-primary)' }} />
            </summary>
            <p className="mt-3 text-sm leading-[1.9]" style={{ color: 'var(--pg-muted)' }}>
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Shell>
  );
};

/* --------------------------- دعوة لإجراء --------------------------- */

const CtaRenderer: FC<{ content: SectionContent }> = ({ content }) => (
  <Shell>
    <div
      className="relative overflow-hidden px-8 py-14 text-center md:py-20"
      style={{
        borderRadius: 'var(--pg-radius)',
        background:
          'linear-gradient(135deg, var(--pg-primary) 0%, color-mix(in srgb, var(--pg-primary) 55%, #d946ef) 100%)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-black/10 blur-2xl"
      />
      <h2
        className="relative mx-auto max-w-2xl text-3xl font-black leading-snug text-white md:text-4xl"
        style={{ fontFamily: 'var(--pg-font-display)' }}
      >
        {content.heading}
      </h2>
      {content.subheading && (
        <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">
          {content.subheading}
        </p>
      )}
      <div className="relative mt-8">
        <PgButton href={content.ctaUrl} onPrimary>
          {content.ctaText || 'ابدأ الآن'}
        </PgButton>
      </div>
    </div>
  </Shell>
);

/* -------------------------------- الذيل -------------------------------- */

const FooterRenderer: FC<{ content: SectionContent }> = ({ content }) => {
  const brand = content.brand || 'صفحتك';
  const year = new Date().getFullYear();
  return (
    <footer className="border-t px-6 py-12" style={{ borderColor: 'var(--pg-border)' }}>
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="mb-3 flex items-center gap-2 font-black" style={{ fontFamily: 'var(--pg-font-display)' }}>
            <span className="size-2.5 rounded-full" style={{ background: 'var(--pg-primary)' }} />
            {brand}
          </p>
          <p className="max-w-xs text-sm leading-[1.9]" style={{ color: 'var(--pg-muted)' }}>
            {content.about}
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-black">تواصل معنا</p>
          <ul className="space-y-2.5 text-sm" style={{ color: 'var(--pg-muted)' }}>
            {content.email && (
              <li className="flex items-center gap-2">
                <Mail className="size-4" style={{ color: 'var(--pg-primary)' }} />
                <span dir="ltr">{content.email}</span>
              </li>
            )}
            {content.phone && (
              <li className="flex items-center gap-2">
                <Phone className="size-4" style={{ color: 'var(--pg-primary)' }} />
                <span dir="ltr">{content.phone}</span>
              </li>
            )}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-black">تابعنا</p>
          <div className="flex gap-2.5">
            {[Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex size-10 items-center justify-center transition hover:opacity-70"
                style={{
                  background: 'color-mix(in srgb, var(--pg-primary) 10%, transparent)',
                  color: 'var(--pg-primary)',
                  borderRadius: 'calc(var(--pg-radius) * 0.7)',
                }}
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p
        className="mx-auto mt-10 w-full max-w-6xl border-t pt-6 text-center text-xs"
        style={{ borderColor: 'var(--pg-border)', color: 'var(--pg-muted)' }}
      >
        © {year} {brand} — جميع الحقوق محفوظة
      </p>
    </footer>
  );
};

/* ------------------------------ السجل النهائي ------------------------------ */

export const sectionRegistry: Record<SectionType, SectionDef> = {
  hero: {
    type: 'hero',
    label: 'الواجهة الرئيسية',
    description: 'العنوان والصورة والزر الأول',
    icon: PanelsTopLeft,
    Renderer: HeroRenderer,
    fields: [
      {
        key: 'layout',
        label: 'نمط العرض',
        type: 'select',
        options: [
          { value: 'split', label: 'نص وصورة جنبًا إلى جنب' },
          { value: 'centered', label: 'متمركز مع صورة عريضة' },
        ],
      },
      { key: 'badge', label: 'الشارة العلوية', type: 'text', placeholder: 'مثال: إطلاق جديد' },
      { key: 'heading', label: 'العنوان الرئيسي', type: 'textarea' },
      { key: 'subheading', label: 'الوصف', type: 'textarea' },
      { key: 'ctaText', label: 'نص الزر الرئيسي', type: 'text' },
      { key: 'ctaUrl', label: 'رابط الزر', type: 'text', placeholder: 'https://example.com' },
      { key: 'note', label: 'ملاحظة صغيرة تحت الزر', type: 'text' },
      { key: 'image', label: 'الصورة الرئيسية', type: 'image' },
    ],
    lists: [],
  },
  features: {
    type: 'features',
    label: 'المميزات',
    description: 'شبكة مزايا مع أيقونات',
    icon: LayoutGrid,
    Renderer: FeaturesRenderer,
    fields: [
      { key: 'heading', label: 'عنوان القسم', type: 'text' },
      { key: 'subheading', label: 'وصف مختصر', type: 'text' },
      {
        key: 'columns',
        label: 'عدد الأعمدة',
        type: 'select',
        options: [
          { value: '2', label: 'عمودان' },
          { value: '3', label: '3 أعمدة' },
          { value: '4', label: '4 أعمدة' },
        ],
      },
    ],
    lists: [
      {
        key: 'items',
        label: 'المميزات',
        addLabel: 'إضافة ميزة',
        newItem: () => ({ icon: 'sparkles', title: 'ميزة جديدة', description: 'اكتب وصفًا مختصرًا للميزة هنا.' }),
        itemFields: [
          { key: 'icon', label: 'الأيقونة', type: 'select', options: iconOptions },
          { key: 'title', label: 'العنوان', type: 'text' },
          { key: 'description', label: 'الوصف', type: 'textarea' },
        ],
      },
    ],
  },
  about: {
    type: 'about',
    label: 'من نحن',
    description: 'قصة وصورة ونقاط قوة',
    icon: Info,
    Renderer: AboutRenderer,
    fields: [
      { key: 'heading', label: 'العنوان', type: 'text' },
      { key: 'text', label: 'النص', type: 'textarea' },
      { key: 'image', label: 'الصورة', type: 'image' },
    ],
    lists: [
      {
        key: 'bullets',
        label: 'نقاط القوة',
        addLabel: 'إضافة نقطة',
        newItem: () => 'نقطة قوة جديدة',
        itemFields: [],
      },
    ],
  },
  testimonials: {
    type: 'testimonials',
    label: 'آراء العملاء',
    description: 'بطاقات توصية وشهادات',
    icon: MessageSquareQuote,
    Renderer: TestimonialsRenderer,
    fields: [{ key: 'heading', label: 'عنوان القسم', type: 'text' }],
    lists: [
      {
        key: 'items',
        label: 'الآراء',
        addLabel: 'إضافة رأي',
        newItem: () => ({ name: 'عميل جديد', role: 'المنصب', text: 'اكتب نص الشهادة هنا…' }),
        itemFields: [
          { key: 'name', label: 'الاسم', type: 'text' },
          { key: 'role', label: 'المنصب', type: 'text' },
          { key: 'text', label: 'نص الشهادة', type: 'textarea' },
        ],
      },
    ],
  },
  pricing: {
    type: 'pricing',
    label: 'الأسعار والباقات',
    description: 'بطاقات أسعار مع باقة مميزة',
    icon: Tags,
    Renderer: PricingRenderer,
    fields: [
      { key: 'heading', label: 'عنوان القسم', type: 'text' },
      { key: 'subheading', label: 'وصف مختصر', type: 'text' },
    ],
    lists: [
      {
        key: 'plans',
        label: 'الباقات',
        addLabel: 'إضافة باقة',
        newItem: () => ({
          name: 'باقة جديدة',
          price: '99',
          period: '/شهريًا',
          features: 'ميزة أولى\nميزة ثانية',
          cta: 'اختر الباقة',
          highlighted: false,
        }),
        itemFields: [
          { key: 'name', label: 'اسم الباقة', type: 'text' },
          { key: 'price', label: 'السعر (ر.س)', type: 'text' },
          { key: 'period', label: 'فترة الدفع', type: 'text', placeholder: '/شهريًا' },
          { key: 'features', label: 'المزايا (سطر لكل ميزة)', type: 'textarea' },
          { key: 'cta', label: 'نص الزر', type: 'text' },
          { key: 'highlighted', label: 'باقة مميزة (تظهر بإطار)', type: 'checkbox' },
        ],
      },
    ],
  },
  faq: {
    type: 'faq',
    label: 'الأسئلة الشائعة',
    description: 'أسئلة وأجوبة قابلة للطي',
    icon: CircleHelp,
    Renderer: FaqRenderer,
    fields: [{ key: 'heading', label: 'عنوان القسم', type: 'text' }],
    lists: [
      {
        key: 'items',
        label: 'الأسئلة',
        addLabel: 'إضافة سؤال',
        newItem: () => ({ question: 'سؤال جديد؟', text: '', answer: 'اكتب الإجابة هنا…' }),
        itemFields: [
          { key: 'question', label: 'السؤال', type: 'text' },
          { key: 'answer', label: 'الإجابة', type: 'textarea' },
        ],
      },
    ],
  },
  cta: {
    type: 'cta',
    label: 'دعوة لإجراء',
    description: 'لفتة ختامية بزر واضح',
    icon: Megaphone,
    Renderer: CtaRenderer,
    fields: [
      { key: 'heading', label: 'العنوان', type: 'textarea' },
      { key: 'subheading', label: 'الوصف', type: 'textarea' },
      { key: 'ctaText', label: 'نص الزر', type: 'text' },
      { key: 'ctaUrl', label: 'رابط الزر', type: 'text', placeholder: 'https://example.com' },
    ],
    lists: [],
  },
  footer: {
    type: 'footer',
    label: 'الذيل',
    description: 'نبذة وبيانات التواصل والحقوق',
    icon: PanelBottom,
    Renderer: FooterRenderer,
    fields: [
      { key: 'about', label: 'نبذة مختصرة', type: 'textarea' },
      { key: 'email', label: 'البريد الإلكتروني', type: 'text', placeholder: 'hello@example.com' },
      { key: 'phone', label: 'رقم الجوال', type: 'text', placeholder: '+966 5x xxx xxxx' },
    ],
    lists: [],
  },
};
