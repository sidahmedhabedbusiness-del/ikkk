import type { DesignSettings, PageSection, SectionContent, SectionType } from '../types/models';
import { uid } from '../../shared/utils/id';

/**
 * المحتوى الافتراضي لكل نوع قسم.
 * نفصله هنا (core) حتى تستخدمه الخدمات والقوالب والمحرر
 * من مصدر واحد دون اعتماديات دائرية.
 */

export const sectionOrder: SectionType[] = [
  'hero',
  'features',
  'about',
  'testimonials',
  'pricing',
  'faq',
  'cta',
  'footer',
];

export const sectionDefaults: Record<SectionType, () => SectionContent> = {
  hero: () => ({
    layout: 'split',
    badge: 'إطلاق جديد',
    heading: 'حوّل فكرتك إلى صفحة تُبهر زوّارك',
    subheading:
      'اكتب هنا وصفًا موجزًا يشرح قيمة منتجك أو خدمتك، ولماذا يجب على الزائر اتخاذ الخطوة التالية الآن.',
    ctaText: 'ابدأ الآن مجانًا',
    ctaUrl: '#',
    note: 'بدون بطاقة ائتمانية · إلغاء في أي وقت',
    image: '/images/tpl-business.jpg',
  }),
  features: () => ({
    heading: 'لماذا تختارنا؟',
    subheading: 'كل ما تحتاجه لتنمو بثقة، في مكان واحد.',
    columns: 3,
    items: [
      {
        icon: 'rocket',
        title: 'انطلاقة سريعة',
        description: 'ابدأ خلال دقائق دون أي تعقيد تقني أو إعدادات مسبقة.',
      },
      {
        icon: 'shield',
        title: 'موثوقية عالية',
        description: 'بنية مستقرة تضمن بقاء صفحتك متاحة على مدار الساعة.',
      },
      {
        icon: 'chart',
        title: 'نتائج قابلة للقياس',
        description: 'تابع أداء صفحتك واتخذ قرارات مبنية على الأرقام.',
      },
    ],
  }),
  about: () => ({
    heading: 'قصتنا',
    text: 'بدأنا بفكرة بسيطة: أن تكون التقنية في خدمة الجميع لا العكس. واليوم نساعد مئات العملاء على التعبير عن أفكارهم بأجمل شكل ممكن، ونحوّل التحديات اليومية إلى تجارب سلسة لا تُنسى.',
    bullets: ['فريق شغوف بأدق التفاصيل', 'خبرة تتجاوز 8 سنوات', 'أكثر من 1200 عميل سعيد'],
    image: '/images/tpl-course.jpg',
  }),
  testimonials: () => ({
    heading: 'ماذا يقول عملاؤنا؟',
    items: [
      {
        name: 'سارة العتيبي',
        role: 'مديرة تسويق',
        text: 'تجربة رائعة من البداية للنهاية. أنجزنا صفحة الحملة في يوم واحد وكانت النتائج فوق المتوقع.',
      },
      {
        name: 'محمد الهاشمي',
        role: 'صاحب متجر إلكتروني',
        text: 'أخيرًا أداة عربية تفهم احتياجاتنا. الدعم سريع والواجهة أسهل مما تخيلت.',
      },
      {
        name: 'نورة القحطاني',
        role: 'رائدة أعمال',
        text: 'ضاعفنا معدل التسجيلات ثلاث مرات بعد إعادة تصميم صفحة الهبوط بهذه المنصة.',
      },
    ],
  }),
  pricing: () => ({
    heading: 'باقات تناسب الجميع',
    subheading: 'أسعار واضحة، بدون مفاجآت وبدون رسوم خفية.',
    plans: [
      {
        name: 'الأساسية',
        price: '29',
        period: '/شهريًا',
        features: 'صفحة هبوط واحدة\nقوالب أساسية\nدعم عبر البريد',
        cta: 'ابدأ الآن',
        highlighted: false,
      },
      {
        name: 'الاحترافية',
        price: '79',
        period: '/شهريًا',
        features: '10 صفحات هبوط\nجميع القوالب\nنطاق مخصص\nدعم ذو أولوية',
        cta: 'اشترك الآن',
        highlighted: true,
      },
      {
        name: 'الشركات',
        price: '199',
        period: '/شهريًا',
        features: 'صفحات غير محدودة\nمدير حساب خاص\nتكاملات متقدمة\nتقارير مخصصة',
        cta: 'تواصل معنا',
        highlighted: false,
      },
    ],
  }),
  faq: () => ({
    heading: 'الأسئلة الشائعة',
    items: [
      {
        question: 'هل أحتاج إلى خبرة برمجية؟',
        answer: 'إطلاقًا. صُممت المنصة لتكون بسيطة: عدّل النصوص والألوان وشاهد النتيجة مباشرة.',
      },
      {
        question: 'هل يمكنني إلغاء اشتراكي في أي وقت؟',
        answer: 'نعم، يمكنك الإلغاء بضغطة واحدة من لوحة التحكم دون أي التزامات إضافية.',
      },
      {
        question: 'هل يمكن تعديل الصفحة بعد نشرها؟',
        answer: 'بالتأكيد، أي تعديل تحفظه ينعكس على صفحتك المنشورة فورًا دون تغيير الرابط.',
      },
      {
        question: 'كيف أتواصل مع فريق الدعم؟',
        answer: 'فريقنا متاح على مدار الساعة عبر البريد والمحادثة المباشرة لأي استفسار.',
      },
    ],
  }),
  cta: () => ({
    heading: 'جاهز للانطلاق؟',
    subheading: 'أنشئ صفحتك الأولى اليوم وانضم إلى آلاف المبدعين الذين يطلقون أفكارهم بثقة.',
    ctaText: 'أنشئ صفحتك مجانًا',
    ctaUrl: '#',
  }),
  footer: () => ({
    about: 'منصة عربية تساعدك على إنشاء صفحات هبوط احترافية خلال دقائق، دون أي خبرة برمجية.',
    email: 'hello@example.com',
    phone: '+966 55 123 4567',
  }),
};

/**
 * يبني القائمة الكاملة للأقسام (الثمانية) بترتيب ثابت.
 * الأقسام غير المفعّلة تبقى موجودة حتى يفعّلها المستخدم لاحقًا.
 */
export function buildSections(enabled: SectionType[]): PageSection[] {
  return sectionOrder.map((type) => ({
    id: uid('sec'),
    type,
    enabled: enabled.includes(type),
    content: sectionDefaults[type](),
  }));
}

export function defaultDesign(overrides: Partial<DesignSettings> = {}): DesignSettings {
  return {
    primaryColor: '#6c4df6',
    mode: 'light',
    font: 'tajawal',
    radius: 'lg',
    ...overrides,
  };
}

/** يستنسخ أقسام مخطط بمعرفات جديدة حتى لا تتشارك الصفحات المراجع */
export function cloneSections(sections: PageSection[]): PageSection[] {
  return sections.map((s) => ({
    id: uid('sec'),
    type: s.type,
    enabled: s.enabled,
    content: JSON.parse(JSON.stringify(s.content)),
  }));
}
