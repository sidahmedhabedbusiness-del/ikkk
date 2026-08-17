import type { User } from '../types/models';
import { STORAGE_KEYS } from '../config/app';
import { db, delay } from './storage';
import { uid } from '../../shared/utils/id';
import { referralService, makeReferralCode } from './referralService';

/**
 * خدمة المصادقة — واجهة + تنفيذ محلي.
 * ------------------------------------------------------------
 * الواجهة IAuthService هي العقد الذي تعتمد عليه الواجهات.
 * عند ربط خادم حقيقي لاحقًا: أنشئ ApiAuthService يطبق نفس
 * الواجهة وبدّل السطر الأخير فقط — لن يتغير أي مكوّن.
 */

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  /** كود إحالة (اختياري) — يُنسب التسجيل لصاحبه ويحصل على مكافأته */
  referralCode?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface IAuthService {
  register(input: RegisterInput): Promise<User>;
  login(input: LoginInput): Promise<User>;
  logout(): Promise<void>;
  current(): Promise<User | null>;
}

/** تجزئة رمزية للعرض فقط — تُستبدل بخادم آمن عند الإنتاج */
function hashPassword(password: string): string {
  return btoa(unescape(encodeURIComponent(`itlaq::${password}`)));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class LocalAuthService implements IAuthService {
  private readUsers(): User[] {
    return db.read<User[]>(STORAGE_KEYS.users, []);
  }

  private writeUsers(users: User[]): void {
    db.write(STORAGE_KEYS.users, users);
  }

  private startSession(userId: string): void {
    localStorage.setItem(STORAGE_KEYS.session, userId);
  }

  async register(input: RegisterInput): Promise<User> {
    const { name, email, password } = input;
    await delay(450);
    const trimmedEmail = email.trim().toLowerCase();

    if (name.trim().length < 2) throw new Error('الاسم يجب أن يكون حرفين على الأقل');
    if (!EMAIL_RE.test(trimmedEmail)) throw new Error('البريد الإلكتروني غير صالح');
    if (password.length < 6) throw new Error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');

    const users = this.readUsers();
    if (users.some((u) => u.email === trimmedEmail)) {
      throw new Error('هذا البريد مسجّل مسبقًا، جرّب تسجيل الدخول');
    }

    const id = uid('usr');
    const user: User = {
      id,
      name: name.trim(),
      email: trimmedEmail,
      passwordHash: hashPassword(password),
      plan: 'free',
      wallet: 0,
      referralCode: makeReferralCode(id),
      createdAt: new Date().toISOString(),
    };
    this.writeUsers([...users, user]);

    // نسب التسجيل للمُحيل إن وُجد كود صالح (يضيف مكافأته تلقائيًا)
    if (input.referralCode) {
      try {
        await referralService.attribute(input.referralCode, user);
      } catch {
        // إحالة غير صالحة لا تعطل التسجيل
      }
    }

    this.startSession(user.id);
    return user;
  }

  async login({ email, password }: LoginInput): Promise<User> {
    await delay(450);
    const user = this.readUsers().find((u) => u.email === email.trim().toLowerCase());
    if (!user || user.passwordHash !== hashPassword(password)) {
      throw new Error('بيانات الدخول غير صحيحة، تحقق من البريد وكلمة المرور');
    }
    this.startSession(user.id);
    return user;
  }

  async logout(): Promise<void> {
    await delay(150);
    db.remove(STORAGE_KEYS.session);
  }

  async current(): Promise<User | null> {
    const id = localStorage.getItem(STORAGE_KEYS.session);
    if (!id) return null;
    return this.readUsers().find((u) => u.id === id) ?? null;
  }
}

/** نقطة التبديل الوحيدة: استبدل التنفيذ هنا عند إضافة API */
export const authService: IAuthService = new LocalAuthService();

/** للاستخدام الداخلي في خدمة الصفحات (الحساب التجريبي) */
export { hashPassword };
