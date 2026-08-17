import type { PlanId } from '../types/models';

/**
 * تعريف باقات الاشتراك — مصدر واحد للأسعار والحدود والمزايا.
 * لتعديل الأسعار أو إضافة باقة: عدّل هذا الملف فقط.
 * (الحدود تُطبق في pageService.checkLimit، والأسعار في billingService)
 */

export interface PlanDef {
  id: PlanId;
  name: string;
  tagline: string;
  monthly: number;
  /** السعر السنوي — بخصم شهرين */
  yearly: number;
  /** الحد الأقصى للصفحات (Infinity = غير محدود) */
  pagesLimit: number;
  highlight?: string;
  features: string[];
}

export const PLANS: PlanDef[] = [
  {
    id: 'free',
    name: 'المجانية',
    tagline: 'للبداية والتجربة',
    monthly: 0,
    yearly: 0,
    pagesLimit: 3,
    features: [
      '3 صفحات هبوط',
      'كل القوالب الجاهزة',
      'نشر برابط عام فوري',
      'معاينة مباشرة كاملة',
      'شارة «إطلاق» على الصفحات',
    ],
  },
  {
    id: 'pro',
    name: 'الاحترافية',
    tagline: 'للمبدعين والمستقلين',
    monthly: 49,
    yearly: 490,
    pagesLimit: 15,
    highlight: 'الأكثر شيوعًا',
    features: [
      '15 صفحة هبوط',
      'إزالة شارة «إطلاق»',
      'كل مزايا الباقة المجانية',
      'أولوية في الدعم',
      'تخصيص ألوان وخطوط كامل',
    ],
  },
  {
    id: 'business',
    name: 'الأعمال',
    tagline: 'للفرق والشركات',
    monthly: 149,
    yearly: 1490,
    pagesLimit: Infinity,
    highlight: 'قيمة قصوى',
    features: [
      'صفحات غير محدودة',
      'إزالة شارة «إطلاق»',
      'كل مزايا الاحترافية',
      'مدير حساب خاص',
      'تقارير وأولوية قصوى',
    ],
  },
];

export function planById(id: PlanId | undefined): PlanDef {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}
