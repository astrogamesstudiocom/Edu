import { Download, Pencil, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { CHAPTER_FILTER_LABELS } from '../data/notebookData';
import { ChapterId, LearningNote } from '../types/notebook';
import { CopyButton } from './CopyButton';

interface MyLearningNotesProps {
  notes: LearningNote[];
  onAddNote: (title: string, chapterId: ChapterId | 'general', content: string) => void;
  onUpdateNote: (id: string, title: string, chapterId: ChapterId | 'general', content: string) => void;
  onDeleteNote: (id: string) => void;
}

const FILTER_OPTIONS: Array<{ value: 'all' | ChapterId | 'general'; label: string }> = [
  { value: 'all', label: 'എല്ലാം (All)' },
  { value: 'ai-studio-netlify', label: 'AI Studio → Netlify' },
  { value: 'wordpress', label: 'WordPress' },
  { value: 'sb', label: 'SB (Spring Boot)' },
  { value: 'php', label: 'PHP' },
  { value: 'general', label: 'പൊതുവായവ' },
];

export function MyLearningNotes({
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: MyLearningNotesProps) {
  const [filter, setFilter] = useState<'all' | ChapterId | 'general'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [chapterId, setChapterId] = useState<ChapterId | 'general'>('ai-studio-netlify');
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredNotes = useMemo(() => {
    if (filter === 'all') return notes;
    return notes.filter((n) => n.chapterId === filter);
  }, [notes, filter]);

  const allNotesText = useMemo(() => {
    return notes
      .map((n) => `# ${n.title}\n[${CHAPTER_FILTER_LABELS[n.chapterId]}]\n\n${n.content}`)
      .join('\n\n---\n\n');
  }, [notes]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setChapterId('ai-studio-netlify');
    setContent('');
    setErrorMsg('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) {
      setErrorMsg('ദയവായി തലക്കെട്ടും കുറിപ്പും (Title & Note content) നൽകുക.');
      return;
    }

    if (editingId) {
      onUpdateNote(editingId, trimmedTitle, chapterId, trimmedContent);
    } else {
      onAddNote(trimmedTitle, chapterId, trimmedContent);
    }
    resetForm();
  };

  const handleStartEdit = (note: LearningNote) => {
    setEditingId(note.id);
    setTitle(note.title);
    setChapterId(note.chapterId);
    setContent(note.content);
    setErrorMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([allNotesText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'egi-my-learning-notes.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('ml-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2E6ED] dark:border-[#26303E]">
        <div>
          <p className="text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-1.5">
            വ്യക്തിഗത നോട്ട്ബുക്ക് · ബ്രൗസറിൽ സൂക്ഷിക്കുന്നത്
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
            എന്റെ പഠനക്കുറിപ്പുകൾ (My Learning Notes)
          </h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#525B6B] dark:text-[#9AA6B8] max-w-[65ch]">
            നിങ്ങളുടെ സ്വന്തം മലയാളം/ഇംഗ്ലീഷ് കുറിപ്പുകൾ ചേർക്കാനും, തിരുത്താനും, കോപ്പി ചെയ്യാനും,
            ഫയലായി ഡൗൺലോഡ് ചെയ്യാനും ഈ ഭാഗം ഉപയോഗിക്കാം.
          </p>
        </div>

        {notes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={allNotesText} label="എല്ലാം പകർത്തുക" />
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:bg-[#F1F4F7] dark:hover:bg-[#232D39] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>.txt ഡൗൺലോഡ്</span>
            </button>
          </div>
        )}
      </header>

      {/* Add / Edit Note Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]">
            {editingId ? 'കുറിപ്പ് തിരുത്തുക (Edit Note)' : 'പുതിയ കുറിപ്പ് ചേർക്കുക (Add New Note)'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#525B6B] hover:text-[#181C24] dark:text-[#9AA6B8] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>റദ്ദാക്കുക</span>
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="note-title"
              className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
            >
              തലക്കെട്ട് (Title)
            </label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ഉദാ: Netlify ബിൽഡ് കമാൻഡ് ഓർമ്മക്കുറിപ്പ്"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="note-chapter"
              className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
            >
              ബന്ധപ്പെട്ട അധ്യായം (Chapter)
            </label>
            <select
              id="note-chapter"
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value as ChapterId | 'general')}
              className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] transition-colors"
            >
              <option value="ai-studio-netlify">01. AI Studio → Netlify</option>
              <option value="wordpress">02. WordPress</option>
              <option value="sb">03. SB (Spring Boot)</option>
              <option value="php">04. PHP</option>
              <option value="general">പൊതുവായവ (General)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="note-content"
            className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
          >
            കുറിപ്പ് (Note Content)
          </label>
          <textarea
            id="note-content"
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="ഇവിടെ നിങ്ങളുടെ പഠനക്കുറിപ്പുകൾ മലയാളത്തിലോ ഇംഗ്ലീഷിലോ എഴുതാം..."
            className="w-full px-3.5 py-2.5 text-sm leading-relaxed rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors resize-y"
          />
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-[#B42318] dark:text-[#F97066]" role="alert">
            {errorMsg}
          </p>
        )}

        <div className="flex items-center justify-end gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>{editingId ? 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക' : 'കുറിപ്പ് സേവ് ചെയ്യുക'}</span>
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAEFF4] dark:bg-[#19212B] overflow-x-auto thin-scrollbar">
        {FILTER_OPTIONS.map((opt) => {
          const isActive = filter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilter(opt.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#181C24] shadow-sm dark:bg-[#263140] dark:text-[#F0F4F8]'
                  : 'text-[#525B6B] hover:text-[#181C24] dark:text-[#9AA6B8] dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Saved Notes List */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-10 text-center">
          <p className="text-sm font-medium text-[#252B36] dark:text-[#DCE2EC]">
            ഈ വിഭാഗത്തിൽ നിലവിൽ കുറിപ്പുകൾ ഒന്നുമില്ല.
          </p>
          <p className="mt-1 text-xs text-[#6B7485] dark:text-[#8A97AA]">
            മുകളിലെ ഫോം ഉപയോഗിച്ച് പുതിയൊരു പഠനക്കുറിപ്പ് ചേർക്കാം.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6B7485] dark:text-[#8A97AA] mb-1">
                    <span className="font-medium text-[#0F5C6E] dark:text-[#7CD0E2]">
                      {CHAPTER_FILTER_LABELS[note.chapterId]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatDate(note.updatedAt)}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8] leading-snug">
                    {note.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <CopyButton text={`${note.title}\n\n${note.content}`} />

                  <button
                    type="button"
                    onClick={() => handleStartEdit(note)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:bg-[#F1F4F7] dark:hover:bg-[#232D39] transition-colors cursor-pointer"
                    aria-label="കുറിപ്പ് തിരുത്തുക"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">തിരുത്തുക</span>
                  </button>

                  {confirmDeleteId === note.id ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteNote(note.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#B42318] text-white hover:bg-[#912018] transition-colors cursor-pointer"
                      >
                        നീക്കം ചെയ്യുക
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1.5 text-xs font-medium rounded-lg text-[#525B6B] hover:bg-[#F1F4F7] dark:text-[#9AA6B8] dark:hover:bg-[#232D39] cursor-pointer"
                      >
                        വേണ്ട
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(note.id)}
                      className="p-1.5 rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#6B7485] hover:text-[#B42318] hover:border-[#F2C6C2] dark:text-[#8A97AA] dark:hover:text-[#F97066] dark:hover:border-[#5D2A26] transition-colors cursor-pointer"
                      aria-label="കുറിപ്പ് നീക്കം ചെയ്യുക"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="text-[14.5px] leading-[1.75] text-[#252B36] dark:text-[#DCE2EC] whitespace-pre-wrap break-words max-w-[72ch]">
                {note.content}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
