import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Globe, LogOut, ShieldCheck, ArrowUpLeft } from 'lucide-react';
import { adminService } from '../../core/services/adminService';
import { ADMIN_EMAIL } from '../../core/config/app';
import { useToast } from '../../core/store/ToastContext';

const navItems = [
  { to: '/console/dashboard', label: 'نظرة عامة', icon: LayoutDashboard, end: true },
  { to: '/console/dashboard/users', label: 'المستخدمون', icon: Users, end: false },
  { to: '/console/dashboard/pages', label: 'كل الصفحات', icon: Globe, end: false },
];

/** هيكل وحدة التحكم الداكنة */
export default function AdminLayout() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const logout = async () => {
    await adminService.logout();
    toast('تم تسجيل الخروج من وحدة التحكم', 'info');
    navigate('/console');
  };

  return (
    <div className="flex min-h-screen bg-ink-950 text-white" dir="rtl">
      <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col border-l border-white/10 bg-white/[0.02] lg:flex">
        <div className="flex items-center gap-3 px-5 pb-5 pt-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-fuchsia-600 shadow-lg shadow-primary-600/25">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-black">وحدة التحكم</p>
            <p className="text-[10px] font-bold text-white/35">وصول المدير فقط</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? 'bg-primary-500/15 text-primary-300'
                      : 'text-white/45 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="size-[18px]" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="mb-3 truncate rounded-xl bg-white/5 px-3 py-2 text-center text-[10px] font-bold text-white/40" dir="ltr">
            {ADMIN_EMAIL}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/')}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 py-2 text-[11px] font-bold text-white/50 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowUpLeft className="size-3.5" />
              الموقع
            </button>
            <button
              onClick={logout}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-red-500/25 py-2 text-[11px] font-bold text-red-300 transition hover:bg-red-500/15"
            >
              <LogOut className="size-3.5" />
              خروج
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-ink-950/90 px-4 py-3 backdrop-blur lg:hidden">
          <span className="flex items-center gap-2 text-sm font-black">
            <ShieldCheck className="size-4 text-primary-400" />
            وحدة التحكم
          </span>
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex size-9 items-center justify-center rounded-xl transition ${
                      isActive ? 'bg-primary-500/15 text-primary-300' : 'text-white/45'
                    }`
                  }
                  title={item.label}
                >
                  <Icon className="size-4" />
                </NavLink>
              );
            })}
            <button
              onClick={logout}
              className="flex size-9 items-center justify-center rounded-xl text-white/45 hover:text-red-300"
              title="خروج"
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
