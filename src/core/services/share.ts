/** أدوات المشاركة ونسخ الروابط */

function baseUrl(): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}`;
}

export function publicPageUrl(slug: string): string {
  return `${baseUrl()}#/p/${slug}`;
}

export function previewPageUrl(id: string): string {
  return `${baseUrl()}#/preview/${id}`;
}

/** نسخ نص مع بديل احتياطي للمتصفحات القديمة */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
      return true;
    } catch {
      return false;
    }
  }
}
