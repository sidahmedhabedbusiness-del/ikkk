import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { ToastProvider } from './core/store/ToastContext';
import { AuthProvider, useAuth } from './core/store/AuthContext';
import { Spinner } from './shared/components/ui';
import { Logo } from './shared/components/Logo';
import WorkspaceLayout from './shared/layout/WorkspaceLayout';
import HomePage from './modules/marketing/HomePage';
import LoginPage from './modules/auth/LoginPage';
import RegisterPage from './modules/auth/RegisterPage';
import DashboardPage from './modules/dashboard/DashboardPage';
import TemplatesPage from './modules/templates/TemplatesPage';
import BillingPage from './modules/billing/BillingPage';
import ReferralsPage from './modules/referrals/ReferralsPage';
import BuilderPage from './modules/builder/BuilderPage';
import PreviewPage from './modules/builder/PreviewPage';
import PublicPage from './modules/public/PublicPage';
import NotFoundPage from './modules/public/NotFoundPage';
import AdminLoginPage from './modules/console/AdminLoginPage';
import AdminLayout from './modules/console/AdminLayout';
import AdminOverviewPage from './modules/console/AdminOverviewPage';
import AdminUsersPage from './modules/console/AdminUsersPage';
import AdminPagesPage from './modules/console/AdminPagesPage';
import { adminService } from './core/services/adminService';

/** شاشة تحميل الجلسة */
function Splash() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-5 bg-paper">
      <Logo size="lg" />
      <Spinner className="size-6 text-primary-600" />
    </div>
  );
}

/** حراسة المسارات الخاصة */
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, initializing } = useAuth();
  if (initializing) return <Splash />;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** حراسة وحدة التحكم المخفية — جلسة مستقلة عن جلسة المستخدم */
function RequireAdmin({ children }: { children: ReactNode }) {
  if (!adminService.isAuthed()) return <Navigate to="/console" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <HashRouter>
          <ScrollToTop />
          <Routes>
            {/* علاني */}
            <Route path="/" element={<HomePage />} />
            <Route path="/p/:slug" element={<PublicPage />} />

            {/* مصادقة */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* منطقة العمل — توسع هنا عند إضافة لوحة الإدارة */}
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <WorkspaceLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="templates" element={<TemplatesPage />} />
              <Route path="billing" element={<BillingPage />} />
              <Route path="referrals" element={<ReferralsPage />} />
            </Route>

            {/* المحرر */}
            <Route
              path="/builder/:id"
              element={
                <ProtectedRoute>
                  <BuilderPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/preview/:id"
              element={
                <ProtectedRoute>
                  <PreviewPage />
                </ProtectedRoute>
              }
            />

            {/* وحدة التحكم المخفية — غير مرتبطة من أي مكان في الواجهة */}
            <Route path="/console" element={<AdminLoginPage />} />
            <Route
              path="/console/dashboard"
              element={
                <RequireAdmin>
                  <AdminLayout />
                </RequireAdmin>
              }
            >
              <Route index element={<AdminOverviewPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="pages" element={<AdminPagesPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
