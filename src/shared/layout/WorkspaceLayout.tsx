import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Sparkles } from 'lucide-react';
import { appModules } from '../../core/config/modules';
import { planById } from '../../core/config/plans';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Logo } from '../components/Logo';
import { Badge } from '../components/ui';

/**
 * هيكل منطقة العمل: قائمة جانبية مشتقة من سجل الوحدات.
 * الوحدات المخططة تظهر معطلة مع شارة "قريبًا" — جاهزية للوحة الإدارة لاحقًا.
 */
export default function WorkspaceLayout() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast('تم تسجيل الخروج، نلتقي قريبًا', 'info');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-paper">
      {/* القائمة الجانبية — شاشات كبيرة */}
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-l border-ink-100 bg-white lg:flex">
        <div className="px-5 pb-5 pt-6">
          <Logo />
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {appModules.map((mod) => {
            const Icon = mod.icon;
            if (mod.status === 'planned') {
              return (
                <div
                  key={mod.key}
                  title={mod.description}
                  className="flex cursor-not-allowed items-center justify-between rounded-xl px-3.5 py-2.5 text-ink-400"
                >
                  <span className="flex items-center gap-3 text-sm font-bold">
                    <Icon className="size-[18px]" />
                    {mod.label}
                  </span>
                  <Badge tone="neutral">قريبًا</Badge>
                </div>
              );
            }
            return (
              <NavLink
                key={mod.key}
                to={mod.path!}
                end={mod.path === '/app'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-ink-500 hover:bg-ink-50 hover:text-ink-900'
                  }`
                }
              >
                <Icon className="size-[18px]" />
                {mod.label}
              </NavLink>
            );
          })}
        </nav>

        {/* بطاقة التطلع المستقبلي */}
        <div className="mx-3 mb-3 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-4 text-white">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-black">
            <Sparkles className="size-3.5" />
            خطوة قادمة
          </div>
          <p className="text-[11px] leading-relaxed text-primary-100">
            الهيكل جاهز للوحة الإدارة: مستخدمون وإحصائيات ومدفوعات دون إعادة بناء.
          </p>
        </div>

        {/* بطاقة المستخدم */}
        <div className="flex items-center gap-3 border-t border-ink-100 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 font-display text-sm font-black text-primary-700">
            {user?.name?.charAt(0) ?? 'ض'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black text-ink-900">{user?.name}</p>
            <p className="truncate text-[11px] text-ink-400" dir="ltr">
              {user?.email}
            </p>
            <span className="mt-1 inline-flex rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-black text-primary-600">
              باقة {planById(user?.plan).name}
            </span>
          </div>
          <button
            onClick={handleLogout}
            title="تسجيل الخروج"
            className="flex size-9 items-center justify-center rounded-xl text-ink-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="size-[18px]" />
          </button>
        </div>
      </aside>

      {/* شريط علوي + محتوى */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-ink-100 bg-white/80 px-4 py-3 backdrop-blur lg:hidden">
          <Logo size="sm" />
          <div className="flex items-center gap-1">
            {appModules
              .filter((m) => m.status === 'active')
              .map((mod) => (
                <NavLink
                  key={mod.key}
                  to={mod.path!}
                  end={mod.path === '/app'}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-xs font-bold transition ${
                      isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-500'
                    }`
                  }
                >
                  {mod.label}
                </NavLink>
              ))}
            <button
              onClick={handleLogout}
              className="flex size-9 items-center justify-center rounded-xl text-ink-400 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
