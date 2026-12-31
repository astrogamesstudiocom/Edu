export type ChapterId = 'ai-studio-netlify' | 'wordpress' | 'sb' | 'php';

export type ActiveView = 'home' | ChapterId | 'comparison' | 'notes' | 'birthdays' | 'ceo-panel';

export type UserRole = 'ceo' | 'staff';

export interface StaffAccountRecord {
  id: string;
  name: string;
  normalizedName: string;
  roleTitle: string;
  accountRole: UserRole;
  dateOfBirth?: string; // YYYY-MM-DD
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
  active: boolean;
}

/** Public-safe projection — never includes passwordHash or passwordSalt */
export interface StaffPublicProfile {
  id: string;
  name: string;
  roleTitle: string;
  accountRole: UserRole;
  dateOfBirth?: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
  active: boolean;
}

export interface AuthSession {
  sessionId: string;
  userId: string;
  name: string;
  roleTitle: string;
  accountRole: UserRole;
  dateOfBirth?: string; // YYYY-MM-DD
  tokenVersion: number;
  issuedAt: string;
}

export interface BirthdayPerson {
  id: string;
  name: string;
  roleTitle: string;
  isSelf: boolean;
}

export interface BirthdayDirectoryEntry {
  id: string;
  name: string;
  roleTitle: string;
  birthMonth: number; // 1-12
  birthDay: number; // 1-31
  daysUntil: number;
  isToday: boolean;
  isSelf: boolean;
}

export interface NotebookSnippet {
  title: string;
  language: string;
  code: string;
  note?: string;
}

export interface NotebookStep {
  id: string;
  stepNumber: number;
  title: string;
  englishSubtitle: string;
  summary: string;
  details: string[];
  copyText: string;
  callout?: {
    type: 'info' | 'warning';
    title: string;
    body: string;
  };
  snippet?: NotebookSnippet;
}

export interface NotebookChapter {
  id: ChapterId;
  number: string;
  shortTitle: string;
  title: string;
  englishTitle: string;
  categoryLabel: string;
  readingMinutes: number;
  description: string;
  overviewPoints: string[];
  quickNoteBlock?: {
    title: string;
    subtitle: string;
    lines: string[];
    fullText: string;
  };
  verificationBox?: {
    title: string;
    body: string;
    items: string[];
  };
  steps: NotebookStep[];
  checklist: string[];
}

export interface ComparisonRow {
  chapterId: ChapterId;
  stack: string;
  malayalamSubtitle: string;
  setupSpeed: string;
  hostingType: string;
  bestFor: string;
  mainWatchOut: string;
}

export interface LearningNote {
  id: string;
  title: string;
  chapterId: ChapterId | 'general';
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface SearchResult {
  id: string;
  kind: 'chapter' | 'step' | 'note' | 'comparison';
  title: string;
  subtitle: string;
  preview: string;
  targetView: ActiveView;
  stepId?: string;
}
