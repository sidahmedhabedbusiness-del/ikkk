import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Button, Field, Input } from '../../shared/components/ui';
import { AuthLayout } from './AuthLayout';

export default function LoginPage() {
  const { user, login, demo } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/app', { replace: true });
  }, [user, navigate]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await login({ email, password });
      toast('مرحبًا بعودتك');
      navigate('/app');
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const tryDemo = async () => {
    setDemoLoading(true);
    try {
      await demo();
      toast('أهلًا بك في الحساب التجريبي');
      navigate('/app');
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <AuthLayout
      title="تسجيل الدخول"
      subtitle="سجّل دخولك لتكمل العمل على صفحاتك ونشرها ومشاركتها."
      footer={
        <span>
          ليس لديك حساب؟{' '}
          <Link to="/register" className="font-black text-primary-600 hover:text-primary-700">
            أنشئ حسابًا مجانًا
          </Link>
        </span>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="البريد الإلكتروني">
          <Input
            type="email"
            dir="ltr"
            className="text-left"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="كلمة المرور">
          <Input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </Field>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          <LogIn className="size-5" />
          دخول
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-[11px] font-bold text-ink-300">
        <span className="h-px flex-1 bg-ink-200" />
        أو جرّب فورًا
        <span className="h-px flex-1 bg-ink-200" />
      </div>

      <Button variant="secondary" size="lg" className="w-full" onClick={tryDemo} loading={demoLoading}>
        <Sparkles className="size-5" />
        دخول تجريبي فوري — بصفحات جاهزة
      </Button>
    </AuthLayout>
  );
}
