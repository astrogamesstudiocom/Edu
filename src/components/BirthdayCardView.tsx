import { useEffect, useMemo, useState } from 'react';
import { Cake, CalendarDays, Download, Sparkles } from 'lucide-react';
import { getStaffBirthdayDirectory } from '../services/authService';
import { AuthSession, BirthdayDirectoryEntry } from '../types/notebook';
import { CopyButton } from './CopyButton';

interface BirthdayCardViewProps {
  session: AuthSession;
  initialStaffId?: string | null;
}

type CardThemeId = 'teal' | 'ivory' | 'midnight';

interface CardTheme {
  id: CardThemeId;
  label: string;
  bg: string;
  bgSecondary: string;
  border: string;
  titleColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  badgeBg: string;
  cardClass: string;
  titleClass: string;
  bodyClass: string;
  mutedClass: string;
  accentClass: string;
  dividerClass: string;
}

const CARD_THEMES: CardTheme[] = [
  {
    id: 'teal',
    label: 'ക്ലാസിക് ടീൽ',
    bg: '#0F5C6E',
    bgSecondary: '#0A4351',
    border: 'rgba(232, 206, 148, 0.45)',
    titleColor: '#F5E4B8',
    textColor: '#F4F8F9',
    mutedColor: '#C2DCE2',
    accentColor: '#E7C87E',
    badgeBg: 'rgba(245, 228, 184, 0.14)',
    cardClass: 'bg-gradient-to-br from-[#0F5C6E] to-[#0A4351] border-[#E7C87E]/40 text-[#F4F8F9]',
    titleClass: 'text-[#F5E4B8]',
    bodyClass: 'text-[#ECF5F7]',
    mutedClass: 'text-[#BFE0E6]',
    accentClass: 'text-[#E7C87E]',
    dividerClass: 'border-[#E7C87E]/30',
  },
  {
    id: 'ivory',
    label: 'സ്വർണ്ണ ഐവറി',
    bg: '#FDF9F1',
    bgSecondary: '#F6EEDF',
    border: '#DFC79A',
    titleColor: '#7D5112',
    textColor: '#23201B',
    mutedColor: '#695C47',
    accentColor: '#B5812B',
    badgeBg: 'rgba(181, 129, 43, 0.1)',
    cardClass: 'bg-gradient-to-br from-[#FDF9F1] to-[#F6EEDF] border-[#DFC79A] text-[#23201B]',
    titleClass: 'text-[#7D5112]',
    bodyClass: 'text-[#3A3226]',
    mutedClass: 'text-[#6E604A]',
    accentClass: 'text-[#9F6D1E]',
    dividerClass: 'border-[#DFC79A]',
  },
  {
    id: 'midnight',
    label: 'രാത്രി നീല',
    bg: '#162030',
    bgSecondary: '#0E1521',
    border: 'rgba(229, 198, 132, 0.38)',
    titleColor: '#F3D999',
    textColor: '#EEF2F7',
    mutedColor: '#AEBDD1',
    accentColor: '#E5C684',
    badgeBg: 'rgba(229, 198, 132, 0.12)',
    cardClass: 'bg-gradient-to-br from-[#162030] to-[#0E1521] border-[#E5C684]/35 text-[#EEF2F7]',
    titleClass: 'text-[#F3D999]',
    bodyClass: 'text-[#DFE7F2]',
    mutedClass: 'text-[#AEBDD1]',
    accentClass: 'text-[#E5C684]',
    dividerClass: 'border-[#E5C684]/25',
  },
];

const WISH_PRESETS = [
  'സന്തോഷവും ആരോഗ്യവും വിജയവും നിറഞ്ഞ ഒരു മനോഹരമായ വർഷം ഹൃദയം നിറഞ്ഞ് ആശംസിക്കുന്നു!',
  'നിങ്ങളുടെ കഠിനാധ്വാനവും പുഞ്ചിരിയും നമ്മുടെ ടീമിന് എപ്പോഴും പ്രചോദനമാണ്. നല്ലൊരു ജന്മദിനം ആശംസിക്കുന്നു!',
  'എല്ലാ സ്വപ്നങ്ങളും സാക്ഷാത്കരിക്കപ്പെടുന്ന സമാധാനപരമായ ഒരു പുതുവർഷം ആശംസിക്കുന്നു!',
];

const MALAYALAM_MONTHS = [
  'ജനുവരി',
  'ഫെബ്രുവരി',
  'മാർച്ച്',
  'ഏപ്രിൽ',
  'മേയ്',
  'ജൂൺ',
  'ജൂലൈ',
  'ഓഗസ്റ്റ്',
  'സെപ്റ്റംബർ',
  'ഒക്ടോബർ',
  'നവംബർ',
  'ഡിസംബർ',
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function BirthdayCardView({ session, initialStaffId }: BirthdayCardViewProps) {
  const [directory, setDirectory] = useState<BirthdayDirectoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedId, setSelectedId] = useState<string>('custom');
  const [recipientName, setRecipientName] = useState('');
  const [recipientRole, setRecipientRole] = useState('EGI സ്റ്റാഫ് അംഗം');
  const [message, setMessage] = useState(WISH_PRESETS[0]);
  const [senderLine, setSenderLine] = useState('EGI (എജിഐ) കുടുംബം & സിഇഒ');
  const [themeId, setThemeId] = useState<CardThemeId>('teal');
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    void getStaffBirthdayDirectory(session).then((list) => {
      if (!active) return;
      setDirectory(list);
      setIsLoading(false);

      const preferred =
        (initialStaffId ? list.find((e) => e.id === initialStaffId) : undefined) ??
        list.find((e) => e.isToday) ??
        list[0];

      if (preferred) {
        setSelectedId(preferred.id);
        setRecipientName(preferred.name);
        setRecipientRole(preferred.roleTitle);
      } else {
        setSelectedId('custom');
        setRecipientName(session.name);
        setRecipientRole(session.roleTitle);
      }
    });
    return () => {
      active = false;
    };
  }, [session, initialStaffId]);

  const activeTheme = useMemo(
    () => CARD_THEMES.find((t) => t.id === themeId) ?? CARD_THEMES[0],
    [themeId]
  );

  const displayRecipient = recipientName.trim() || 'പ്രിയ സുഹൃത്ത്';
  const displayRole = recipientRole.trim() || 'EGI സ്റ്റാഫ് അംഗം';
  const displayMessage = message.trim() || WISH_PRESETS[0];
  const displaySender = senderLine.trim() || 'EGI (എജിഐ) കുടുംബം & സിഇഒ';

  const copyWishText = [
    `ഹാപ്പി ബർത്ത്ഡേ, ${displayRecipient}!`,
    '',
    displayMessage,
    '',
    `സ്നേഹത്തോടെ, ${displaySender}`,
  ].join('\n');

  const handleSelectEntry = (entry: BirthdayDirectoryEntry) => {
    setSelectedId(entry.id);
    setRecipientName(entry.name);
    setRecipientRole(entry.roleTitle);
  };

  const handleDownloadPng = async () => {
    setIsDownloading(true);
    try {
      if ('fonts' in document && document.fonts.ready) {
        await document.fonts.ready;
      }

      const width = 1200;
      const height = 760;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Gradient card background
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, activeTheme.bg);
      gradient.addColorStop(1, activeTheme.bgSecondary);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle inner frame
      ctx.strokeStyle = activeTheme.border;
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, width - 84, height - 84);

      // Subtle inner corner dots
      ctx.fillStyle = activeTheme.accentColor;
      const corners: Array<[number, number]> = [
        [62, 62],
        [width - 62, 62],
        [62, height - 62],
        [width - 62, height - 62],
      ];
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = 'center';

      // Brand header
      ctx.fillStyle = activeTheme.mutedColor;
      ctx.font = '600 22px "Manrope", "Noto Sans Malayalam", sans-serif';
      ctx.fillText('EGI (എജിഐ) · ഔദ്യോഗിക ജന്മദിന ആശംസ', width / 2, 130);

      // Decorative hairline
      ctx.strokeStyle = activeTheme.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 90, 162);
      ctx.lineTo(width / 2 + 90, 162);
      ctx.stroke();

      // Main headline
      ctx.fillStyle = activeTheme.titleColor;
      ctx.font = '700 58px "Noto Sans Malayalam", "Manrope", sans-serif';
      ctx.fillText('ഹാപ്പി ബർത്ത്ഡേ', width / 2, 265);

      // Recipient name
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = '700 46px "Noto Sans Malayalam", "Manrope", sans-serif';
      ctx.fillText(displayRecipient, width / 2, 345);

      // Role
      ctx.fillStyle = activeTheme.accentColor;
      ctx.font = '500 24px "Noto Sans Malayalam", "Manrope", sans-serif';
      ctx.fillText(displayRole, width / 2, 392);

      // Wrapped greeting message
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = '400 27px "Noto Sans Malayalam", "Manrope", sans-serif';
      const msgLines = wrapCanvasText(ctx, displayMessage, 820).slice(0, 4);
      let lineY = 472;
      for (const line of msgLines) {
        ctx.fillText(line, width / 2, lineY);
        lineY += 46;
      }

      // Bottom hairline
      ctx.strokeStyle = activeTheme.border;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 140, 620);
      ctx.lineTo(width / 2 + 140, 620);
      ctx.stroke();

      // Signature
      ctx.fillStyle = activeTheme.mutedColor;
      ctx.font = '500 22px "Noto Sans Malayalam", "Manrope", sans-serif';
      ctx.fillText(`സ്നേഹത്തോടെ, ${displaySender}`, width / 2, 668);

      const safeFile = displayRecipient
        .toLowerCase()
        .replace(/[^a-z0-9\u0D00-\u0D7F]+/g, '-')
        .replace(/^-|-$/g, '');
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `egi-birthday-${safeFile || 'card'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsDownloading(false);
    }
  };

  const formatMonthDay = (m: number, d: number) =>
    `${d} ${MALAYALAM_MONTHS[Math.max(0, Math.min(11, m - 1))]}`;

  const todayList = directory.filter((e) => e.isToday);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="pb-6 border-b border-[#E2E6ED] dark:border-[#26303E]">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-2">
          <Cake className="w-3.5 h-3.5" />
          <span>EGI ടീം ആഘോഷം</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
          ബർത്ത്ഡേ കാർഡ്
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#525B6B] dark:text-[#9AA6B8] max-w-[68ch]">
          സ്റ്റാഫ് അംഗങ്ങളുടെ ജന്മദിനത്തിൽ ഔദ്യോഗിക EGI ബർത്ത്ഡേ കാർഡ് തയ്യാറാക്കി ചിത്രമായി
          ഡൗൺലോഡ് ചെയ്യാനും ആശംസാ സന്ദേശം പകർത്താനും ഇവിടെ കഴിയും.
        </p>
      </header>

      {/* Live Birthday Card Preview + Controls */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Card Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className={`relative rounded-2xl border p-6 sm:p-10 shadow-sm overflow-hidden ${activeTheme.cardClass}`}
          >
            {/* Delicate geometric inner border */}
            <div
              className={`rounded-xl border px-5 py-8 sm:px-10 sm:py-12 text-center relative ${activeTheme.dividerClass}`}
            >
              {/* Minimal corner accents */}
              <svg
                className={`w-5 h-5 absolute top-3 left-3 opacity-60 ${activeTheme.accentClass}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M4 12V4h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <svg
                className={`w-5 h-5 absolute top-3 right-3 opacity-60 ${activeTheme.accentClass}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M20 12V4h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <svg
                className={`w-5 h-5 absolute bottom-3 left-3 opacity-60 ${activeTheme.accentClass}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M4 12v8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <svg
                className={`w-5 h-5 absolute bottom-3 right-3 opacity-60 ${activeTheme.accentClass}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M20 12v8h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>

              <p className={`text-xs font-medium tracking-wide ${activeTheme.mutedClass}`}>
                EGI (എജിഐ) · ഔദ്യോഗിക ജന്മദിന ആശംസ
              </p>

              <div className="my-5 flex items-center justify-center gap-3">
                <span className={`h-px w-10 border-t ${activeTheme.dividerClass}`} />
                <Cake className={`w-6 h-6 ${activeTheme.accentClass}`} />
                <span className={`h-px w-10 border-t ${activeTheme.dividerClass}`} />
              </div>

              <h2
                className={`text-2xl sm:text-4xl font-bold tracking-tight leading-snug ${activeTheme.titleClass}`}
              >
                ഹാപ്പി ബർത്ത്ഡേ
              </h2>

              <p className="mt-4 text-xl sm:text-3xl font-bold leading-snug break-words">
                {displayRecipient}
              </p>
              <p className={`mt-1 text-xs sm:text-sm font-medium ${activeTheme.accentClass}`}>
                {displayRole}
              </p>

              <p
                className={`mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.8] max-w-[42ch] mx-auto ${activeTheme.bodyClass}`}
              >
                {displayMessage}
              </p>

              <div className={`mt-8 pt-5 border-t max-w-[260px] mx-auto ${activeTheme.dividerClass}`}>
                <p className={`text-xs font-medium ${activeTheme.mutedClass}`}>
                  സ്നേഹത്തോടെ, {displaySender}
                </p>
              </div>
            </div>
          </div>

          {/* Primary Card Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleDownloadPng()}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isDownloading ? 'ചിത്രം തയ്യാറാക്കുന്നു...' : 'കാർഡ് ചിത്രമായി ഡൗൺലോഡ്'}</span>
            </button>

            <CopyButton
              text={copyWishText}
              label="ആശംസ പകർത്തുക"
              copiedLabel="ആശംസ പകർത്തി"
              size="md"
            />
          </div>
        </div>

        {/* Customization Controls */}
        <section className="lg:col-span-5 rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
            <h2 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]">
              കാർഡ് ക്രമീകരണങ്ങൾ
            </h2>
          </div>

          {/* Theme Switcher */}
          <div>
            <p className="text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-2">
              കാർഡ് നിറം തിരഞ്ഞെടുക്കുക
            </p>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#EEF2F6] dark:bg-[#1B232E]">
              {CARD_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`px-2 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                    themeId === t.id
                      ? 'bg-white text-[#181C24] shadow-sm dark:bg-[#273242] dark:text-[#F0F4F8]'
                      : 'text-[#525B6B] hover:text-[#181C24] dark:text-[#9AA6B8] dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Staff Selector */}
          {directory.length > 0 && (
            <div>
              <label
                htmlFor="birthday-staff-select"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                സ്റ്റാഫ് അംഗത്തെ തിരഞ്ഞെടുക്കുക
              </label>
              <select
                id="birthday-staff-select"
                value={selectedId}
                onChange={(e) => {
                  const id = e.target.value;
                  setSelectedId(id);
                  const found = directory.find((item) => item.id === id);
                  if (found) {
                    setRecipientName(found.name);
                    setRecipientRole(found.roleTitle);
                  }
                }}
                className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8]"
              >
                {directory.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.name} ({formatMonthDay(entry.birthMonth, entry.birthDay)})
                    {entry.isToday ? ' — ഇന്ന്!' : ''}
                  </option>
                ))}
                <option value="custom">മറ്റൊരു പേര് നൽകുക</option>
              </select>
            </div>
          )}

          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="card-recipient-name"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                പേര്
              </label>
              <input
                id="card-recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="സ്റ്റാഫിന്റെ പേര്"
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8]"
              />
            </div>

            <div>
              <label
                htmlFor="card-recipient-role"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                റോൾ / ഡിപ്പാർട്ട്‌മെന്റ്
              </label>
              <input
                id="card-recipient-role"
                type="text"
                value={recipientRole}
                onChange={(e) => setRecipientRole(e.target.value)}
                placeholder="ഉദാ: വെബ് ഡെവലപ്പർ"
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="card-message"
                  className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD]"
                >
                  ആശംസാ സന്ദേശം
                </label>
                <div className="flex items-center gap-1">
                  {WISH_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMessage(preset)}
                      className="px-2 py-0.5 text-[11px] font-medium rounded border border-[#DCE1E8] dark:border-[#2C3745] text-[#525B6B] dark:text-[#A8B4C6] hover:text-[#0F5C6E] dark:hover:text-[#7CD0E2] cursor-pointer"
                    >
                      മാതൃക {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                id="card-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2 text-sm leading-relaxed rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] resize-y"
              />
            </div>

            <div>
              <label
                htmlFor="card-sender"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                ആശംസിക്കുന്നവർ
              </label>
              <input
                id="card-sender"
                type="text"
                value={senderLine}
                onChange={(e) => setSenderLine(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8]"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Upcoming Birthdays List */}
      <section className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-[#ECEFF4] dark:border-[#242E3B]">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
            <h2 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]">
              വരാനിരിക്കുന്ന ജന്മദിനങ്ങൾ
            </h2>
          </div>
          {todayList.length > 0 && (
            <span className="text-xs font-semibold text-[#8F5A0E] dark:text-[#F4CB7F] tabular-nums">
              ഇന്ന് {todayList.length} ജന്മദിനം!
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#6B7485] dark:text-[#8A97AA]">
            ജന്മദിന വിവരങ്ങൾ ലോഡ് ചെയ്യുന്നു...
          </div>
        ) : directory.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-[#252B36] dark:text-[#DCE2EC]">
              ഇതുവരെ ആരുടെയും ജനനത്തീയതി ചേർത്തിട്ടില്ല.
            </p>
            <p className="mt-1 text-xs text-[#6B7485] dark:text-[#8A97AA]">
              സിഇഒ പാനലിൽ സ്റ്റാഫ് അംഗങ്ങളുടെ ജനനത്തീയതി ചേർക്കുമ്പോൾ അവ ഇവിടെ സ്വയം കാണിക്കും.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#ECEFF4] dark:divide-[#242E3B]">
            {directory.map((entry) => (
              <li
                key={entry.id}
                className="px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F9FAFC] dark:hover:bg-[#1B232D] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#181C24] dark:text-[#F0F4F8] truncate">
                    {entry.name}
                    {entry.isSelf ? ' (നിങ്ങൾ)' : ''}
                  </p>
                  <p className="text-xs text-[#6B7485] dark:text-[#8A97AA] mt-0.5 tabular-nums">
                    {entry.roleTitle}
                    <span aria-hidden="true"> · </span>
                    <span>{formatMonthDay(entry.birthMonth, entry.birthDay)}</span>
                    <span aria-hidden="true"> · </span>
                    <span
                      className={
                        entry.isToday
                          ? 'font-semibold text-[#8F5A0E] dark:text-[#F4CB7F]'
                          : ''
                      }
                    >
                      {entry.isToday
                        ? 'ഇന്ന് ജന്മദിനം!'
                        : `${entry.daysUntil} ദിവസം കൂടി`}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectEntry(entry)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:border-[#0F5C6E]/45 hover:text-[#0F5C6E] dark:hover:text-[#7CD0E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Cake className="w-3.5 h-3.5 shrink-0" />
                  <span>കാർഡിൽ കാണുക</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
