import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock } from 'lucide-react';
import { adminService } from '../../core/services/adminService';
import { useToast } from '../../core/store/ToastContext';
import { Field, Input, Spinner } from '../../shared/components/ui';

/** بوابة وحدة التحكم المخفية — للمدير فقط */
export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (adminService.isAuthed()) {
    return <Navigate to="/console/dashboard" replace />;
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await adminService.login(email, password);
      navigate('/console/dashboard');
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950 px-5" dir="rtl">
      <div className="animate-drift pointer-events-none absolute -top-32 right-[15%] size-[380px] rounded-full bg-primary-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 left-[10%] size-[320px] rounded-full bg-fuchsia-600/15 blur-[130px]" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur"
      >
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-fuchsia-600 shadow-lg shadow-primary-600/30">
          <ShieldCheck className="size-7 text-white" />
        </span>
        <h1 className="text-center font-display text-xl font-black text-white">وحدة التحكم المخفية</h1>
        <p className="mb-7 mt-1.5 text-center text-xs leading-relaxed text-white/40">
          منطقة مخصصة لمدير المنصة فقط — الوصول غير المصرّح مرفوض
        </p>

        <form onSubmit={submit} className="space-y-4">
          <Field label="البريد الإلكتروني للمدير">
            <span className="dark-field block">
              <Input
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="border-white/15 bg-white/5 text-left text-white placeholder:text-white/25 focus:border-primary-400"
              />
            </span>
          </Field>
          <Field label="كلمة المرور الرئيسية">
            <Input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="border-white/15 bg-white/5 text-white placeholder:text-white/25 focus:border-primary-400"
            />
          </Field>
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 text-sm font-black text-white shadow-lg shadow-primary-600/30 transition hover:bg-primary-500 disabled:opacity-60"
          >
            {loading ? <Spinner className="size-4" /> : <Lock className="size-4" />}
            دخول آمن
          </button>
        </form>

        <p className="mt-6 text-center text-[10px] text-white/25">
          يتم تسجيل محاولات الدخول في النظام الحقيقي عند ربط الخادم
        </p>
      </motion.div>
    </div>
  );
}
