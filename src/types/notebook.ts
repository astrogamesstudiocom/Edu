export type ChapterId = 'ai-studio-netlify' | 'wordpress' | 'sb' | 'php';

export type ActiveView = 'home' | ChapterId | 'comparison' | 'notes';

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
