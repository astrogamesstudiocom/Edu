import { ArrowRight, BookOpen, NotebookPen } from 'lucide-react';
import { useState } from 'react';
import { COVER_IMAGE_PATH } from '../data/notebookData';
import { ChapterId, ComparisonRow, NotebookChapter } from '../types/notebook';
import { ComparisonTable } from './ComparisonTable';

interface HomeViewProps {
  chapters: NotebookChapter[];
  comparisonRows: ComparisonRow[];
  completedStepIds: string[];
  notesCount: number;
  onSelectChapter: (chapterId: ChapterId) => void;
  onOpenNotes: () => void;
}

export function HomeView({
  chapters,
  comparisonRows,
  completedStepIds,
  notesCount,
  onSelectChapter,
  onOpenNotes,
}: HomeViewProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Notebook Cover Hero */}
      <section className="rounded-xl overflow-hidden bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E]">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-2.5">
              EGI (എജിഐ) · ഡിജിറ്റൽ പഠന നോട്ട്ബുക്ക്
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA] leading-[1.2] text-balance">
              വെബ് നിർമ്മാണ പഠനക്കുറിപ്പുകൾ
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#3E4654] dark:text-[#C5CFDD] max-w-[56ch]">
              Google AI Studio → GitHub → Netlify പ്രായോഗിക വർക്ക്‌ഫ്ലോ മുതൽ WordPress,
              SB (Spring Boot), PHP വരെയുള്ള 4 പൂർണ്ണ അധ്യായങ്ങൾ ലളിതമായ മലയാളത്തിൽ,
              കോപ്പി ചെയ്യാവുന്ന കുറിപ്പുകളോടെയും കോഡുകളോടെയും.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectChapter('ai-studio-netlify')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>അധ്യായം 01 തുടങ്ങുക</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenNotes}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#252B36] dark:text-[#DCE2EC] bg-[#F4F6F9] dark:bg-[#1D2632] border border-[#DCE1E8] dark:border-[#2C3745] hover:bg-[#E9EDF2] dark:hover:bg-[#253040] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <NotebookPen className="w-4 h-4 shrink-0" />
                <span>എന്റെ പഠനക്കുറിപ്പുകൾ ({notesCount})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E8EEF1] dark:bg-[#1B242E]">
            {!imageError ? (
              <img
                src={COVER_IMAGE_PATH}
                alt="EGI മലയാളം പഠന നോട്ട്ബുക്കും ലാപ്‌ടോപ്പും"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center notebook-paper-dots">
                <BookOpen className="w-10 h-10 text-[#0F5C6E]/70 dark:text-[#7CD0E2]/70 mb-3" />
                <p className="text-sm font-medium text-[#252B36] dark:text-[#DCE2EC]">
                  EGI (എജിഐ) നോട്ട്ബുക്ക്
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4 Chapter Cards */}
      <section aria-labelledby="chapters-grid-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2
            id="chapters-grid-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#181C24] dark:text-[#F0F4F8]"
          >
            നോട്ട്ബുക്ക് അധ്യായങ്ങൾ (4 Chapters)
          </h2>
          <span className="text-xs text-[#6B7485] dark:text-[#8A97AA]">
            പഠിക്കാൻ ഏതെങ്കിലും കാർഡിൽ ക്ലിക്ക് ചെയ്യുക
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {chapters.map((chapter) => {
            const doneCount = chapter.steps.filter((s) => completedStepIds.includes(s.id)).length;
            const percent = Math.round((doneCount / chapter.steps.length) * 100);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="group text-left flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] hover:border-[#0F5C6E]/45 dark:hover:border-[#3EA3B8]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B7485] dark:text-[#8A97AA] mb-3">
                    <span className="font-mono tabular-nums font-semibold text-[#0F5C6E] dark:text-[#7CD0E2]">
                      അധ്യായം {chapter.number}
                    </span>
                    <span className="tabular-nums">
                      {chapter.steps.length} ഘട്ടങ്ങൾ · {chapter.readingMinutes} മിനിറ്റ്
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#181C24] dark:text-[#F0F4F8] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2] transition-colors leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="text-xs text-[#6B7485] dark:text-[#8A97AA] mt-0.5">
                    {chapter.categoryLabel}
                  </p>

                  <p className="mt-3 text-[14px] leading-[1.7] text-[#3E4654] dark:text-[#C0CAD9]">
                    {chapter.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#ECEFF4] dark:border-[#222C38]">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-mono tabular-nums text-[#6B7485] dark:text-[#8A97AA]">
                      {doneCount}/{chapter.steps.length} പൂർത്തിയാക്കി ({percent}%)
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#0F5C6E] dark:text-[#7CD0E2]">
                      <span>വായിക്കുക</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-[#ECEFF4] dark:bg-[#242E3B] overflow-hidden">
                    <div
                      className="h-full bg-[#0F5C6E] dark:bg-[#3EA3B8] transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Comparison Table */}
      <ComparisonTable rows={comparisonRows} onOpenChapter={onSelectChapter} compact />

      {/* Personal Learning Notes Teaser */}
      <section className="rounded-xl bg-[#EEF5F6] dark:bg-[#13262D] border border-[#C6DCE0] dark:border-[#244A56] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-[60ch]">
          <h2 className="text-lg font-semibold text-[#11424E] dark:text-[#A9E3EE]">
            എന്റെ പഠനക്കുറിപ്പുകൾ (My Learning Notes)
          </h2>
          <p className="mt-1 text-[14px] leading-relaxed text-[#355A63] dark:text-[#9AC9D4]">
            പഠിക്കുമ്പോൾ ലഭിക്കുന്ന പ്രധാന ആശയങ്ങളും കമാൻഡുകളും ഇവിടെ എഴുതി സൂക്ഷിക്കാം.
            എല്ലാ കുറിപ്പുകളും നിങ്ങളുടെ ബ്രൗസറിൽ (LocalStorage) സുരക്ഷിതമായി സേവ് ചെയ്യപ്പെടും.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNotes}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <NotebookPen className="w-4 h-4 shrink-0" />
          <span>കുറിപ്പുകൾ തുറക്കുക</span>
        </button>
      </section>
    </div>
  );
}
