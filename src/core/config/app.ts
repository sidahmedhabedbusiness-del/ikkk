/**
 * إعدادات التطبيق العامة.
 * أي ثابت "منتج" يوضع هنا حتى يسهل ضبطه عند التوسّع.
 */

export const APP_NAME = 'إطلاق';
export const APP_TAGLINE = 'منشئ صفحات الهبوط العربي';
export const APP_DESCRIPTION =
  'أنشئ صفحات هبوط عربية مبهرة خلال دقائق — بدون برمجة، وبمعاينة مباشرة وقوالب جاهزة.';

export const STORAGE_KEYS = {
  users: 'itlaq:users',
  session: 'itlaq:session',
  pages: 'itlaq:pages',
  subscriptions: 'itlaq:subscriptions',
  invoices: 'itlaq:invoices',
  referrals: 'itlaq:referrals',
} as const;

/** مكافأة كل إحالة ناجحة (ر.س رصيد محفظة) */
export const REFERRAL_REWARD = 25;

/** حساب تجريبي لتجربة سريعة */
export const DEMO_EMAIL = 'demo@itlaq.app';
export const DEMO_PASSWORD = 'demo1234';

/**
 * وحدة التحكم المخفية (مدير المنصة)
 * ------------------------------------------------------------
 * المسار /console غير مرتبط من أي مكان داخل الواجهة، والدخول يقتصر
 * على هذا البريد مع كلمة المرور الرئيسية أدناه.
 * ⚠️ غيّر كلمة المرور قبل أي استخدام حقيقي، وعند ربط خادم لاحقًا
 * تنتقل المصادقة إليه ولا يبقى أي سر داخل الواجهة.
 */
export const ADMIN_EMAIL = 'sidahmedhabedbusiness@gmail.com';
export const ADMIN_MASTER_PASSWORD = '41239866';

/** ألوان جاهزة يختار منها المستخدم في المحرر */
export const COLOR_PRESETS = [
  '#6c4df6',
  '#2563eb',
  '#0d9488',
  '#059669',
  '#d97706',
  '#e0533c',
  '#e11d48',
  '#db2777',
  '#7c3aed',
  '#17142b',
] as const;
