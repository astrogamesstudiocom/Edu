import {
  AuthSession,
  BirthdayDirectoryEntry,
  BirthdayPerson,
  StaffAccountRecord,
  StaffPublicProfile,
} from '../types/notebook';

/**
 * EGI Staff-Only Authentication Service
 * -------------------------------------
 * - Passwords are never stored or returned in plaintext (salted PBKDF2-SHA-256 via Web Crypto).
 * - Public registration is strictly disabled; only the CEO can create/reset/remove staff accounts.
 * - First-run setup claims the single CEO account once and then permanently locks.
 * - Active session tokens are kept strictly in React memory (never persisted to localStorage).
 *
 * Future Backend Integration:
 * Replace `storageAdapter` below with REST API calls, Firebase Auth/Firestore,
 * or Google Sheets / Apps Script endpoints while preserving the exported functions.
 */

export const STAFF_STORAGE_KEY = 'egi_staff_directory_v1';

const PBKDF2_ITERATIONS = 100_000;
const MIN_PASSWORD_LENGTH = 6;
const MAX_NAME_LENGTH = 80;
const MAX_ROLE_LENGTH = 80;

export const INVALID_LOGIN_MESSAGE =
  'ക്ഷമിക്കണം, നിങ്ങളുടെ പേരോ പാസ്‌വേർഡോ തെറ്റാണ്. സിഇഒ നൽകിയ വിവരങ്ങൾ ഉപയോഗിക്കുക.';

export interface AuthStoreAdapter {
  readAccounts(): Promise<StaffAccountRecord[]>;
  writeAccounts(accounts: StaffAccountRecord[]): Promise<void>;
}

const localStorageAdapter: AuthStoreAdapter = {
  async readAccounts(): Promise<StaffAccountRecord[]> {
    try {
      const raw = localStorage.getItem(STAFF_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is StaffAccountRecord =>
          Boolean(
            item &&
              typeof item.id === 'string' &&
              typeof item.name === 'string' &&
              typeof item.normalizedName === 'string' &&
              typeof item.passwordSalt === 'string' &&
              typeof item.passwordHash === 'string' &&
              (item.accountRole === 'ceo' || item.accountRole === 'staff')
          )
      );
    } catch {
      return [];
    }
  },

  async writeAccounts(accounts: StaffAccountRecord[]): Promise<void> {
    localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(accounts));
  },
};

let activeAdapter: AuthStoreAdapter = localStorageAdapter;

export function configureAuthAdapter(adapter: AuthStoreAdapter): void {
  activeAdapter = adapter;
}

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

function cleanText(value: string, maxLen: number): string {
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function generateId(prefix: string): string {
  const randomBytes = new Uint8Array(8);
  crypto.getRandomValues(randomBytes);
  const hex = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${prefix}-${Date.now().toString(36)}-${hex}`;
}

async function hashPassword(password: string, existingSaltB64?: string): Promise<{
  salt: string;
  hash: string;
}> {
  const encoder = new TextEncoder();
  const saltBytes = existingSaltB64
    ? base64ToBytes(existingSaltB64)
    : crypto.getRandomValues(new Uint8Array(16));

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return {
    salt: existingSaltB64 ?? bytesToBase64(saltBytes),
    hash: bytesToBase64(new Uint8Array(derivedBits)),
  };
}

function isValidDateOfBirth(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const currentYear = new Date().getFullYear();
  if (y < 1920 || y > currentYear || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return false;
  }
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  if (dt.getTime() > todayUtc) return false;
  return true;
}

export function isBirthdayToday(dateOfBirth?: string, now: Date = new Date()): boolean {
  if (!dateOfBirth || !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return false;
  const [, month, day] = dateOfBirth.split('-').map(Number);
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();
  if (month === todayMonth && day === todayDay) return true;
  // Celebrate Feb 29 birthdays on Feb 28 in non-leap years.
  const year = now.getFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  if (!isLeap && month === 2 && day === 29 && todayMonth === 2 && todayDay === 28) {
    return true;
  }
  return false;
}

function toPublicProfile(record: StaffAccountRecord): StaffPublicProfile {
  return {
    id: record.id,
    name: record.name,
    roleTitle: record.roleTitle,
    accountRole: record.accountRole,
    dateOfBirth: record.dateOfBirth,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    active: record.active,
  };
}

async function requireValidCeoSession(session: AuthSession | null): Promise<StaffAccountRecord[]> {
  if (!session || session.accountRole !== 'ceo') {
    throw new Error('ഈ പ്രവർത്തനം നടത്താൻ സിഇഒ അനുമതി നിർബന്ധമാണ്.');
  }
  const accounts = await activeAdapter.readAccounts();
  const ceo = accounts.find(
    (a) => a.id === session.userId && a.accountRole === 'ceo' && a.active
  );
  if (!ceo) {
    throw new Error('നിങ്ങളുടെ സിഇഒ സെഷൻ അസാധുവാണ്. ദയവായി വീണ്ടും ലോഗിൻ ചെയ്യുക.');
  }
  return accounts;
}

export async function isPortalInitialized(): Promise<boolean> {
  const accounts = await activeAdapter.readAccounts();
  return accounts.some((a) => a.accountRole === 'ceo' && a.active);
}

/**
 * One-time initial CEO account setup.
 * Permanently rejects once a CEO account already exists.
 */
export async function initializeCeoAccount(
  name: string,
  password: string,
  dateOfBirth?: string
): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  const accounts = await activeAdapter.readAccounts();
  if (accounts.some((a) => a.accountRole === 'ceo' && a.active)) {
    return {
      ok: false,
      error: 'സിഇഒ അക്കൗണ്ട് ഇതിനകം സജ്ജീകരിച്ചിട്ടുണ്ട്. ദയവായി ലോഗിൻ ചെയ്യുക.',
    };
  }

  const cleanedName = cleanText(name, MAX_NAME_LENGTH);
  if (cleanedName.length < 2) {
    return { ok: false, error: 'ദയവായി ശരിയായ സിഇഒ പേര് നൽകുക.' };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `പാസ്‌വേർഡിന് കുറഞ്ഞത് ${MIN_PASSWORD_LENGTH} അക്ഷരങ്ങളെങ്കിലും വേണം.`,
    };
  }
  const cleanedDob = dateOfBirth?.trim() || undefined;
  if (cleanedDob && !isValidDateOfBirth(cleanedDob)) {
    return { ok: false, error: 'ദയവായി ശരിയായ ജനനത്തീയതി നൽകുക.' };
  }

  const { salt, hash } = await hashPassword(password);
  const now = new Date().toISOString();
  const ceoRecord: StaffAccountRecord = {
    id: generateId('ceo'),
    name: cleanedName,
    normalizedName: normalizeName(cleanedName),
    roleTitle: 'സിഇഒ (CEO)',
    accountRole: 'ceo',
    dateOfBirth: cleanedDob,
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: now,
    updatedAt: now,
    active: true,
  };

  await activeAdapter.writeAccounts([ceoRecord]);

  return {
    ok: true,
    session: {
      sessionId: generateId('sess'),
      userId: ceoRecord.id,
      name: ceoRecord.name,
      roleTitle: ceoRecord.roleTitle,
      accountRole: ceoRecord.accountRole,
      dateOfBirth: ceoRecord.dateOfBirth,
      tokenVersion: Date.parse(ceoRecord.updatedAt) || Date.now(),
      issuedAt: now,
    },
  };
}

/**
 * Authenticates an approved active staff member or CEO.
 */
export async function authenticateUser(
  nameInput: string,
  passwordInput: string
): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  const normalized = normalizeName(nameInput);
  if (!normalized || !passwordInput) {
    return { ok: false, error: INVALID_LOGIN_MESSAGE };
  }

  const accounts = await activeAdapter.readAccounts();
  const account = accounts.find((a) => a.active && a.normalizedName === normalized);
  if (!account) {
    // Perform a dummy PBKDF2 run to keep timing close to a real verification.
    await hashPassword(passwordInput);
    return { ok: false, error: INVALID_LOGIN_MESSAGE };
  }

  const { hash } = await hashPassword(passwordInput, account.passwordSalt);
  if (!constantTimeEqual(hash, account.passwordHash)) {
    return { ok: false, error: INVALID_LOGIN_MESSAGE };
  }

  return {
    ok: true,
    session: {
      sessionId: generateId('sess'),
      userId: account.id,
      name: account.name,
      roleTitle: account.roleTitle,
      accountRole: account.accountRole,
      dateOfBirth: account.dateOfBirth,
      tokenVersion: Date.parse(account.updatedAt) || 0,
      issuedAt: new Date().toISOString(),
    },
  };
}

/**
 * Verifies that an in-memory session is still backed by an active account
 * whose credentials haven't been revoked or reset.
 */
export async function verifyActiveSession(session: AuthSession | null): Promise<boolean> {
  if (!session) return false;
  const accounts = await activeAdapter.readAccounts();
  const account = accounts.find((a) => a.id === session.userId && a.active);
  if (!account) return false;
  if (account.accountRole !== session.accountRole) return false;
  const currentVersion = Date.parse(account.updatedAt) || 0;
  if (session.tokenVersion !== currentVersion) return false;
  return true;
}

/**
 * CEO-only: Returns public-safe profiles of active staff members (never password hashes).
 */
export async function listActiveStaff(session: AuthSession | null): Promise<StaffPublicProfile[]> {
  const accounts = await requireValidCeoSession(session);
  return accounts
    .filter((a) => a.active && a.accountRole === 'staff')
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .map(toPublicProfile);
}

/**
 * CEO-only: Adds a new staff member with a hashed joining password.
 */
export async function addStaffMember(
  session: AuthSession | null,
  input: { name: string; password: string; roleTitle?: string; dateOfBirth: string }
): Promise<{ ok: true; staff: StaffPublicProfile } | { ok: false; error: string }> {
  let accounts: StaffAccountRecord[];
  try {
    accounts = await requireValidCeoSession(session);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'അനുമതി നിരസിച്ചു.' };
  }

  const cleanedName = cleanText(input.name, MAX_NAME_LENGTH);
  const cleanedRole = cleanText(input.roleTitle ?? '', MAX_ROLE_LENGTH) || 'സ്റ്റാഫ് അംഗം';
  const cleanedDob = (input.dateOfBirth ?? '').trim();
  const normalized = normalizeName(cleanedName);

  if (cleanedName.length < 2) {
    return { ok: false, error: 'ദയവായി സ്റ്റാഫിന്റെ പേര് വ്യക്തമായി നൽകുക.' };
  }
  if (input.password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `ലോഗിൻ പാസ്‌വേർഡിന് കുറഞ്ഞത് ${MIN_PASSWORD_LENGTH} അക്ഷരങ്ങളെങ്കിലും വേണം.`,
    };
  }
  if (!cleanedDob) {
    return { ok: false, error: 'ദയവായി സ്റ്റാഫിന്റെ ജനനത്തീയതി നൽകുക.' };
  }
  if (!isValidDateOfBirth(cleanedDob)) {
    return { ok: false, error: 'ദയവായി ശരിയായ ജനനത്തീയതി നൽകുക.' };
  }
  if (accounts.some((a) => a.active && a.normalizedName === normalized)) {
    return {
      ok: false,
      error: 'ഈ പേരിൽ മറ്റൊരു സ്റ്റാഫ് അംഗം ഇതിനകം നിലവിലുണ്ട്.',
    };
  }

  const { salt, hash } = await hashPassword(input.password);
  const now = new Date().toISOString();
  const newStaff: StaffAccountRecord = {
    id: generateId('staff'),
    name: cleanedName,
    normalizedName: normalized,
    roleTitle: cleanedRole,
    accountRole: 'staff',
    dateOfBirth: cleanedDob,
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: now,
    updatedAt: now,
    active: true,
  };

  await activeAdapter.writeAccounts([...accounts, newStaff]);
  return { ok: true, staff: toPublicProfile(newStaff) };
}

/**
 * CEO-only: Resets a staff member's password with a fresh random salt & hash.
 */
export async function resetStaffPassword(
  session: AuthSession | null,
  staffId: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  let accounts: StaffAccountRecord[];
  try {
    accounts = await requireValidCeoSession(session);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'അനുമതി നിരസിച്ചു.' };
  }

  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `പുതിയ പാസ്‌വേർഡിന് കുറഞ്ഞത് ${MIN_PASSWORD_LENGTH} അക്ഷരങ്ങളെങ്കിലും വേണം.`,
    };
  }

  const targetIndex = accounts.findIndex(
    (a) => a.id === staffId && a.accountRole === 'staff' && a.active
  );
  if (targetIndex < 0) {
    return { ok: false, error: 'തിരഞ്ഞെടുത്ത സ്റ്റാഫ് അംഗത്തെ കണ്ടെത്താനായില്ല.' };
  }

  const { salt, hash } = await hashPassword(newPassword);
  const updated = [...accounts];
  updated[targetIndex] = {
    ...updated[targetIndex],
    passwordSalt: salt,
    passwordHash: hash,
    updatedAt: new Date().toISOString(),
  };

  await activeAdapter.writeAccounts(updated);
  return { ok: true };
}

/**
 * CEO-only: Removes a staff member's access immediately.
 */
export async function removeStaffMember(
  session: AuthSession | null,
  staffId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  let accounts: StaffAccountRecord[];
  try {
    accounts = await requireValidCeoSession(session);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'അനുമതി നിരസിച്ചു.' };
  }

  const target = accounts.find((a) => a.id === staffId && a.accountRole === 'staff' && a.active);
  if (!target) {
    return { ok: false, error: 'തിരഞ്ഞെടുത്ത സ്റ്റാഫ് അംഗത്തെ കണ്ടെത്താനായില്ല.' };
  }

  const remaining = accounts.filter((a) => a.id !== staffId);
  await activeAdapter.writeAccounts(remaining);
  return { ok: true };
}

/**
 * CEO-only: Updates the CEO's own password after verifying the current password.
 * Returns an updated AuthSession with a new tokenVersion so older tabs are signed out.
 */
export async function changeCeoPassword(
  session: AuthSession | null,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  let accounts: StaffAccountRecord[];
  try {
    accounts = await requireValidCeoSession(session);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'അനുമതി നിരസിച്ചു.' };
  }

  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `പുതിയ പാസ്‌വേർഡിന് കുറഞ്ഞത് ${MIN_PASSWORD_LENGTH} അക്ഷരങ്ങളെങ്കിലും വേണം.`,
    };
  }

  const ceoIndex = accounts.findIndex(
    (a) => a.id === session?.userId && a.accountRole === 'ceo' && a.active
  );
  if (ceoIndex < 0) {
    return { ok: false, error: 'സിഇഒ അക്കൗണ്ട് കണ്ടെത്താനായില്ല.' };
  }

  const ceoRecord = accounts[ceoIndex];
  const currentCheck = await hashPassword(currentPassword, ceoRecord.passwordSalt);
  if (!constantTimeEqual(currentCheck.hash, ceoRecord.passwordHash)) {
    return { ok: false, error: 'നിലവിലെ പാസ്‌വേർഡ് തെറ്റാണ്.' };
  }

  const { salt, hash } = await hashPassword(newPassword);
  const now = new Date().toISOString();
  const updated = [...accounts];
  updated[ceoIndex] = {
    ...ceoRecord,
    passwordSalt: salt,
    passwordHash: hash,
    updatedAt: now,
  };

  await activeAdapter.writeAccounts(updated);

  return {
    ok: true,
    session: {
      ...session!,
      tokenVersion: Date.parse(now) || Date.now(),
      issuedAt: now,
    },
  };
}

/**
 * CEO-only: Updates a staff member's date of birth.
 * Does not bump tokenVersion so existing staff sessions stay logged in.
 */
export async function updateStaffDateOfBirth(
  session: AuthSession | null,
  staffId: string,
  dateOfBirth: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  let accounts: StaffAccountRecord[];
  try {
    accounts = await requireValidCeoSession(session);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'അനുമതി നിരസിച്ചു.' };
  }

  const cleanedDob = dateOfBirth.trim();
  if (!isValidDateOfBirth(cleanedDob)) {
    return { ok: false, error: 'ദയവായി ശരിയായ ജനനത്തീയതി നൽകുക.' };
  }

  const targetIndex = accounts.findIndex((a) => a.id === staffId && a.active);
  if (targetIndex < 0) {
    return { ok: false, error: 'തിരഞ്ഞെടുത്ത സ്റ്റാഫ് അംഗത്തെ കണ്ടെത്താനായില്ല.' };
  }

  const updated = [...accounts];
  updated[targetIndex] = {
    ...updated[targetIndex],
    dateOfBirth: cleanedDob,
  };

  await activeAdapter.writeAccounts(updated);
  return { ok: true };
}

/**
 * Authenticated-only: Returns minimal display info for active members celebrating a birthday today.
 */
export async function getTodaysBirthdays(session: AuthSession | null): Promise<BirthdayPerson[]> {
  if (!session) return [];
  const valid = await verifyActiveSession(session);
  if (!valid) return [];

  const accounts = await activeAdapter.readAccounts();
  const now = new Date();
  return accounts
    .filter((a) => a.active && isBirthdayToday(a.dateOfBirth, now))
    .map((a) => ({
      id: a.id,
      name: a.name,
      roleTitle: a.roleTitle,
      isSelf: a.id === session.userId,
    }));
}

function getDaysUntilBirthday(month: number, day: number, now: Date): number {
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const resolveDayForYear = (y: number) =>
    month === 2 && day === 29 && !isLeapYear(y) ? 28 : day;

  let next = new Date(now.getFullYear(), month - 1, resolveDayForYear(now.getFullYear()));
  if (next.getTime() < todayStart.getTime()) {
    next = new Date(now.getFullYear() + 1, month - 1, resolveDayForYear(now.getFullYear() + 1));
  }
  const diffMs = next.getTime() - todayStart.getTime();
  return Math.round(diffMs / 86_400_000);
}

/**
 * Authenticated-only: Returns upcoming birthday entries sorted by nearest date.
 * Omits birth year, hashes, and salts for privacy.
 */
export async function getStaffBirthdayDirectory(
  session: AuthSession | null
): Promise<BirthdayDirectoryEntry[]> {
  if (!session) return [];
  const valid = await verifyActiveSession(session);
  if (!valid) return [];

  const accounts = await activeAdapter.readAccounts();
  const now = new Date();

  return accounts
    .filter((a) => a.active && a.dateOfBirth && /^\d{4}-\d{2}-\d{2}$/.test(a.dateOfBirth))
    .map((a) => {
      const [, m, d] = a.dateOfBirth!.split('-').map(Number);
      const daysUntil = getDaysUntilBirthday(m, d, now);
      return {
        id: a.id,
        name: a.name,
        roleTitle: a.roleTitle,
        birthMonth: m,
        birthDay: d,
        daysUntil,
        isToday: daysUntil === 0,
        isSelf: a.id === session.userId,
      };
    })
    .sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name));
}



