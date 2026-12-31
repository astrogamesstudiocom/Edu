import {
  BookOpen,
  Cake,
  Home,
  LogOut,
  Moon,
  NotebookPen,
  Search,
  ShieldCheck,
  Sun,
  Table2,
  X,
} from 'lucide-react';
import { ActiveView, AuthSession, NotebookChapter } from '../types/notebook';

interface SidebarProps {
  session: AuthSession;
  chapters: NotebookChapter[];
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  completedStepIds: string[];
  notesCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  session,
  chapters,
  activeView,
  onSelectView,
  searchQuery,
  onSearchChange,
  completedStepIds,
  notesCount,
  isDark,
  onToggleTheme,
  onLogout,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const totalSteps = chapters.reduce((acc, ch) => acc + ch.steps.length, 0);
  const completedCount = completedStepIds.length;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-[#0F141A]/45 lg:hidden transition-opacity"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[284px] flex flex-col bg-white dark:bg-[#141A22] border-r border-[#E2E6ED] dark:border-[#242E3B] transform transition-transform duration-200 ease-out lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="നോട്ട്ബുക്ക് നാവിഗേഷൻ"
      >
        {/* Brand header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#ECEFF4] dark:border-[#222C38]">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]/40 rounded-md"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F5C6E] text-white dark:bg-[#1E7C91] shrink-0">
              <BookOpen className="w-4 h-4" />
            </span>
            <span className="font-bold text-[17px] tracking-tight text-[#181C24] dark:text-[#F0F4F8] whitespace-nowrap">
              EGI (എജിഐ)
            </span>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 rounded-lg text-[#525B6B] hover:bg-[#F1F4F7] dark:text-[#9AA6B8] dark:hover:bg-[#1E2733] cursor-pointer"
            aria-label="മെനു അടയ്ക്കുക"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search input */}
        <div className="px-4 pt-4 pb-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B7485] dark:text-[#8492A6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="നോട്ട്ബുക്കിൽ തിരയുക..."
              aria-label="നോട്ട്ബുക്കിൽ തിരയുക"
              className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-[#F4F6F9] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#70798A] dark:placeholder:text-[#7E8CA0] border border-[#E2E6ED] dark:border-[#2A3544] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[#6B7485] hover:text-[#181C24] dark:text-[#8492A6] dark:hover:text-white cursor-pointer"
                aria-label="തിരയൽ മായ്ക്കുക"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto thin-scrollbar px-3 pb-4 space-y-5">
          {/* Primary Home */}
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeView === 'home'
                  ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                  : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="truncate">ഹോം</span>
            </button>
          </div>

          {/* Chapters */}
          <div>
            <p className="px-3 mb-2 text-xs font-medium text-[#6B7485] dark:text-[#7E8CA0]">
              അധ്യായങ്ങൾ
            </p>
            <div className="space-y-0.5">
              {chapters.map((chapter) => {
                const isActive = activeView === chapter.id;
                const chapterDone = chapter.steps.filter((s) => completedStepIds.includes(s.id)).length;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleNav(chapter.id)}
                    className={`w-full flex items-start justify-between gap-2 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                        : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums mt-0.5 shrink-0 ${
                          isActive ? 'text-[#0F5C6E] dark:text-[#9BE2F0]' : 'text-[#7C8596] dark:text-[#768499]'
                        }`}
                      >
                        {chapter.number}.
                      </span>
                      <span className="text-[13.5px] font-medium leading-snug truncate">
                        {chapter.shortTitle}
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums mt-0.5 shrink-0 ${
                        isActive ? 'text-[#0F5C6E]/80 dark:text-[#9BE2F0]/80' : 'text-[#7C8596] dark:text-[#768499]'
                      }`}
                    >
                      {chapterDone}/{chapter.steps.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tools & Reference */}
          <div>
            <p className="px-3 mb-2 text-xs font-medium text-[#6B7485] dark:text-[#7E8CA0]">
              റഫറൻസ് & കുറിപ്പുകൾ
            </p>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => handleNav('comparison')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeView === 'comparison'
                    ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                    : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
                }`}
              >
                <Table2 className="w-4 h-4 shrink-0" />
                <span className="truncate">താരതമ്യ പട്ടിക</span>
              </button>

              <button
                type="button"
                onClick={() => handleNav('notes')}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeView === 'notes'
                    ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                    : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <NotebookPen className="w-4 h-4 shrink-0" />
                  <span className="truncate">എന്റെ പഠനക്കുറിപ്പുകൾ</span>
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#7C8596] dark:text-[#768499] shrink-0">
                  {notesCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNav('birthdays')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeView === 'birthdays'
                    ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                    : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
                }`}
              >
                <Cake className="w-4 h-4 shrink-0" />
                <span className="truncate">ബർത്ത്ഡേ കാർഡ്</span>
              </button>
            </div>
          </div>

          {/* CEO-only Admin Panel Link */}
          {session.accountRole === 'ceo' && (
            <div>
              <p className="px-3 mb-2 text-xs font-medium text-[#6B7485] dark:text-[#7E8CA0]">
                ഭരണവിഭാഗം
              </p>
              <button
                type="button"
                onClick={() => handleNav('ceo-panel')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-colors cursor-pointer ${
                  activeView === 'ceo-panel'
                    ? 'bg-[#E9F2F4] text-[#0F5C6E] dark:bg-[#16313A] dark:text-[#9BE2F0]'
                    : 'text-[#3E4654] hover:bg-[#F3F5F8] hover:text-[#181C24] dark:text-[#B8C2D1] dark:hover:bg-[#1C2430] dark:hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span className="leading-snug">സിഇഒ പാനൽ - സ്റ്റാഫ് മാനേജ്‌മെന്റ്</span>
              </button>
            </div>
          )}
        </nav>

        {/* Footer progress + user + theme + logout */}
        <div className="px-4 py-4 border-t border-[#ECEFF4] dark:border-[#222C38] space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-[#525B6B] dark:text-[#9AA6B8] mb-1.5">
              <span>പഠന പുരോഗതി</span>
              <span className="font-mono tabular-nums">
                {completedCount}/{totalSteps} · {progressPercent}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E8ECF2] dark:bg-[#242E3B] overflow-hidden">
              <div
                className="h-full bg-[#0F5C6E] dark:bg-[#3EA3B8] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#ECEFF4] dark:border-[#222C38] flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <p className="font-semibold text-[#181C24] dark:text-[#F0F4F8] truncate">
                {session.name}
              </p>
              <p className="text-[#6B7485] dark:text-[#8A97AA] truncate">{session.roleTitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-[#3E4654] dark:text-[#CBD3DF] bg-[#F4F6F9] dark:bg-[#1B232E] hover:bg-[#E9EDF2] dark:hover:bg-[#232D3B] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 shrink-0" /> : <Moon className="w-3.5 h-3.5 shrink-0" />}
              <span>{isDark ? 'പകൽ' : 'രാത്രി'}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-[#B42318] dark:text-[#F97066] bg-[#FEF3F2] dark:bg-[#2C1817] hover:bg-[#FDE4E2] dark:hover:bg-[#3A201E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>ലോഗ് ഔട്ട്</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
