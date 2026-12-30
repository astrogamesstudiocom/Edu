import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  size?: 'sm' | 'md';
  variant?: 'subtle' | 'primary';
  className?: string;
}

export function CopyButton({
  text,
  label = 'പകർത്തുക',
  copiedLabel = 'പകർത്തി',
  size = 'sm',
  variant = 'subtle',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const sizeClasses = size === 'sm' ? 'px-2.5 py-1.5 text-xs gap-1.5' : 'px-3.5 py-2 text-sm gap-2';

  const variantClasses =
    variant === 'primary'
      ? copied
        ? 'bg-[#0F5C6E] text-white border border-[#0F5C6E]'
        : 'bg-[#0F5C6E] text-white border border-[#0F5C6E] hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:border-[#1E7C91] dark:hover:bg-[#176577]'
      : copied
        ? 'bg-[#E6F2F4] text-[#0F5C6E] border border-[#0F5C6E]/30 dark:bg-[#16313A] dark:text-[#9BE2F0] dark:border-[#3EA3B8]/40'
        : 'bg-white text-[#3E4654] border border-[#DCE1E8] hover:bg-[#F1F4F7] hover:text-[#181C24] dark:bg-[#1A222B] dark:text-[#CBD3DF] dark:border-[#2C3745] dark:hover:bg-[#232D39] dark:hover:text-white';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]/50 ${sizeClasses} ${variantClasses} ${className}`}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
