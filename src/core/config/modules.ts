import { LayoutDashboard, LayoutTemplate, Users, BarChart3, CreditCard, Gift } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * سجلّ الوحدات (Module Registry)
 * ------------------------------------------------------------
 * القائمة الجانبية وأي تنقّل داخلي يُشتق من هذا الملف فقط.
 * لإضافة وحدة مستقبلية (مثل لوحة الإدارة) أنشئ صفحاتها في
 * `src/modules/` ثم أضف عنصرًا هنا وبدّل الحالة إلى active.
 */

export type ModuleStatus = 'active' | 'planned';

export interface AppModule {
  key: string;
  label: string;
  description: string;
  icon: LucideIcon;
  path: string | null;
  status: ModuleStatus;
}

export const appModules: AppModule[] = [
  {
    key: 'dashboard',
    label: 'لوحة التحكم',
    description: 'إدارة صفحات الهبوط',
    icon: LayoutDashboard,
    path: '/app',
    status: 'active',
  },
  {
    key: 'templates',
    label: 'القوالب الجاهزة',
    description: 'ابدأ من تصميم احترافي',
    icon: LayoutTemplate,
    path: '/app/templates',
    status: 'active',
  },
  {
    key: 'referrals',
    label: 'برنامج الإحالة',
    description: 'ادعُ أصدقاءك واكسب رصيدًا',
    icon: Gift,
    path: '/app/referrals',
    status: 'active',
  },
  {
    key: 'billing',
    label: 'الاشتراك والفواتير',
    description: 'الباقات والمدفوعات',
    icon: CreditCard,
    path: '/app/billing',
    status: 'active',
  },
  // ---- وحدات مستقبلية ----
  {
    key: 'users',
    label: 'إدارة المستخدمين',
    description: 'الحسابات والصلاحيات',
    icon: Users,
    path: null,
    status: 'planned',
  },
  {
    key: 'analytics',
    label: 'الإحصائيات المتقدمة',
    description: 'الزيارات ومعدلات التحويل',
    icon: BarChart3,
    path: null,
    status: 'planned',
  },
];
