import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, ArrowLeft } from 'lucide-react';
import type { TemplateDef } from '../../core/types/models';
import { templateService } from '../../core/services/templateService';
import { pageService } from '../../core/services/pageService';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Badge, Button, Spinner } from '../../shared/components/ui';

/** معرض القوالب: اختر قالبًا وابدأ التخصيص فورًا */
export default function TemplatesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<TemplateDef[] | null>(null);
  const [usingId, setUsingId] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    templateService.list().then((t) => alive && setTemplates(t));
    return () => {
      alive = false;
    };
  }, []);

  const useTemplate = async (tpl: TemplateDef) => {
    if (!user || usingId) return;
    setUsingId(tpl.id);
    try {
      const page = await pageService.create(user.id, {
        title: tpl.name,
        blueprint: tpl.blueprint,
        templateId: tpl.id,
        templateName: tpl.name,
      });
      toast('أُنشئت صفحتك من القالب — خصّصها الآن');
      navigate(`/builder/${page.id}`);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setUsingId(null);
    }
  };

  const createBlank = async () => {
    if (!user || usingId) return;
    setUsingId('blank');
    try {
      const page = await pageService.create(user.id, { title: 'صفحة جديدة' });
      navigate(`/builder/${page.id}`);
    } finally {
      setUsingId(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black text-ink-900 sm:text-3xl">القوالب الجاهزة</h1>
          <p className="mt-1 max-w-lg text-sm leading-relaxed text-ink-500">
            قوالب مصممة للمحتوى العربي باحتراف — اختر الأقرب لمشروعك وعدّل كل تفصيلة فيه.
          </p>
        </div>
        <Button variant="outline" onClick={createBlank} loading={usingId === 'blank'}>
          <Plus className="size-4" />
          أو ابدأ من صفحة فارغة
        </Button>
      </div>

      {templates === null ? (
        <div className="flex justify-center py-24">
          <Spinner className="size-8 text-primary-600" />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {templates.map((tpl, i) => (
            <motion.article
              key={tpl.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group overflow-hidden rounded-3xl border border-ink-100 bg-white 
              transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={tpl.image}
                  alt={tpl.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink-950/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                  <Button onClick={() => useTemplate(tpl)} loading={usingId === tpl.id}>
                    استخدام هذا القالب
                    <ArrowLeft className="size-4" />
                  </Button>
                </div>
                <span
                  className="absolute bottom-0 right-0 h-1 w-16 rounded-ss-lg"
                  style={{ background: tpl.accent }}
                />
              </div>
              <div className="p-5">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-black text-ink-900">{tpl.name}</h3>
                  <Badge tone="primary">{tpl.category}</Badge>
                </div>
                <p className="text-[13px] leading-relaxed text-ink-500">{tpl.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
