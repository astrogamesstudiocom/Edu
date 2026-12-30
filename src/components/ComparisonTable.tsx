import { ArrowUpRight } from 'lucide-react';
import { ChapterId, ComparisonRow } from '../types/notebook';
import { CopyButton } from './CopyButton';

interface ComparisonTableProps {
  rows: ComparisonRow[];
  onOpenChapter: (chapterId: ChapterId) => void;
  compact?: boolean;
}

export function ComparisonTable({ rows, onOpenChapter, compact = false }: ComparisonTableProps) {
  const markdownTable = [
    '| പ്ലാറ്റ്‌ഫോം (Stack) | സെറ്റപ്പ് വേഗത (Setup Speed) | ഹോസ്റ്റിംഗ് രീതി (Hosting Type) | ഏറ്റവും അനുയോജ്യം (Best For) | പ്രധാന ശ്രദ്ധാകേന്ദ്രം (Main Watch-out) |',
    '| --- | --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.stack} | ${r.setupSpeed} | ${r.hostingType} | ${r.bestFor} | ${r.mainWatchOut} |`
    ),
  ].join('\n');

  return (
    <section
      className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] overflow-hidden"
      aria-labelledby="comparison-table-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 px-5 sm:px-6 py-5 border-b border-[#ECEFF4] dark:border-[#242E3B]">
        <div>
          <h2
            id="comparison-table-heading"
            className={`${compact ? 'text-xl' : 'text-2xl'} font-semibold tracking-tight text-[#181C24] dark:text-[#F0F4F8]`}
          >
            വേഗത്തിലുള്ള താരതമ്യ പട്ടിക (Quick Comparison Table)
          </h2>
          <p className="mt-1 text-sm text-[#525B6B] dark:text-[#9AA6B8]">
            ഓരോ പ്രോജക്റ്റിനും അനുയോജ്യമായ സാങ്കേതികവിദ്യ വേഗത്തിൽ തിരഞ്ഞെടുക്കാൻ സഹായിക്കുന്ന താരതമ്യം.
          </p>
        </div>

        <CopyButton text={markdownTable} label="പട്ടിക പകർത്തുക" />
      </div>

      <div className="overflow-x-auto thin-scrollbar">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="bg-[#F6F8FA] dark:bg-[#1B232E] border-b border-[#E2E6ED] dark:border-[#26303E]">
              <th className="py-3.5 px-5 text-xs font-semibold text-[#3E4654] dark:text-[#CBD3DF] w-[21%]">
                പ്ലാറ്റ്‌ഫോം (Stack)
              </th>
              <th className="py-3.5 px-4 text-xs font-semibold text-[#3E4654] dark:text-[#CBD3DF] w-[15%]">
                സെറ്റപ്പ് വേഗത
                <span className="block font-normal text-[#6B7485] dark:text-[#8492A6]">Setup speed</span>
              </th>
              <th className="py-3.5 px-4 text-xs font-semibold text-[#3E4654] dark:text-[#CBD3DF] w-[19%]">
                ഹോസ്റ്റിംഗ് രീതി
                <span className="block font-normal text-[#6B7485] dark:text-[#8492A6]">Hosting type</span>
              </th>
              <th className="py-3.5 px-4 text-xs font-semibold text-[#3E4654] dark:text-[#CBD3DF] w-[21%]">
                ഏറ്റവും അനുയോജ്യം
                <span className="block font-normal text-[#6B7485] dark:text-[#8492A6]">Best for</span>
              </th>
              <th className="py-3.5 px-5 text-xs font-semibold text-[#3E4654] dark:text-[#CBD3DF] w-[24%]">
                പ്രധാന ശ്രദ്ധാകേന്ദ്രം
                <span className="block font-normal text-[#6B7485] dark:text-[#8492A6]">Main watch-out</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFF4] dark:divide-[#242E3B]">
            {rows.map((row) => (
              <tr
                key={row.chapterId}
                className="hover:bg-[#F9FAFC] dark:hover:bg-[#1B232D] transition-colors align-top"
              >
                <td className="py-4 px-5">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(row.chapterId)}
                    className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]/40 rounded"
                  >
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F5C6E] dark:text-[#7CD0E2] group-hover:underline">
                      <span>{row.stack}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </span>
                    <span className="block mt-0.5 text-xs text-[#6B7485] dark:text-[#8A97AA]">
                      {row.malayalamSubtitle}
                    </span>
                  </button>
                </td>
                <td className="py-4 px-4 text-[13.5px] leading-relaxed text-[#252B36] dark:text-[#DCE2EC] tabular-nums">
                  {row.setupSpeed}
                </td>
                <td className="py-4 px-4 text-[13.5px] leading-relaxed text-[#252B36] dark:text-[#DCE2EC]">
                  {row.hostingType}
                </td>
                <td className="py-4 px-4 text-[13.5px] leading-relaxed text-[#252B36] dark:text-[#DCE2EC]">
                  {row.bestFor}
                </td>
                <td className="py-4 px-5 text-[13.5px] leading-relaxed text-[#3E4654] dark:text-[#C0CAD9]">
                  {row.mainWatchOut}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
