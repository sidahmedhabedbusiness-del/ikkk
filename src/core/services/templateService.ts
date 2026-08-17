import type { PageSection, SectionType, TemplateDef } from '../types/models';
import { buildSections, defaultDesign } from '../content/sectionDefaults';

/**
 * القوالب الجاهزة.
 * كل قالب = مخطط صفحة كامل (تصميم + أقسام + محتوى عربي واقعي).
 * لإضافة قالب جديد مستقبلًا: أضف عنصرًا للمصفوفة فقط.
 */

/** تحديث سريع لمحتوى قسم داخل مخطط */
function patch(
  sections: PageSection[],
  type: SectionType,
  content: Record<string, any>,
): PageSection[] {
  return sections.map((s) => (s.type === type ? { ...s, content: { ...s.content, ...content } } : s));
}

function makeBusiness(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'features', 'testimonials', 'pricing', 'faq', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'split',
    badge: 'الحل الأمثل للشركات الناشئة',
    heading: 'دير أعمالك الرقمية من مكان واحد',
    subheading:
      'منصة متكاملة تجمع أدوات الإدارة والتقارير والتواصل في واجهة عربية سهلة، لتتفرغ أنت لما يهم فعلًا: نمو عملك.',
    ctaText: 'اطلب عرضًا تجريبيًا',
    note: 'جلسة تعريفية مجانية · بدون التزام',
    image: '/images/tpl-business.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'كل ما يحتاجه فريقك',
    subheading: 'أدوات مصممة بعناية لتوفير وقتك ورفع إنتاجيتك.',
    items: [
      { icon: 'chart', title: 'تقارير لحظية', description: 'مؤشرات أداء محدثة أولًا بأول مع رسوم بيانية عربية واضحة.' },
      { icon: 'users', title: 'إدارة الفريق', description: 'صلاحيات مرنة ومساحات عمل منفصلة لكل قسم في شركتك.' },
      { icon: 'zap', title: 'أتمتة ذكية', description: 'مهام متكررة تُنفذ تلقائيًا لتوفر ساعات أسبوعيًا.' },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'ابدأ التحوّل الرقمي اليوم',
    subheading: 'انضم إلى أكثر من 500 شركة تدير أعمالها بكفاءة أعلى.',
    ctaText: 'احجز استشارتك المجانية',
  });
  return {
    title: 'شركة أفق للحلول الرقمية',
    description: 'منصة إدارة أعمال عربية متكاملة',
    design: defaultDesign({ primaryColor: '#6c4df6' }),
    sections,
    thumbnail: '/images/tpl-business.jpg',
  };
}

function makeRestaurant(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'about', 'features', 'testimonials', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'split',
    badge: 'افتتاح فرعنا الجديد',
    heading: 'نكهات أصيلة تروى كقصة',
    subheading:
      'من قلب المطبخ الشامي إلى طاولتك: مكونات طازجة يوميًا، ووصفات توارثناها بشغف منذ ثلاثة أجيال.',
    ctaText: 'احجز طاولتك',
    note: 'الحجز مجاني · تأكيد فوري عبر الجوال',
    image: '/images/tpl-restaurant.jpg',
  });
  sections = patch(sections, 'about', {
    heading: 'حكاية مطعمنا',
    text: 'منذ عام 1987 ونحن نقدم أطباقًا تحمل روح البيت ودفء العائلة. كل طبق يخرج من مطبخنا يحمل توقيع الشيف وسرّ الوصفة التي جعلت زبائننا أصدقاءً دائمين.',
    bullets: ['مكونات طازجة من السوق كل صباح', 'خبزنا يُحضّر داخل المطعم', 'قائمة موسمية تتجدد كل 3 أشهر'],
    image: '/images/tpl-restaurant.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'لماذا يحبنا ضيوفنا؟',
    subheading: 'تفاصيل صغيرة تصنع تجربة لا تُنسى.',
    items: [
      { icon: 'heart', title: 'وصفات عائلية', description: 'أطباق من مطبخ الجدة بحذافيرها، بلا اختصارات.' },
      { icon: 'star', title: 'تقييم 4.9', description: 'أعلى تقييم في المدينة من أكثر من 2000 زائر.' },
      { icon: 'sparkles', title: 'أجواء استثنائية', description: 'جلسات داخلية وخارجية تناسب عشاء العائلة ومناسباتك.' },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'طاولتك بانتظارك',
    subheading: 'احجز الآن واستمتع بمقبلات مجانية مع أول زيارة.',
    ctaText: 'احجز عبر واتساب',
  });
  return {
    title: 'مطعم بيت المشاوي',
    description: 'مطعم عائلي بنكهات أصيلة',
    design: defaultDesign({ primaryColor: '#d97706', mode: 'dark' }),
    sections,
    thumbnail: '/images/tpl-restaurant.jpg',
  };
}

function makeApp(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'features', 'testimonials', 'faq', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'centered',
    badge: 'الإصدار 2.0 متاح الآن',
    heading: 'تطبيق واحد لكل مهامك اليومية',
    subheading:
      'نظّم يومك، تابع عاداتك، وتواصل مع فريقك — كل ذلك من تطبيق واحد خفيف وسريع يعمل حتى بدون إنترنت.',
    ctaText: 'حمّل التطبيق مجانًا',
    note: 'متاح على iOS و Android',
    image: '/images/tpl-app.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'صُمم بحب للتفاصيل',
    subheading: 'مزايا تفهم طريقة عملك وتتكيف معها.',
    items: [
      { icon: 'smartphone', title: 'مزامنة فورية', description: 'بياناتك محدثة على كل أجهزتك في اللحظة نفسها.' },
      { icon: 'shield', title: 'خصوصية أولًا', description: 'تشفير كامل ولا نشارك بياناتك مع أي طرف ثالث.' },
      { icon: 'globe', title: 'عربي أصيل', description: 'واجهة مصممة للعربية من البداية، لا ترجمة لاحقة.' },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'حمّله اليوم وجرّب الفرق',
    subheading: 'أكثر من 120 ألف مستخدم يعتمدون عليه يوميًا.',
    ctaText: 'التحميل من المتجر',
  });
  return {
    title: 'تطبيق وِسام لإدارة المهام',
    description: 'تطبيق إنتاجية عربي خفيف وسريع',
    design: defaultDesign({ primaryColor: '#2563eb' }),
    sections,
    thumbnail: '/images/tpl-app.jpg',
  };
}

function makeCourse(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'features', 'testimonials', 'pricing', 'faq', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'split',
    badge: 'الدفعة الجديدة تبدأ قريبًا',
    heading: 'احترف التسويق الرقمي في 8 أسابيع',
    subheading:
      'برنامج تطبيقي مكثّف بمتابعة فردية: تخرج بمشروع حقيقي، وشهادة معتمدة، وخطة عمل جاهزة لسوقك.',
    ctaText: 'سجّل مقعدك الآن',
    note: 'مقاعد محدودة · ضمان استرجاع 14 يومًا',
    image: '/images/tpl-course.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'ماذا ستتقن؟',
    subheading: 'منهج عملي بُني على مشاريع حقيقية لا تنظير.',
    items: [
      { icon: 'chart', title: 'الإعلانات المدفوعة', description: 'إدارة حملات سناب وتيك توك وجوجل بميزانيات ذكية.' },
      { icon: 'users', title: 'بناء الجمهور', description: 'استراتيجيات محتوى تحوّل المتابع إلى عميل دائم.' },
      { icon: 'zap', title: 'قياس وتحسين', description: 'قراءة الأرقام واتخاذ قرارات تضاعف العائد.' },
    ],
  });
  sections = patch(sections, 'pricing', {
    heading: 'استثمر في نفسك',
    subheading: 'اختر الباقة المناسبة لهدفك.',
    plans: [
      { name: 'ذاتية', price: '490', period: '/دورة', features: 'جميع الدروس المسجلة\nواجبات أسبوعية\nشهادة إتمام', cta: 'ابدأ التعلم', highlighted: false },
      { name: 'تفاعلية', price: '990', period: '/دورة', features: 'كل مزايا الذاتية\nلقاءات مباشرة أسبوعية\nمراجعة فردية لمشروعك\nمجتمع خاص', cta: 'سجّل الآن', highlighted: true },
      { name: 'إرشاد', price: '2400', period: '/دورة', features: 'كل مزايا التفاعلية\n4 جلسات إرشاد فردي\nخطة عمل جاهزة\nدعم لمدة 6 أشهر', cta: 'احجز مقعدك', highlighted: false },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'مقعدك في الدفعة القادمة ينتظرك',
    subheading: 'التسجيل يغلق خلال 5 أيام — لا تؤجل خطوتك.',
    ctaText: 'سجّل قبل اكتمال العد',
  });
  return {
    title: 'دورة التسويق الرقمي الاحترافية',
    description: 'برنامج تطبيقي بمتابعة فردية',
    design: defaultDesign({ primaryColor: '#0d9488' }),
    sections,
    thumbnail: '/images/tpl-course.jpg',
  };
}

function makeFitness(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'features', 'testimonials', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'split',
    badge: 'تحدي الـ 12 أسبوعًا',
    heading: 'جسم أقوى، حياة أنشط',
    subheading:
      'برنامج تدريبي شخصي بمتابعة يومية وخطة تغذية مرنة تناسب يومك — أونلاين بالكامل، أينما كنت.',
    ctaText: 'ابدأ التحدي',
    note: 'أسبوع أول مجاني للتجربة',
    image: '/images/tpl-fitness.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'لماذا ينجح متدربونا؟',
    subheading: 'منهجية مثبتة مع أكثر من 800 متدرب.',
    items: [
      { icon: 'rocket', title: 'خطة مخصصة 100%', description: 'تدريب وتغذية مبنيان على هدفك وجدولك أنت.' },
      { icon: 'heart', title: 'متابعة يومية', description: 'تواصل مباشر مع المدرب وتعديل مستمر للخطة.' },
      { icon: 'star', title: 'نتائج موثقة', description: 'قصص تحول حقيقية بأرقام وصور قبل وبعد.' },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'نسختك الأفضل تبدأ اليوم',
    subheading: 'احجز استشارتك المجانية وحدد هدفك مع المدرب.',
    ctaText: 'احجز استشارتك',
  });
  return {
    title: 'كوتش خالد للياقة',
    description: 'تدريب شخصي أونلاين بمتابعة يومية',
    design: defaultDesign({ primaryColor: '#16a34a', mode: 'dark' }),
    sections,
    thumbnail: '/images/tpl-fitness.jpg',
  };
}

function makeEvent(): TemplateDef['blueprint'] {
  let sections = buildSections(['hero', 'about', 'features', 'faq', 'cta', 'footer']);
  sections = patch(sections, 'hero', {
    layout: 'centered',
    badge: '15 – 16 مارس · الرياض',
    heading: 'مؤتمر وُجوه التقنية 2025',
    subheading:
      'يومان يجمعان نخبة صنّاع التقنية في المنطقة: جلسات ملهمة، ورش تطبيقية، وفرص تواصل تغيّر مسارك المهني.',
    ctaText: 'احصل على تذكرتك',
    note: 'أسعار مبكرة حتى نهاية الشهر',
    image: '/images/tpl-event.jpg',
  });
  sections = patch(sections, 'about', {
    heading: 'عن المؤتمر',
    text: 'انطلقت وُجوه من مبادرة شبابية صغيرة، واليوم أصبحت أبرز تجمع تقني سنوي في المنطقة بمشاركة أكثر من 3000 شخص. نؤمن أن أقوى الأفكار تولد عندما تلتقي العقول الشغوفة وجهًا لوجه.',
    bullets: ['+40 متحدثًا من 12 دولة', '12 ورشة عمل تطبيقية', 'منطقة عرض للشركات الناشئة'],
    image: '/images/tpl-event.jpg',
  });
  sections = patch(sections, 'features', {
    heading: 'ماذا ينتظرك؟',
    subheading: 'برنامج مليء من الافتتاح حتى الختام.',
    items: [
      { icon: 'sparkles', title: 'جلسات ملهمة', description: 'قصص نجاح وتجارب صادقة من رواد المنطقة.' },
      { icon: 'users', title: 'شبكة علاقات', description: 'فتحات تواصل مصممة لتبني علاقات مهنية حقيقية.' },
      { icon: 'star', title: 'مسابقة الشركات', description: 'عرض أمام لجنة مستثمرين وجوائز تتجاوز 100 ألف.' },
    ],
  });
  sections = patch(sections, 'cta', {
    heading: 'التذاكر تُباع بسرعة',
    subheading: 'احجز مقعدك بسعر الحجز المبكر قبل انتهاء العرض.',
    ctaText: 'اشترِ تذكرتك الآن',
  });
  return {
    title: 'مؤتمر وُجوه التقنية',
    description: 'أكبر تجمع تقني سنوي في المنطقة',
    design: defaultDesign({ primaryColor: '#e11d48', mode: 'dark' }),
    sections,
    thumbnail: '/images/tpl-event.jpg',
  };
}

const templates: TemplateDef[] = [
  {
    id: 'business',
    name: 'أعمال رقمية',
    category: 'شركات',
    description: 'صفحة شركة ناشئة بأقسام مميزات وأسعار وأسئلة شائعة.',
    image: '/images/tpl-business.jpg',
    accent: '#6c4df6',
    blueprint: makeBusiness(),
  },
  {
    id: 'restaurant',
    name: 'مطعم عائلي',
    category: 'مطاعم',
    description: 'تصميم داكن دافئ مع حجز طاولات وقصة المطعم.',
    image: '/images/tpl-restaurant.jpg',
    accent: '#d97706',
    blueprint: makeRestaurant(),
  },
  {
    id: 'app',
    name: 'تطبيق جوال',
    category: 'تقنية',
    description: 'إبراز مزايا التطبيق مع أزرار تحميل وآراء المستخدمين.',
    image: '/images/tpl-app.jpg',
    accent: '#2563eb',
    blueprint: makeApp(),
  },
  {
    id: 'course',
    name: 'دورة تدريبية',
    category: 'تعليم',
    description: 'منهج وباقات تسجيل وشهادات — كل ما تحتاجه دورتك.',
    image: '/images/tpl-course.jpg',
    accent: '#0d9488',
    blueprint: makeCourse(),
  },
  {
    id: 'fitness',
    name: 'مدرب لياقة',
    category: 'صحة',
    description: 'صفحة شخصية قوية لبرامج التدريب والمتابعة.',
    image: '/images/tpl-fitness.jpg',
    accent: '#16a34a',
    blueprint: makeFitness(),
  },
  {
    id: 'event',
    name: 'مؤتمر وفعاليات',
    category: 'فعاليات',
    description: 'إطلاق فعالية بجداول ومتحدثين وبيع تذاكر.',
    image: '/images/tpl-event.jpg',
    accent: '#e11d48',
    blueprint: makeEvent(),
  },
];

export interface ITemplateService {
  list(): Promise<TemplateDef[]>;
  getById(id: string): Promise<TemplateDef | null>;
}

class LocalTemplateService implements ITemplateService {
  async list(): Promise<TemplateDef[]> {
    return templates;
  }
  async getById(id: string): Promise<TemplateDef | null> {
    return templates.find((t) => t.id === id) ?? null;
  }
}

export const templateService: ITemplateService = new LocalTemplateService();
