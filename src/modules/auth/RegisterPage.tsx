import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Rocket, Gift } from 'lucide-react';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { referralService } from '../../core/services/referralService';
import { Button, Field, Input } from '../../shared/components/ui';
import { AuthLayout } from './AuthLayout';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const refCode = params.get('ref') ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [referrerName, setReferrerName] = useState<string | null>(null);

  useEffect(() => {
    if (user) navigate('/app', { replace: true });
  }, [user, navigate]);

  // كود إحالة في الرابط؟ نعرض اسم صاحب الدعوة
  useEffect(() => {
    if (!refCode) return;
    referralService.lookup(refCode).then((u) => setReferrerName(u?.name ?? null));
  }, [refCode]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (password !== confirm) {
      toast('كلمتا المرور غير متطابقتين', 'error');
      return;
    }
    setLoading(true);
    try {
      await register({ name, email, password, referralCode: refCode || undefined });
      toast(referrerName ? `أُنشئ حسابك — ونُسبت دعوة ${referrerName} بنجاح` : 'أُنشئ حسابك بنجاح — أهلًا بك');
      navigate('/app');
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="أنشئ حسابك المجاني"
      subtitle="دائمًا مجاني للبداية — بدون بطاقة ائتمانية، وألغِ متى شئت."
      footer={
        <span>
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="font-black text-primary-600 hover:text-primary-700">
            سجّل الدخول
          </Link>
        </span>
      }
    >
      {referrerName && (
        <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3">
          <Gift className="size-5 shrink-0 text-primary-600" />
          <p className="text-xs font-bold leading-relaxed text-primary-800">
            وصلتك دعوة من {referrerName} — سجّل الآن وسيحصل على مكافأة الإحالة فورًا.
          </p>
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <Field label="الاسم الكامل">
          <Input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: سارة العتيبي"
          />
        </Field>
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
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="كلمة المرور" hint="6 أحرف على الأقل">
            <Input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </Field>
          <Field label="تأكيد كلمة المرور">
            <Input
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••"
            />
          </Field>
        </div>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          <Rocket className="size-5" />
          إنشاء الحساب والانطلاق
        </Button>
        <p className="text-center text-[11px] leading-relaxed text-ink-400">
          بإنشائك الحساب توافق على شروط الاستخدام وسياسة الخصوصية.
        </p>
      </form>
    </AuthLayout>
  );
}
