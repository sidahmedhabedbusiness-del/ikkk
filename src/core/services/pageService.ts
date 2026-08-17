import type { ID, LandingPage, PageBlueprint, PageStatus } from '../types/models';
import { STORAGE_KEYS } from '../config/app';
import { db, delay } from './storage';
import { uid, slugBase, randomSlug, sanitizeSlug } from '../../shared/utils/id';
import { cloneSections, buildSections, defaultDesign } from '../content/sectionDefaults';
import { billingService } from './billingService';
import { planById } from '../config/plans';

/**
 * خدمة صفحات الهبوط — المصدر الوحيد لعمليات CRUD.
 * نفس مبدأ authService: الواجهات تعتمد على IPageService فقط.
 */

export interface CreatePageInput {
  title: string;
  blueprint?: PageBlueprint;
  templateId?: string;
  templateName?: string;
}

export interface IPageService {
  listMine(ownerId: ID): Promise<LandingPage[]>;
  listAll(): Promise<LandingPage[]>; // مخصصة للوحة الإدارة المستقبلية
  get(id: ID): Promise<LandingPage | null>;
  getPublicBySlug(slug: string): Promise<LandingPage | null>;
  create(ownerId: ID, input: CreatePageInput): Promise<LandingPage>;
  update(page: LandingPage): Promise<LandingPage>;
  setStatus(id: ID, status: PageStatus): Promise<LandingPage>;
  duplicate(id: ID, ownerId: ID): Promise<LandingPage>;
  remove(id: ID): Promise<void>;
  bumpViews(id: ID): Promise<void>;
}

/** مخطط صفحة فارغة: يبدأ المستخدم بأقسام أساسية مفعّلة */
export function blankBlueprint(title: string): PageBlueprint {
  return {
    title,
    description: '',
    design: defaultDesign(),
    sections: buildSections(['hero', 'features', 'cta', 'footer']),
  };
}

class LocalPageService implements IPageService {
  private readPages(): LandingPage[] {
    return db.read<LandingPage[]>(STORAGE_KEYS.pages, []);
  }

  private writePages(pages: LandingPage[]): void {
    db.write(STORAGE_KEYS.pages, pages);
  }

  /** حد الصفحات حسب باقة المستخدم — يُفرض عند الإنشاء والتكرار */
  private checkLimit(ownerId: ID): void {
    const plan = billingService.planOf(ownerId);
    const limit = planById(plan).pagesLimit;
    if (!Number.isFinite(limit)) return;
    const count = this.readPages().filter((p) => p.ownerId === ownerId).length;
    if (count >= limit) {
      throw new Error(
        `وصلت لحد باقتك (${limit} ${limit === 1 ? 'صفحة' : 'صفحات'}) — رقِّ اشتراكك من صفحة «الاشتراك والفواتير» لإنشاء المزيد`,
      );
    }
  }

  private ensureUniqueSlug(candidate: string, excludeId?: string): string {
    const pages = this.readPages();
    const taken = new Set(pages.filter((p) => p.id !== excludeId).map((p) => p.slug));
    let slug = candidate;
    while (!slug || taken.has(slug)) {
      slug = randomSlug(slugBase(candidate) || 'page');
    }
    return slug;
  }

  async listMine(ownerId: ID): Promise<LandingPage[]> {
    await delay(280);
    return this.readPages()
      .filter((p) => p.ownerId === ownerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async listAll(): Promise<LandingPage[]> {
    await delay(280);
    return this.readPages().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async get(id: ID): Promise<LandingPage | null> {
    await delay(200);
    return this.readPages().find((p) => p.id === id) ?? null;
  }

  async getPublicBySlug(slug: string): Promise<LandingPage | null> {
    await delay(200);
    return this.readPages().find((p) => p.slug === slug && p.status === 'published') ?? null;
  }

  async create(ownerId: ID, input: CreatePageInput): Promise<LandingPage> {
    this.checkLimit(ownerId);
    await delay(380);
    const blueprint = input.blueprint ?? blankBlueprint(input.title);
    const now = new Date().toISOString();

    const page: LandingPage = {
      id: uid('pg'),
      ownerId,
      title: input.title.trim() || 'صفحة بدون عنوان',
      slug: this.ensureUniqueSlug(slugBase(input.title)),
      description: blueprint.description,
      templateId: input.templateId,
      templateName: input.templateName,
      thumbnail: blueprint.thumbnail,
      status: 'draft',
      design: { ...blueprint.design },
      sections: cloneSections(blueprint.sections),
      views: 0,
      createdAt: now,
      updatedAt: now,
    };

    this.writePages([page, ...this.readPages()]);
    return page;
  }

  async update(page: LandingPage): Promise<LandingPage> {
    await delay(300);
    const pages = this.readPages();
    const idx = pages.findIndex((p) => p.id === page.id);
    if (idx === -1) throw new Error('الصفحة غير موجودة');

    const cleanSlug = sanitizeSlug(page.slug) || randomSlug('page');
    const next: LandingPage = {
      ...page,
      slug: this.ensureUniqueSlug(cleanSlug, page.id),
      title: page.title.trim() || 'صفحة بدون عنوان',
      updatedAt: new Date().toISOString(),
    };
    pages[idx] = next;
    this.writePages(pages);
    return next;
  }

  async setStatus(id: ID, status: PageStatus): Promise<LandingPage> {
    await delay(300);
    const pages = this.readPages();
    const idx = pages.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('الصفحة غير موجودة');
    const page = pages[idx];

    if (status === 'published') {
      if (!page.title.trim()) throw new Error('أضف عنوانًا للصفحة قبل النشر');
      const conflict = pages.some(
        (p) => p.id !== id && p.slug === page.slug && p.status === 'published',
      );
      if (conflict) {
        throw new Error('هذا الرابط مستخدم في صفحة منشورة أخرى — غيّر الرابط أولًا');
      }
    }

    const next: LandingPage = {
      ...page,
      status,
      publishedAt: status === 'published' ? (page.publishedAt ?? new Date().toISOString()) : page.publishedAt,
      updatedAt: new Date().toISOString(),
    };
    pages[idx] = next;
    this.writePages(pages);
    return next;
  }

  async duplicate(id: ID, ownerId: ID): Promise<LandingPage> {
    this.checkLimit(ownerId);
    await delay(320);
    const pages = this.readPages();
    const source = pages.find((p) => p.id === id);
    if (!source) throw new Error('الصفحة غير موجودة');

    const now = new Date().toISOString();
    const copy: LandingPage = {
      ...source,
      id: uid('pg'),
      ownerId,
      title: `${source.title} (نسخة)`,
      slug: this.ensureUniqueSlug(`${source.slug}-copy`),
      status: 'draft',
      sections: cloneSections(source.sections),
      views: 0,
      createdAt: now,
      updatedAt: now,
      publishedAt: undefined,
    };
    this.writePages([copy, ...pages]);
    return copy;
  }

  async remove(id: ID): Promise<void> {
    await delay(280);
    this.writePages(this.readPages().filter((p) => p.id !== id));
  }

  async bumpViews(id: ID): Promise<void> {
    const pages = this.readPages();
    const idx = pages.findIndex((p) => p.id === id);
    if (idx === -1) return;
    pages[idx] = { ...pages[idx], views: pages[idx].views + 1 };
    this.writePages(pages);
  }
}

/** نقطة التبديل الوحيدة عند ربط API حقيقي */
export const pageService: IPageService = new LocalPageService();
