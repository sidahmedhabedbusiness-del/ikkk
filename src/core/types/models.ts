/**
 * نماذج البيانات الأساسية (Domain Models)
 * ------------------------------------------------------------
 * هذه الأنواع مستقلة تمامًا عن طريقة التخزين أو الواجهات،
 * لذا عند إضافة خادم حقيقي (REST/GraphQL) لاحقًا لا نحتاج
 * لتغيير أي شيء هنا — فقط نبدّل تنفيذ الخدمات.
 */

export type ID = string;

export type PageStatus = 'draft' | 'published';

/** باقات الاشتراك */
export type PlanId = 'free' | 'pro' | 'business';

/** فترة الفوترة */
export type BillingPeriod = 'monthly' | 'yearly';

export interface User {
  id: ID;
  name: string;
  email: string;
  passwordHash: string;
  plan: PlanId;
  /** رصيد المحفظة — يشحن عبر الإحالات ويُخصم عند الترقية */
  wallet: number;
  /** كود إحالة فريد لكل مستخدم */
  referralCode: string;
  /** من دعا هذا المستخدم (إن وُجد) */
  referredBy?: ID;
  createdAt: string;
}

export interface Subscription {
  id: ID;
  userId: ID;
  plan: PlanId;
  period: BillingPeriod;
  amount: number;
  status: 'active' | 'canceled';
  startedAt: string;
  renewsAt: string;
  canceledAt?: string;
}

export interface Invoice {
  id: ID;
  number: string;
  userId: ID;
  plan: PlanId;
  period: BillingPeriod;
  amount: number;
  /** جزء المبلغ المدفوع من رصيد المحفظة */
  walletApplied: number;
  status: 'paid';
  paidAt: string;
}

export interface Referral {
  id: ID;
  referrerId: ID;
  refereeId: ID;
  refereeName: string;
  reward: number;
  createdAt: string;
}

export type FontKey = 'tajawal' | 'cairo' | 'almarai' | 'changa';
export type RadiusKey = 'none' | 'sm' | 'lg' | 'xl';
export type ColorMode = 'light' | 'dark';

export interface DesignSettings {
  primaryColor: string;
  mode: ColorMode;
  font: FontKey;
  radius: RadiusKey;
}

export type SectionType =
  | 'hero'
  | 'features'
  | 'about'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'cta'
  | 'footer';

export type SectionContent = Record<string, any>;

export interface PageSection {
  id: ID;
  type: SectionType;
  enabled: boolean;
  content: SectionContent;
}

export interface LandingPage {
  id: ID;
  ownerId: ID;
  title: string;
  slug: string;
  description: string;
  templateId?: string;
  templateName?: string;
  thumbnail?: string;
  status: PageStatus;
  design: DesignSettings;
  sections: PageSection[];
  views: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

/** مخطط صفحة: كل ما يلزم لإنشاء صفحة جديدة من قالب */
export interface PageBlueprint {
  title: string;
  description: string;
  design: DesignSettings;
  sections: PageSection[];
  thumbnail?: string;
}

export interface TemplateDef {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  accent: string;
  blueprint: PageBlueprint;
}
