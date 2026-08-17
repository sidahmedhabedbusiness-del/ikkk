/** توليد معرفات وروابط */

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

/** يستخرج أساس رابط لاتيني من عنوان عربي/إنجليزي، وإلا يعيد بديلًا */
export function slugBase(input: string, fallback = 'page'): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || fallback;
}

/** رابط عشوائي قصير بصيغة slug */
export function randomSlug(base = 'page'): string {
  return `${base}-${Math.random().toString(36).slice(2, 6)}`;
}

/** ينظّف إدخال المستخدم ليصبح slug صالحًا */
export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
}
