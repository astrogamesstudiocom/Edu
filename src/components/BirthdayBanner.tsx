import { Cake, X } from 'lucide-react';
import { BirthdayPerson } from '../types/notebook';

interface BirthdayBannerProps {
  people: BirthdayPerson[];
  onDismiss: () => void;
  onOpenCard: (staffId: string) => void;
}

export function BirthdayBanner({ people, onDismiss, onOpenCard }: BirthdayBannerProps) {
  if (people.length === 0) return null;

  const selfBirthday = people.find((p) => p.isSelf);
  const allNames = people.map((p) => p.name).join(', ');
  const primaryPerson = selfBirthday ?? people[0];

  return (
    <section
      className="mb-6 rounded-xl bg-[#FFF8EB] dark:bg-[#2A2213] border border-[#EED7A5] dark:border-[#594620] px-5 py-4 flex items-start justify-between gap-4"
      role="status"
      aria-label="ജന്മദിനാശംസകൾ"
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#F5E1B8] dark:bg-[#3F3116] text-[#8F5A0E] dark:text-[#F4CB7F] shrink-0 mt-0.5">
          <Cake className="w-5 h-5" />
        </span>

        <div className="min-w-0">
          {selfBirthday && people.length === 1 ? (
            <>
              <h2 className="text-base sm:text-lg font-bold text-[#5C3A0A] dark:text-[#FBE2AF] leading-snug">
                ഹാപ്പി ബർത്ത്ഡേ, {selfBirthday.name}!
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#6E4914] dark:text-[#E9CFA0]">
                ഇന്ന് നിങ്ങളുടെ ജന്മദിനമാണ്. സന്തോഷവും ആരോഗ്യവും വിജയവും നിറഞ്ഞ ഒരു വർഷം EGI
                ടീം ആശംസിക്കുന്നു!
              </p>
            </>
          ) : selfBirthday ? (
            <>
              <h2 className="text-base sm:text-lg font-bold text-[#5C3A0A] dark:text-[#FBE2AF] leading-snug">
                ഹാപ്പി ബർത്ത്ഡേ, {allNames}!
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#6E4914] dark:text-[#E9CFA0]">
                ഇന്ന് നിങ്ങളുടെയും സഹപ്രവർത്തകരുടെയും ജന്മദിനമാണ് — EGI ടീമിന്റെ ഹൃദയം നിറഞ്ഞ
                ജന്മദിനാശംസകൾ!
              </p>
            </>
          ) : (
            <>
              <h2 className="text-base sm:text-lg font-bold text-[#5C3A0A] dark:text-[#FBE2AF] leading-snug">
                ഹാപ്പി ബർത്ത്ഡേ, {allNames}!
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#6E4914] dark:text-[#E9CFA0]">
                {people.length === 1
                  ? `ഇന്ന് നമ്മുടെ സഹപ്രവർത്തകൻ/സഹപ്രവർത്തക ${people[0].name} (${people[0].roleTitle}) ജന്മദിനം ആഘോഷിക്കുന്നു. ആശംസകൾ!`
                  : 'ഇന്ന് നമ്മുടെ സഹപ്രവർത്തകരുടെ ജന്മദിനമാണ്. EGI ടീമിന്റെ ഹൃദയം നിറഞ്ഞ ആശംസകൾ!'}
              </p>
            </>
          )}

          <button
            type="button"
            onClick={() => onOpenCard(primaryPerson.id)}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#8F5A0E] text-white hover:bg-[#73480A] dark:bg-[#C68E2F] dark:text-[#1D1508] dark:hover:bg-[#DBA13D] transition-colors cursor-pointer"
          >
            <Cake className="w-3.5 h-3.5 shrink-0" />
            <span>ബർത്ത്ഡേ കാർഡ് കാണുക</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="p-1.5 rounded-lg text-[#8F5A0E] hover:bg-[#F5E1B8]/70 dark:text-[#E9CFA0] dark:hover:bg-[#3F3116] transition-colors shrink-0 cursor-pointer"
        aria-label="ആശംസ അടയ്ക്കുക"
      >
        <X className="w-4 h-4" />
      </button>
    </section>
  );
}
