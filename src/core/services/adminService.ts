import type { ID, Invoice, LandingPage, PageStatus, User } from '../types/models';
import { ADMIN_EMAIL, ADMIN_MASTER_PASSWORD, STORAGE_KEYS } from '../config/app';
import { db, delay } from './storage';

/**
 * خدمة وحدة التحكم المخفية (Super Admin)
 * ------------------------------------------------------------
 * جلسة مستقلة تمامًا عن جلسة المستخدم، ولا يدخلها إلا
 * البريد المحدد في config/app.ts مع كلمة المرور الرئيسية.
 * عند ربط خادم لاحقًا تُستبدل هذه الطبقة بمكاليات API بنفس الواجهة.
 */

const ADMIN_SESSION_KEY = 'itlaq:admin-session';

export interface AdminUserRow {
  id: ID;
  name: string;
  email: string;
  plan: User['plan'];
  createdAt: string;
  pages: number;
  views: number;
  wallet: number;
}

export interface AdminPageRow {
  page: LandingPage;
  ownerName: string;
  ownerEmail: string;
}

export interface AdminOverview {
  users: number;
  pages: number;
  published: number;
  drafts: number;
  views: number;
  revenue: number;
  paidSubscribers: number;
  recent: AdminPageRow[];
  top: AdminPageRow[];
}

export interface IAdminService {
  login(email: string, password: string): Promise<void>;
  logout(): Promise<void>;
  isAuthed(): boolean;
  overview(): Promise<AdminOverview>;
  users(): Promise<AdminUserRow[]>;
  pages(): Promise<AdminPageRow[]>;
  setPageStatus(id: ID, status: PageStatus): Promise<void>;
  deletePage(id: ID): Promise<void>;
  deleteUser(id: ID): Promise<void>;
}

class LocalAdminService implements IAdminService {
  private readUsers(): User[] {
    return db.read<User[]>(STORAGE_KEYS.users, []);
  }

  private readPages(): LandingPage[] {
    return db.read<LandingPage[]>(STORAGE_KEYS.pages, []);
  }

  private writePages(pages: LandingPage[]): void {
    db.write(STORAGE_KEYS.pages, pages);
  }

  async login(email: string, password: string): Promise<void> {
    await delay(600);
    const ok =
      email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_MASTER_PASSWORD;
    if (!ok) {
      throw new Error('بيانات الدخول غير صحيحة');
    }
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ at: new Date().toISOString() }));
  }

  async logout(): Promise<void> {
    await delay(150);
    db.remove(ADMIN_SESSION_KEY);
  }

  isAuthed(): boolean {
    return localStorage.getItem(ADMIN_SESSION_KEY) !== null;
  }

  private joinPage(page: LandingPage, users: User[]): AdminPageRow {
    const owner = users.find((u) => u.id === page.ownerId);
    return {
      page,
      ownerName: owner?.name ?? 'مستخدم محذوف',
      ownerEmail: owner?.email ?? '—',
    };
  }

  async overview(): Promise<AdminOverview> {
    await delay(350);
    const users = this.readUsers();
    const pages = this.readPages();
    const invoices = db.read<Invoice[]>(STORAGE_KEYS.invoices, []);
    const joined = pages.map((p) => this.joinPage(p, users));
    const byUpdated = [...joined].sort((a, b) => b.page.updatedAt.localeCompare(a.page.updatedAt));
    const byViews = [...joined].sort((a, b) => b.page.views - a.page.views);

    return {
      users: users.length,
      pages: pages.length,
      published: pages.filter((p) => p.status === 'published').length,
      drafts: pages.filter((p) => p.status === 'draft').length,
      views: pages.reduce((sum, p) => sum + p.views, 0),
      revenue: invoices.reduce((sum, i) => sum + i.amount, 0),
      paidSubscribers: users.filter((u) => u.plan && u.plan !== 'free').length,
      recent: byUpdated.slice(0, 5),
      top: byViews.filter((r) => r.page.views > 0).slice(0, 5),
    };
  }

  async users(): Promise<AdminUserRow[]> {
    await delay(350);
    const pages = this.readPages();
    return this.readUsers()
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        plan: u.plan,
        createdAt: u.createdAt,
        pages: pages.filter((p) => p.ownerId === u.id).length,
        views: pages.filter((p) => p.ownerId === u.id).reduce((s, p) => s + p.views, 0),
        wallet: u.wallet ?? 0,
      }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async pages(): Promise<AdminPageRow[]> {
    await delay(350);
    const users = this.readUsers();
    return this.readPages()
      .map((p) => this.joinPage(p, users))
      .sort((a, b) => b.page.updatedAt.localeCompare(a.page.updatedAt));
  }

  async setPageStatus(id: ID, status: PageStatus): Promise<void> {
    await delay(250);
    const pages = this.readPages();
    const idx = pages.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('الصفحة غير موجودة');
    pages[idx] = {
      ...pages[idx],
      status,
      publishedAt:
        status === 'published'
          ? (pages[idx].publishedAt ?? new Date().toISOString())
          : pages[idx].publishedAt,
      updatedAt: new Date().toISOString(),
    };
    this.writePages(pages);
  }

  async deletePage(id: ID): Promise<void> {
    await delay(250);
    this.writePages(this.readPages().filter((p) => p.id !== id));
  }

  async deleteUser(id: ID): Promise<void> {
    await delay(300);
    db.write(
      STORAGE_KEYS.users,
      this.readUsers().filter((u) => u.id !== id),
    );
    this.writePages(this.readPages().filter((p) => p.ownerId !== id));
  }
}

/** نقطة التبديل الوحيدة عند ربط خادم */
export const adminService: IAdminService = new LocalAdminService();
