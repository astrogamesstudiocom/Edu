import { ArrowRight, Search, X } from 'lucide-react';
import { SearchResult } from '../types/notebook';

interface SearchResultsPanelProps {
  query: string;
  results: SearchResult[];
  onClear: () => void;
  onSelectResult: (result: SearchResult) => void;
}

const KIND_LABELS: Record<SearchResult['kind'], string> = {
  chapter: 'അധ്യായം',
  step: 'ഘട്ടം',
  note: 'എന്റെ കുറിപ്പ്',
  comparison: 'താരതമ്യ പട്ടിക',
};

export function SearchResultsPanel({
  query,
  results,
  onClear,
  onSelectResult,
}: SearchResultsPanelProps) {
  return (
    <section
      className="space-y-5"
      aria-label="തിരയൽ ഫലങ്ങൾ"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E6ED] dark:border-[#26303E]">
        <div>
          <p className="text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-1">
            തിരയൽ ഫലങ്ങൾ (Search Results)
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-[#181C24] dark:text-[#F4F7FA]">
            &ldquo;{query}&rdquo; — <span className="tabular-nums">{results.length}</span> ഫലങ്ങൾ
          </h1>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:bg-[#F1F4F7] dark:hover:bg-[#232D39] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>തിരയൽ അടയ്ക്കുക</span>
        </button>
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-10 text-center">
          <Search className="w-8 h-8 text-[#8A94A6] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#252B36] dark:text-[#DCE2EC]">
            &ldquo;{query}&rdquo; എന്നതിന് അനുയോജ്യമായ കുറിപ്പുകൾ ഒന്നും കണ്ടെത്താനായില്ല.
          </p>
          <p className="mt-1 text-xs text-[#6B7485] dark:text-[#8A97AA]">
            ഉദാഹരണത്തിന്: Netlify, Repository, WordPress, Child Theme, CORS, PDO, XAMPP എന്ന് തിരഞ്ഞുനോക്കൂ.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((result) => (
            <button
              key={result.id}
              type="button"
              onClick={() => onSelectResult(result)}
              className="w-full text-left p-5 rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] hover:border-[#0F5C6E]/45 dark:hover:border-[#3EA3B8]/45 transition-colors group cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#6B7485] dark:text-[#8A97AA] mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-medium text-[#0F5C6E] dark:text-[#7CD0E2] shrink-0">
                    {KIND_LABELS[result.kind]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{result.subtitle}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#7B8494] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2] shrink-0" />
              </div>
              <h2 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8] group-hover:text-[#0F5C6E] dark:group-hover:text-[#7CD0E2] transition-colors">
                {result.title}
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#525B6B] dark:text-[#A9B5C6] line-clamp-2">
                {result.preview}
              </p>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
