/**
 * طبقة التخزين المحلية (Persistence Adapter)
 * ------------------------------------------------------------
 * كل الوصول لـ localStorage يمر من هنا حصرًا. عند الانتقال
 * إلى خادم حقيقي تُستبدل هذه الدوال داخليًا أو تُستبدل الخدمات
 * كلها بتنفيذ يعتمد fetch — طالما بقيت الواجهات نفسها.
 */

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function remove(key: string): void {
  localStorage.removeItem(key);
}

export const db = { read, write, remove };

/** محاكاة زمن استجابة الشبكة حتى تبدو التجربة واقعية */
export function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
