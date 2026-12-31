import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, LogOut, Menu } from 'lucide-react';
import { BirthdayBanner } from './components/BirthdayBanner';
import { BirthdayCardView } from './components/BirthdayCardView';
import { CeoAdminPanel } from './components/CeoAdminPanel';
import { ChapterView } from './components/ChapterView';
import { ComparisonTable } from './components/ComparisonTable';
import { HomeView } from './components/HomeView';
import { LoginPage } from './components/LoginPage';
import { MyLearningNotes } from './components/MyLearningNotes';
import { SearchResultsPanel } from './components/SearchResultsPanel';
import { Sidebar } from './components/Sidebar';
import {
  COMPARISON_ROWS,
  INITIAL_LEARNING_NOTES,
  NOTEBOOK_CHAPTERS,
} from './data/notebookData';
import {
  getTodaysBirthdays,
  isPortalInitialized,
  STAFF_STORAGE_KEY,
  verifyActiveSession,
} from './services/authService';
import {
  ActiveView,
  AuthSession,
  BirthdayPerson,
  ChapterId,
  LearningNote,
  SearchResult,
} from './types/notebook';

const STORAGE_KEYS = {
  notes: 'egi_notebook_notes_v1',
  completedSteps: 'egi_notebook_completed_steps_v1',
  checklist: 'egi_notebook_checklist_v1',
  theme: 'egi_notebook_theme_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [portalInitialized, setPortalInitialized] = useState(false);
  // Session is kept strictly in React memory — never stored in localStorage.
  const [session, setSession] = useState<AuthSession | null>(null);
  const [revokedNotice, setRevokedNotice] = useState<string | null>(null);
  const [todaysBirthdays, setTodaysBirthdays] = useState<BirthdayPerson[]>([]);
  const [birthdayDismissed, setBirthdayDismissed] = useState(false);
  const [selectedBirthdayStaffId, setSelectedBirthdayStaffId] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [notes, setNotes] = useState<LearningNote[]>(() =>
    loadJson<LearningNote[]>(STORAGE_KEYS.notes, INITIAL_LEARNING_NOTES)
  );
  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.completedSteps, [])
  );
  const [checkedChecklistKeys, setCheckedChecklistKeys] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.checklist, [])
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'dark';
    } catch {
      return false;
    }
  });
  const [pendingScrollStepId, setPendingScrollStepId] = useState<string | null>(null);

  const handleLogout = useCallback((notice?: string) => {
    setSession(null);
    setTodaysBirthdays([]);
    setBirthdayDismissed(false);
    setSelectedBirthdayStaffId(null);
    setActiveView('home');
    setSearchQuery('');
    setIsMobileMenuOpen(false);
    setRevokedNotice(notice ?? null);
  }, []);

  const handleOpenBirthdayCard = useCallback((staffId: string) => {
    setSelectedBirthdayStaffId(staffId);
    setActiveView('birthdays');
    setSearchQuery('');
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refreshBirthdays = useCallback(async (activeSession: AuthSession | null) => {
    if (!activeSession) {
      setTodaysBirthdays([]);
      return;
    }
    const list = await getTodaysBirthdays(activeSession);
    setTodaysBirthdays(list);
  }, []);

  useEffect(() => {
    setBirthdayDismissed(false);
    void refreshBirthdays(session);
  }, [session, refreshBirthdays]);

  // Check whether CEO account has already been initialized.
  useEffect(() => {
    let active = true;
    void isPortalInitialized().then((initialized) => {
      if (!active) return;
      setPortalInitialized(initialized);
      setAuthReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Immediately revoke access if CEO removes staff or resets password (including across tabs).
  useEffect(() => {
    if (!session) return;

    const recheck = async () => {
      const stillValid = await verifyActiveSession(session);
      if (!stillValid) {
        handleLogout(
          'നിങ്ങളുടെ അക്കൗണ്ടിന്റെ അനുമതി നീക്കം ചെയ്തിരിക്കുന്നു അല്ലെങ്കിൽ പാസ്‌വേർഡ് മാറ്റിയിരിക്കുന്നു. ദയവായി സിഇഒയുമായി ബന്ധപ്പെടുക.'
        );
      } else {
        void refreshBirthdays(session);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STAFF_STORAGE_KEY) {
        void recheck();
      }
    };

    const handleFocus = () => {
      void recheck();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);
    const interval = window.setInterval(() => {
      void recheck();
    }, 10_000);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
      window.clearInterval(interval);
    };
  }, [session, handleLogout]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completedSteps, JSON.stringify(completedStepIds));
    } catch {
      // ignore
    }
  }, [completedStepIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkedChecklistKeys));
    } catch {
      // ignore
    }
  }, [checkedChecklistKeys]);

  useEffect(() => {
    if (!pendingScrollStepId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingScrollStepId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollStepId(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeView, pendingScrollStepId]);

  const handleSelectView = (view: ActiveView) => {
    if (view === 'ceo-panel' && session?.accountRole !== 'ceo') {
      return;
    }
    setActiveView(view);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapterId: ChapterId) => {
    handleSelectView(chapterId);
  };

  const handleToggleStepDone = (stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleToggleChecklist = (key: string) => {
    setCheckedChecklistKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleAddNote = (title: string, chapterId: ChapterId | 'general', content: string) => {
    const now = new Date().toISOString();
    const newNote: LearningNote = {
      id: `note-${Date.now()}`,
      title,
      chapterId,
      content,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleUpdateNote = (
    id: string,
    title: string,
    chapterId: ChapterId | 'general',
    content: string
  ) => {
    const now = new Date().toISOString();
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, title, chapterId, content, updatedAt: now } : note
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handleSaveChapterNoteToMyNotes = (
    title: string,
    chapterId: ChapterId,
    content: string
  ) => {
    const alreadyExists = notes.some((n) => n.content.trim() === content.trim());
    if (alreadyExists) return;
    handleAddNote(title, chapterId, content);
  };

  const searchResults = useMemo<SearchResult[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || !session) return [];

    const results: SearchResult[] = [];

    for (const chapter of NOTEBOOK_CHAPTERS) {
      const chHaystack = `${chapter.title} ${chapter.englishTitle} ${chapter.description} ${chapter.categoryLabel}`.toLowerCase();
      if (chHaystack.includes(q)) {
        results.push({
          id: `ch-${chapter.id}`,
          kind: 'chapter',
          title: `${chapter.number}. ${chapter.title}`,
          subtitle: chapter.englishTitle,
          preview: chapter.description,
          targetView: chapter.id,
        });
      }

      for (const step of chapter.steps) {
        const stepHaystack = [
          step.title,
          step.englishSubtitle,
          step.summary,
          step.details.join(' '),
          step.callout?.body ?? '',
          step.snippet?.code ?? '',
        ]
          .join(' ')
          .toLowerCase();

        if (stepHaystack.includes(q)) {
          results.push({
            id: `st-${step.id}`,
            kind: 'step',
            title: `${step.title} (${step.englishSubtitle})`,
            subtitle: `${chapter.number}. ${chapter.shortTitle}`,
            preview: step.summary,
            targetView: chapter.id,
            stepId: step.id,
          });
        }
      }
    }

    for (const row of COMPARISON_ROWS) {
      const rowHaystack = `${row.stack} ${row.malayalamSubtitle} ${row.setupSpeed} ${row.hostingType} ${row.bestFor} ${row.mainWatchOut}`.toLowerCase();
      if (rowHaystack.includes(q)) {
        results.push({
          id: `cmp-${row.chapterId}`,
          kind: 'comparison',
          title: row.stack,
          subtitle: 'താരതമ്യ പട്ടിക',
          preview: `${row.bestFor} — ${row.mainWatchOut}`,
          targetView: 'comparison',
        });
      }
    }

    for (const note of notes) {
      const noteHaystack = `${note.title} ${note.content}`.toLowerCase();
      if (noteHaystack.includes(q)) {
        results.push({
          id: `nt-${note.id}`,
          kind: 'note',
          title: note.title,
          subtitle: 'എന്റെ പഠനക്കുറിപ്പുകൾ',
          preview: note.content,
          targetView: 'notes',
        });
      }
    }

    return results;
  }, [searchQuery, notes, session]);

  const handleSelectSearchResult = (result: SearchResult) => {
    setSearchQuery('');
    setActiveView(result.targetView);
    if (result.stepId) {
      setPendingScrollStepId(result.stepId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Loading state before checking initialization
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] dark:bg-[#0F141A] flex items-center justify-center p-6 text-sm text-[#525B6B] dark:text-[#9AA6B8]">
        പോർട്ടൽ പരിശോധിക്കുന്നു...
      </div>
    );
  }

  // Strict Staff-Only Gate — no notebook content is rendered until authenticated.
  if (!session) {
    return (
      <LoginPage
        isInitialized={portalInitialized}
        onAuthenticated={(newSession, isFirstSetup) => {
          setPortalInitialized(true);
          setRevokedNotice(null);
          setActiveView(isFirstSetup && newSession.accountRole === 'ceo' ? 'ceo-panel' : 'home');
          setSession(newSession);
        }}
        revokedNotice={revokedNotice}
        onClearNotice={() => setRevokedNotice(null)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
    );
  }

  const activeChapterIndex = NOTEBOOK_CHAPTERS.findIndex((c) => c.id === activeView);
  const activeChapter = activeChapterIndex >= 0 ? NOTEBOOK_CHAPTERS[activeChapterIndex] : null;
  const prevChapter = activeChapterIndex > 0 ? NOTEBOOK_CHAPTERS[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex >= 0 && activeChapterIndex < NOTEBOOK_CHAPTERS.length - 1
      ? NOTEBOOK_CHAPTERS[activeChapterIndex + 1]
      : null;

  const trimmedQuery = searchQuery.trim();

  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#181C24] dark:bg-[#0F141A] dark:text-[#E8ECF2] flex">
      <Sidebar
        session={session}
        chapters={NOTEBOOK_CHAPTERS}
        activeView={activeView}
        onSelectView={handleSelectView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        completedStepIds={completedStepIds}
        notesCount={notes.length}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onLogout={() => handleLogout()}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact mobile top bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between gap-3 bg-white/95 dark:bg-[#141A22]/95 backdrop-blur border-b border-[#E2E6ED] dark:border-[#242E3B]">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 -ml-2 rounded-lg text-[#3E4654] hover:bg-[#F1F4F7] dark:text-[#CBD3DF] dark:hover:bg-[#1F2935] cursor-pointer"
            aria-label="നോട്ട്ബുക്ക് മെനു തുറക്കുക"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => handleSelectView('home')}
            className="inline-flex items-center gap-2 font-bold text-[15px] text-[#181C24] dark:text-[#F0F4F8] whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
            <span>EGI (എജിഐ)</span>
          </button>

          <button
            type="button"
            onClick={() => handleLogout()}
            className="inline-flex items-center gap-1 px-2 py-1.5 -mr-1 rounded-lg text-xs font-medium text-[#B42318] dark:text-[#F97066] hover:bg-[#FEF3F2] dark:hover:bg-[#2C1817] cursor-pointer whitespace-nowrap"
            aria-label="ലോഗ് ഔട്ട്"
          >
            <LogOut className="w-4 h-4" />
            <span>ലോഗ് ഔട്ട്</span>
          </button>
        </header>

        {/* Main reading area */}
        <main className="flex-1 w-full max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-9 lg:py-11">
          {!birthdayDismissed && todaysBirthdays.length > 0 && activeView !== 'birthdays' && (
            <BirthdayBanner
              people={todaysBirthdays}
              onDismiss={() => setBirthdayDismissed(true)}
              onOpenCard={handleOpenBirthdayCard}
            />
          )}

          {trimmedQuery ? (
            <SearchResultsPanel
              query={trimmedQuery}
              results={searchResults}
              onClear={() => setSearchQuery('')}
              onSelectResult={handleSelectSearchResult}
            />
          ) : activeView === 'birthdays' ? (
            <BirthdayCardView session={session} initialStaffId={selectedBirthdayStaffId} />
          ) : activeView === 'ceo-panel' && session.accountRole === 'ceo' ? (
            <CeoAdminPanel
              session={session}
              onSessionUpdated={setSession}
              onStaffChanged={() => {
                setBirthdayDismissed(false);
                void refreshBirthdays(session);
              }}
              onOpenBirthdayCard={handleOpenBirthdayCard}
            />
          ) : activeView === 'home' ? (
            <HomeView
              chapters={NOTEBOOK_CHAPTERS}
              comparisonRows={COMPARISON_ROWS}
              completedStepIds={completedStepIds}
              notesCount={notes.length}
              onSelectChapter={handleSelectChapter}
              onOpenNotes={() => handleSelectView('notes')}
            />
          ) : activeView === 'comparison' ? (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#E2E6ED] dark:border-[#26303E]">
                <p className="text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-1.5">
                  റഫറൻസ് പട്ടിക
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
                  സാങ്കേതിക താരതമ്യ പട്ടിക
                </h1>
              </div>
              <ComparisonTable rows={COMPARISON_ROWS} onOpenChapter={handleSelectChapter} />
            </div>
          ) : activeView === 'notes' ? (
            <MyLearningNotes
              notes={notes}
              onAddNote={handleAddNote}
              onUpdateNote={handleUpdateNote}
              onDeleteNote={handleDeleteNote}
            />
          ) : activeChapter ? (
            <ChapterView
              chapter={activeChapter}
              prevChapter={prevChapter}
              nextChapter={nextChapter}
              completedStepIds={completedStepIds}
              onToggleStepDone={handleToggleStepDone}
              checkedChecklistKeys={checkedChecklistKeys}
              onToggleChecklist={handleToggleChecklist}
              onSelectChapter={handleSelectChapter}
              onBackHome={() => handleSelectView('home')}
              onSaveToMyNotes={handleSaveChapterNoteToMyNotes}
            />
          ) : null}
        </main>

        {/* Quiet notebook footer */}
        <footer className="w-full max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-6 border-t border-[#E6EAF0] dark:border-[#212A36] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7485] dark:text-[#7E8CA0]">
          <span>EGI (എജിഐ) · ഔദ്യോഗിക സ്റ്റാഫ് നോട്ട്ബുക്ക്</span>
          <span>സ്റ്റാഫ്സിന് മാത്രം · സുരക്ഷിത പ്രവേശനം</span>
        </footer>
      </div>
    </div>
  );
}
