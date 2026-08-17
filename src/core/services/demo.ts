import type { LandingPage, User } from '../types/models';
import { STORAGE_KEYS, DEMO_EMAIL } from '../config/app';
import { db, delay } from './storage';
import { hashPassword } from './authService';
import { makeReferralCode } from './referralService';
import { templateService } from './templateService';
import { cloneSections } from '../content/sectionDefaults';
import { uid } from '../../shared/utils/id';

/**
 * الحساب التجريبي: يُنشئ مستخدمًا جاهزًا مع صفحات منشورة ومسودات
 * ليجرّب الزائر كل المزايا فورًا دون تسجيل.
 */
export async function loginDemo(): Promise<User> {
  await delay(500);

  const users = db.read<User[]>(STORAGE_KEYS.users, []);
  let user = users.find((u) => u.email === DEMO_EMAIL);

  if (!user) {
    const id = uid('usr');
    user = {
      id,
      name: 'زائر تجريبي',
      email: DEMO_EMAIL,
      passwordHash: hashPassword('تجريبي'),
      plan: 'pro',
      wallet: 0,
      referralCode: makeReferralCode(id),
      createdAt: new Date().toISOString(),
    };
    db.write(STORAGE_KEYS.users, [...users, user]);
  }

  const pages = db.read<LandingPage[]>(STORAGE_KEYS.pages, []);
  if (!pages.some((p) => p.ownerId === user!.id)) {
    const seeded = await buildDemoPages(user.id);
    db.write(STORAGE_KEYS.pages, [...seeded, ...pages]);
  }

  localStorage.setItem(STORAGE_KEYS.session, user.id);
  return user;
}

async function demoPage(
  ownerId: string,
  templateId: string,
  overrides: Partial<LandingPage>,
): Promise<LandingPage | null> {
  const tpl = await templateService.getById(templateId);
  if (!tpl) return null;
  const now = new Date().toISOString();
  return {
    id: uid('pg'),
    ownerId,
    title: tpl.blueprint.title,
    slug: `demo-${templateId}`,
    description: tpl.blueprint.description,
    templateId: tpl.id,
    templateName: tpl.name,
    thumbnail: tpl.blueprint.thumbnail,
    status: 'draft',
    design: { ...tpl.blueprint.design },
    sections: cloneSections(tpl.blueprint.sections),
    views: 0,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

async function buildDemoPages(ownerId: string): Promise<LandingPage[]> {
  const now = Date.now();
  const pages = await Promise.all([
    demoPage(ownerId, 'business', {
      status: 'published',
      slug: 'demo-business',
      views: 148,
      publishedAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    }),
    demoPage(ownerId, 'course', {
      status: 'published',
      slug: 'demo-course',
      views: 63,
      publishedAt: new Date(now - 1000 * 60 * 60 * 50).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 47).toISOString(),
    }),
    demoPage(ownerId, 'restaurant', {
      status: 'draft',
      slug: 'demo-restaurant',
      updatedAt: new Date(now - 1000 * 60 * 160).toISOString(),
    }),
  ]);
  return pages.filter((p): p is LandingPage => p !== null);
}
