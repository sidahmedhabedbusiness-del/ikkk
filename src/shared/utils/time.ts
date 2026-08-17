/** أدوات عرض الوقت بالعربية */

function unit(n: number, one: string, two: string, few: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${n} ${few}`;
  return `${n} ${one}`;
}

/** "منذ 5 دقائق" — صياغة عربية سليمة للمثنى والجمع */
export function timeAgoAr(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return 'الآن';
  if (minutes < 60) return `منذ ${unit(minutes, 'دقيقة', 'دقيقتين', 'دقائق')}`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `منذ ${unit(hours, 'ساعة', 'ساعتين', 'ساعات')}`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `منذ ${unit(days, 'يوم', 'يومين', 'أيام')}`;

  return new Date(iso).toLocaleDateString('ar-EG-u-nu-latn', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** "12 مارس 2025" */
export function formatDateAr(iso: string): string {
  return new Date(iso).toLocaleDateString('ar-EG-u-nu-latn', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
