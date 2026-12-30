import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Circle,
  Info,
} from 'lucide-react';
import { useState } from 'react';
import { ChapterId, NotebookChapter } from '../types/notebook';
import { CopyButton } from './CopyButton';
import { WorkflowDiagram } from './WorkflowDiagram';

interface ChapterViewProps {
  chapter: NotebookChapter;
  prevChapter: NotebookChapter | null;
  nextChapter: NotebookChapter | null;
  completedStepIds: string[];
  onToggleStepDone: (stepId: string) => void;
  checkedChecklistKeys: string[];
  onToggleChecklist: (key: string) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onBackHome: () => void;
  onSaveToMyNotes: (title: string, chapterId: ChapterId, content: string) => void;
}

export function ChapterView({
  chapter,
  prevChapter,
  nextChapter,
  completedStepIds,
  onToggleStepDone,
  checkedChecklistKeys,
  onToggleChecklist,
  onSelectChapter,
  onBackHome,
  onSaveToMyNotes,
}: ChapterViewProps) {
  const [savedQuickNote, setSavedQuickNote] = useState(false);

  const chapterDoneCount = chapter.steps.filter((s) => completedStepIds.includes(s.id)).length;
  const fullChapterCopyText = [
    `${chapter.number}. ${chapter.title} (${chapter.englishTitle})`,
    chapter.description,
    '',
    ...chapter.steps.map((s) => `${s.stepNumber}. ${s.title} (${s.englishSubtitle})\n${s.summary}\n${s.details.map((d) => `- ${d}`).join('\n')}`),
  ].join('\n\n');

  const handleJumpToStep = (stepId: string) => {
    const el = document.getElementById(stepId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveQuickNote = () => {
    if (!chapter.quickNoteBlock) return;
    onSaveToMyNotes(chapter.quickNoteBlock.title, chapter.id, chapter.quickNoteBlock.fullText);
    setSavedQuickNote(true);
    window.setTimeout(() => setSavedQuickNote(false), 2200);
  };

  return (
    <article className="space-y-8">
      {/* Top breadcrumb & actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6B] hover:text-[#181C24] dark:text-[#9AA6B8] dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ഹോം പേജിലേക്ക്</span>
        </button>

        <CopyButton text={fullChapterCopyText} label="അധ്യായം മുഴുവൻ പകർത്തുക" />
      </div>

      {/* Chapter header */}
      <header className="pb-6 border-b border-[#E2E6ED] dark:border-[#26303E]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525B6B] dark:text-[#9AA6B8] mb-3">
          <span className="font-mono tabular-nums font-medium text-[#0F5C6E] dark:text-[#7CD0E2]">
            അധ്യായം {chapter.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{chapter.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{chapter.readingMinutes} മിനിറ്റ് വായന</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {chapterDoneCount}/{chapter.steps.length} പൂർത്തിയാക്കി
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA] leading-snug text-balance">
          {chapter.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#6B7485] dark:text-[#8A97AA]">
          {chapter.englishTitle}
        </p>

        <p className="mt-4 text-[15.5px] leading-[1.75] text-[#2F3745] dark:text-[#D1D8E3] max-w-[70ch]">
          {chapter.description}
        </p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-3 pt-5 border-t border-[#ECEFF4] dark:border-[#222C38]">
          {chapter.overviewPoints.map((point, index) => (
            <li
              key={index}
              className="text-[13.5px] leading-relaxed text-[#3E4654] dark:text-[#C0CAD9]"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#0F5C6E] dark:text-[#7CD0E2] mr-1.5">
                0{index + 1}.
              </span>
              {point}
            </li>
          ))}
        </ul>
      </header>

      {/* Interactive flow diagram for Chapter 1 */}
      {chapter.id === 'ai-studio-netlify' && (
        <WorkflowDiagram onJumpToStep={handleJumpToStep} completedStepIds={completedStepIds} />
      )}

      {/* User's exact Malayalam Quick Note block */}
      {chapter.quickNoteBlock && (
        <section
          className="rounded-xl bg-[#EEF5F6] dark:bg-[#13262D] border border-[#C6DCE0] dark:border-[#244A56] p-5 sm:p-6"
          aria-labelledby="quick-ml-note-heading"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h2
                id="quick-ml-note-heading"
                className="text-base font-semibold text-[#11424E] dark:text-[#A9E3EE]"
              >
                {chapter.quickNoteBlock.title}
              </h2>
              <p className="text-xs text-[#3C646E] dark:text-[#86BAC6] mt-0.5">
                {chapter.quickNoteBlock.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={chapter.quickNoteBlock.fullText} label="കുറിപ്പ് പകർത്തുക" />
              <button
                type="button"
                onClick={handleSaveQuickNote}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#0F5C6E]/30 bg-white dark:bg-[#18343E] text-[#0F5C6E] dark:text-[#9BE2F0] hover:bg-[#E4F0F2] dark:hover:bg-[#1E404C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {savedQuickNote ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <BookmarkPlus className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{savedQuickNote ? 'കുറിപ്പുകളിൽ ചേർത്തു' : 'എന്റെ കുറിപ്പുകളിലേക്ക് ചേർക്കുക'}</span>
              </button>
            </div>
          </div>

          <ul className="space-y-2.5">
            {chapter.quickNoteBlock.lines.map((line, idx) => {
              const colonIndex = line.indexOf(':');
              const hasLabel = colonIndex > 0 && colonIndex < 30;
              return (
                <li
                  key={idx}
                  className="text-[14.5px] leading-[1.7] text-[#183138] dark:text-[#DFEFF2]"
                >
                  {hasLabel ? (
                    <>
                      <strong className="font-semibold text-[#0F4957] dark:text-[#9CE1EE]">
                        {line.slice(0, colonIndex + 1)}
                      </strong>
                      <span>{line.slice(colonIndex + 1)}</span>
                    </>
                  ) : (
                    line
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Numbered steps */}
      <section className="space-y-5" aria-label="പഠന ഘട്ടങ്ങൾ">
        {chapter.steps.map((step) => {
          const isDone = completedStepIds.includes(step.id);
          return (
            <div
              key={step.id}
              id={step.id}
              className={`scroll-mt-24 rounded-xl bg-white dark:bg-[#161D26] border transition-colors ${
                isDone
                  ? 'border-[#B9D5DA] dark:border-[#2B4E59]'
                  : 'border-[#E2E6ED] dark:border-[#26303E]'
              }`}
            >
              {/* Step header */}
              <div className="flex flex-wrap items-start justify-between gap-3 px-5 sm:px-6 pt-5 pb-4 border-b border-[#F0F2F6] dark:border-[#212A36]">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6B7485] dark:text-[#8A97AA] mb-1">
                    <span className="font-mono tabular-nums font-semibold text-[#0F5C6E] dark:text-[#7CD0E2]">
                      ഘട്ടം {String(step.stepNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{step.englishSubtitle}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-[#181C24] dark:text-[#F0F4F8] leading-snug">
                    {step.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleStepDone(step.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isDone
                        ? 'bg-[#E9F2F4] text-[#0F5C6E] border-[#0F5C6E]/30 dark:bg-[#16313A] dark:text-[#9BE2F0] dark:border-[#3EA3B8]/40'
                        : 'bg-white text-[#525B6B] border-[#DCE1E8] hover:bg-[#F4F6F9] dark:bg-[#1B232E] dark:text-[#B8C2D1] dark:border-[#2C3745] dark:hover:bg-[#232D3B]'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{isDone ? 'പൂർത്തിയാക്കി' : 'പഠിച്ചതായി അടയാളപ്പെടുത്തുക'}</span>
                  </button>

                  <CopyButton text={step.copyText} />
                </div>
              </div>

              {/* Step body */}
              <div className="px-5 sm:px-6 py-5 space-y-4">
                <p className="text-[15px] leading-[1.75] text-[#252B36] dark:text-[#DCE2EC] max-w-[72ch]">
                  {step.summary}
                </p>

                <ul className="space-y-2.5 pl-4 list-disc marker:text-[#0F5C6E]/60 dark:marker:text-[#7CD0E2]/60">
                  {step.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="text-[14.5px] leading-[1.7] text-[#3E4654] dark:text-[#C5CFDD] pl-1 max-w-[70ch]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>

                {step.callout && (
                  <div
                    className={`rounded-lg p-4 border flex items-start gap-3 ${
                      step.callout.type === 'warning'
                        ? 'bg-[#FDF7EE] border-[#EED9B8] text-[#664112] dark:bg-[#271F14] dark:border-[#534022] dark:text-[#F0CFA0]'
                        : 'bg-[#F4F8F9] border-[#D5E4E7] text-[#1F4A54] dark:bg-[#142329] dark:border-[#26414B] dark:text-[#A9DCE7]'
                    }`}
                  >
                    {step.callout.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div className="text-[13.5px] leading-relaxed">
                      <p className="font-semibold mb-0.5">{step.callout.title}</p>
                      <p>{step.callout.body}</p>
                    </div>
                  </div>
                )}

                {step.snippet && (
                  <div className="rounded-lg border border-[#DCE1E8] dark:border-[#2A3544] overflow-hidden bg-[#141A22] text-[#E6ECF5]">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#1B232E] border-b border-[#2A3544]">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#D5DCE6] truncate">
                          {step.snippet.title}
                        </p>
                      </div>
                      <CopyButton
                        text={step.snippet.code}
                        label="കോഡ് പകർത്തുക"
                        className="!bg-[#242F3D] !text-[#E6ECF5] !border-[#354457] hover:!bg-[#2E3C4E]"
                      />
                    </div>
                    <pre className="p-4 text-[13px] font-mono leading-relaxed overflow-x-auto thin-scrollbar">
                      <code>{step.snippet.code}</code>
                    </pre>
                    {step.snippet.note && (
                      <div className="px-4 py-2.5 bg-[#18202A] border-t border-[#26303E] text-xs text-[#9EACC0]">
                        {step.snippet.note}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Verification Reminder box (Chapter 1) */}
      {chapter.verificationBox && (
        <section
          className="rounded-xl bg-[#FDF8F0] dark:bg-[#231D14] border border-[#EAD5B3] dark:border-[#4A3A21] p-5 sm:p-6"
          aria-labelledby="verification-reminder-heading"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#9C6114] dark:text-[#E5B66E] shrink-0 mt-0.5" />
            <div className="space-y-3">
              <div>
                <h2
                  id="verification-reminder-heading"
                  className="text-base font-semibold text-[#5C3A0E] dark:text-[#F4D6A5]"
                >
                  {chapter.verificationBox.title}
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#5F4118] dark:text-[#E3C89D]">
                  {chapter.verificationBox.body}
                </p>
              </div>
              <ul className="space-y-1.5 pl-4 list-disc text-[14px] leading-relaxed text-[#5F4118] dark:text-[#E3C89D]">
                {chapter.verificationBox.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Chapter study checklist */}
      <section className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6">
        <h2 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8] mb-1">
          പഠന ചെക്ക്‌ലിസ്റ്റ് (Self-Check List)
        </h2>
        <p className="text-xs text-[#6B7485] dark:text-[#8A97AA] mb-4">
          ഈ അധ്യായത്തിലെ പ്രധാന കാര്യങ്ങൾ പൂർത്തിയാക്കുമ്പോൾ അടയാളപ്പെടുത്തുക.
        </p>

        <ul className="divide-y divide-[#ECEFF4] dark:divide-[#242E3B]">
          {chapter.checklist.map((item, idx) => {
            const key = `${chapter.id}-chk-${idx}`;
            const checked = checkedChecklistKeys.includes(key);
            return (
              <li key={key}>
                <label className="flex items-start gap-3 py-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklist(key)}
                    className="mt-1 h-4 w-4 rounded border-[#B8C1CE] text-[#0F5C6E] focus:ring-[#0F5C6E] accent-[#0F5C6E] cursor-pointer"
                  />
                  <span
                    className={`text-[14px] leading-relaxed transition-colors ${
                      checked
                        ? 'line-through text-[#7B8494] dark:text-[#748297]'
                        : 'text-[#252B36] dark:text-[#DCE2EC] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2]'
                    }`}
                  >
                    {item}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Previous / Next chapter navigation */}
      <footer className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E6ED] dark:border-[#26303E]">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onSelectChapter(prevChapter.id)}
            className="text-left p-4 rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] hover:border-[#0F5C6E]/45 dark:hover:border-[#3EA3B8]/45 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7485] dark:text-[#8A97AA]">
              <ArrowLeft className="w-3.5 h-3.5" />
              മുമ്പത്തെ അധ്യായം
            </span>
            <span className="block mt-1 text-sm font-semibold text-[#181C24] dark:text-[#F0F4F8] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2]">
              {prevChapter.number}. {prevChapter.shortTitle}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextChapter ? (
          <button
            type="button"
            onClick={() => onSelectChapter(nextChapter.id)}
            className="text-left sm:text-right p-4 rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] hover:border-[#0F5C6E]/45 dark:hover:border-[#3EA3B8]/45 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7485] dark:text-[#8A97AA]">
              അടുത്ത അധ്യായം
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span className="block mt-1 text-sm font-semibold text-[#181C24] dark:text-[#F0F4F8] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2]">
              {nextChapter.number}. {nextChapter.shortTitle}
            </span>
          </button>
        ) : (
          <div />
        )}
      </footer>
    </article>
  );
}
