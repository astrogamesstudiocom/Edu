import { ArrowRight } from 'lucide-react';

interface WorkflowDiagramProps {
  onJumpToStep: (stepId: string) => void;
  completedStepIds: string[];
}

const FLOW_NODES = [
  { stepId: 'ai-step-1', num: '01', title: 'Google AI Studio', subtitle: 'പ്രോംപ്റ്റ് & ജനറേറ്റ്' },
  { stepId: 'ai-step-2', num: '02', title: 'GitHub', subtitle: 'സൈൻ ഇൻ & Repo' },
  { stepId: 'ai-step-3', num: '03', title: 'Netlify Account', subtitle: 'അക്കൗണ്ട് ഉണ്ടാക്കുക' },
  { stepId: 'ai-step-4', num: '04', title: 'My Apps → GitHub', subtitle: 'Repo നിർമ്മിക്കുക' },
  { stepId: 'ai-step-5', num: '05', title: 'Start Building', subtitle: 'ഇംപോർട്ട് & ലൈവ്' },
];

export function WorkflowDiagram({ onJumpToStep, completedStepIds }: WorkflowDiagramProps) {
  return (
    <div className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="text-sm font-semibold text-[#181C24] dark:text-[#F0F4F8]">
          പ്രായോഗിക വർക്ക്‌ഫ്ലോ ചിത്രം (Interactive Flow)
        </h2>
        <span className="text-xs text-[#6B7485] dark:text-[#8896AA]">
          ഘട്ടത്തിലേക്ക് പോകാൻ ക്ലിക്ക് ചെയ്യുക
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1.5 overflow-x-auto pb-1">
        {FLOW_NODES.map((node, idx) => {
          const isDone = completedStepIds.includes(node.stepId);
          return (
            <div key={node.stepId} className="flex md:flex-1 items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => onJumpToStep(node.stepId)}
                className={`flex-1 min-w-0 text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                  isDone
                    ? 'bg-[#E9F2F4] border-[#0F5C6E]/35 text-[#0F5C6E] dark:bg-[#16313A] dark:border-[#3EA3B8]/40 dark:text-[#9BE2F0]'
                    : 'bg-[#F6F8FA] border-[#E2E6ED] text-[#181C24] hover:border-[#0F5C6E]/50 hover:bg-[#EFF5F6] dark:bg-[#1B232E] dark:border-[#2C3745] dark:text-[#E8ECF2] dark:hover:border-[#3EA3B8]/50'
                }`}
              >
                <div className="font-mono text-[11px] tabular-nums opacity-75 mb-0.5">
                  {node.num} {isDone ? '· പൂർത്തിയാക്കി' : ''}
                </div>
                <div className="text-xs font-semibold truncate">{node.title}</div>
                <div className="text-[11px] opacity-80 truncate">{node.subtitle}</div>
              </button>
              {idx < FLOW_NODES.length - 1 && (
                <ArrowRight
                  className="hidden md:block w-3.5 h-3.5 text-[#8792A3] dark:text-[#637286] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
