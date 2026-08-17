import type { User } from '../types/models';
import { STORAGE_KEYS } from '../config/app';
import { db } from './storage';
import { makeReferralCode } from './referralService';

/**
 * ترحيلات البيانات — تُشغَّل مرة واحدة عند إقلاع التطبيق.
 * تضمن حصول الحسابات القديمة على الحقول الجديدة
 * (باقة، محفظة، كود إحالة) دون فقدان أي بيانات.
 */
export function runMigrations(): void {
  const users = db.read<User[]>(STORAGE_KEYS.users, []);
  let changed = false;

  const next = users.map((u) => {
    const fixed: User = { ...u };
    if (fixed.plan !== 'free' && fixed.plan !== 'pro' && fixed.plan !== 'business') {
      fixed.plan = 'free';
      changed = true;
    }
    if (typeof fixed.wallet !== 'number') {
      fixed.wallet = 0;
      changed = true;
    }
    if (!fixed.referralCode) {
      fixed.referralCode = makeReferralCode(fixed.id);
      changed = true;
    }
    return fixed;
  });

  if (changed) db.write(STORAGE_KEYS.users, next);
}
