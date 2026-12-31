import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Eye,
  EyeOff,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {
  authenticateUser,
  initializeCeoAccount,
  INVALID_LOGIN_MESSAGE,
} from '../services/authService';
import { AuthSession } from '../types/notebook';

interface LoginPageProps {
  isInitialized: boolean;
  onAuthenticated: (session: AuthSession, isFirstSetup?: boolean) => void;
  revokedNotice?: string | null;
  onClearNotice?: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function LoginPage({
  isInitialized,
  onAuthenticated,
  revokedNotice,
  onClearNotice,
  isDark,
  onToggleTheme,
}: LoginPageProps) {
  const [showCeoSetup, setShowCeoSetup] = useState(false);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ceoDob, setCeoDob] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (onClearNotice) onClearNotice();

    if (!name.trim() || !password) {
      setErrorMsg(INVALID_LOGIN_MESSAGE);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await authenticateUser(name, password);
      if (result.ok) {
        setPassword('');
        onAuthenticated(result.session, false);
      } else {
        setErrorMsg(result.error);
      }
    } catch {
      setErrorMsg(INVALID_LOGIN_MESSAGE);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInitialSetup = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (onClearNotice) onClearNotice();

    if (!name.trim()) {
      setErrorMsg('ദയവായി സിഇഒയുടെ പേര് നൽകുക.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('പാസ്‌വേർഡിന് കുറഞ്ഞത് 6 അക്ഷരങ്ങളെങ്കിലും വേണം.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('രണ്ട് പാസ്‌വേർഡുകളും ഒരേപോലെയല്ല. ദയവായി വീണ്ടും പരിശോധിക്കുക.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await initializeCeoAccount(name, password, ceoDob || undefined);
      if (result.ok) {
        setPassword('');
        setConfirmPassword('');
        setCeoDob('');
        setShowCeoSetup(false);
        onAuthenticated(result.session, true);
      } else {
        setErrorMsg(result.error);
      }
    } catch {
      setErrorMsg('സിഇഒ അക്കൗണ്ട് സജ്ജീകരിക്കുന്നതിനിടെ പിശക് സംഭവിച്ചു.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSetupMode = !isInitialized && showCeoSetup;

  return (
    <div className="min-h-screen bg-[#F6F8FA] dark:bg-[#0F141A] text-[#181C24] dark:text-[#E8ECF2] flex flex-col notebook-paper-dots">
      {/* Minimal top row */}
      <header className="w-full max-w-[1120px] mx-auto px-5 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F5C6E] text-white dark:bg-[#1E7C91] shrink-0">
            <BookOpen className="w-4 h-4" />
          </span>
          <span className="font-bold text-[17px] tracking-tight text-[#181C24] dark:text-[#F0F4F8] whitespace-nowrap">
            EGI (എജിഐ)
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#3E4654] dark:text-[#CBD3DF] bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] hover:bg-[#F1F4F7] dark:hover:bg-[#1F2935] transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{isDark ? 'പകൽ മോഡ്' : 'രാത്രി മോഡ്'}</span>
        </button>
      </header>

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[440px] rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-6 sm:p-8 shadow-sm">
          {!isSetupMode ? (
            <>
              <div className="mb-6">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-2">
                  <Lock className="w-3.5 h-3.5" />
                  <span>സ്റ്റാഫ്സിന് മാത്രം</span>
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
                  EGI നോട്ട്ബുക്ക് ലോഗിൻ
                </h1>
                <p className="mt-2 text-[14px] leading-relaxed text-[#525B6B] dark:text-[#9AA6B8]">
                  സിഇഒ അംഗീകരിച്ച സ്റ്റാഫ് അംഗങ്ങൾക്ക് മാത്രമേ ഈ നോട്ട്ബുക്ക് ഉപയോഗിക്കാൻ കഴിയൂ.
                  ലഭിച്ച വിവരങ്ങൾ നൽകി പ്രവേശിക്കുക.
                </p>
              </div>

              {revokedNotice && (
                <div
                  className="mb-5 rounded-lg p-3.5 bg-[#FDF7EE] dark:bg-[#271F14] border border-[#EED9B8] dark:border-[#534022] text-[13px] leading-relaxed text-[#664112] dark:text-[#F0CFA0] flex items-start gap-2.5"
                  role="alert"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{revokedNotice}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="staff-login-name"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    സ്റ്റാഫിന്റെ പേര്
                  </label>
                  <input
                    id="staff-login-name"
                    type="text"
                    autoComplete="username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="നിങ്ങളുടെ പേര് അല്ലെങ്കിൽ ഐഡി"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="staff-login-password"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    പാസ്‌വേർഡ്
                  </label>
                  <div className="relative">
                    <input
                      id="staff-login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="പാസ്‌വേർഡ് നൽകുക"
                      className="w-full pl-3.5 pr-11 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7485] hover:text-[#181C24] dark:text-[#8A97AA] dark:hover:text-white cursor-pointer"
                      aria-label={showPassword ? 'പാസ്‌വേർഡ് മറയ്ക്കുക' : 'പാസ്‌വേർഡ് കാണിക്കുക'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    className="rounded-lg p-3.5 bg-[#FEF3F2] dark:bg-[#2C1817] border border-[#FECDCA] dark:border-[#5C2925] text-[13px] leading-relaxed text-[#912018] dark:text-[#FDA29B] flex items-start gap-2.5"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'പരിശോധിക്കുന്നു...' : 'ലോഗിൻ ചെയ്യുക'}
                </button>
              </form>

              {!isInitialized ? (
                <div className="mt-6 pt-5 border-t border-[#ECEFF4] dark:border-[#242E3B] space-y-2.5 text-center">
                  <p className="text-xs leading-relaxed text-[#525B6B] dark:text-[#9AA6B8]">
                    ആദ്യമായി തുറക്കുന്ന സിഇഒയ്ക്ക്: സുരക്ഷയ്ക്കായി പാസ്‌വേർഡ് കോഡിൽ നേരിട്ട്
                    ചേർത്തിട്ടില്ല. സിഇഒ പാസ്‌വേർഡ് ഒരിക്കൽ ലോക്ക് ചെയ്ത് കഴിഞ്ഞാൽ ഈ ബട്ടൺ
                    സ്ഥിരമായി അപ്രത്യക്ഷമാകും.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setShowCeoSetup(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#0F5C6E] dark:text-[#9BE2F0] bg-[#E9F2F4] dark:bg-[#16313A] hover:bg-[#DCEBEF] dark:hover:bg-[#1D3F4A] transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>സിഇഒ ലോക്ക് സെറ്റ് ചെയ്യുക (ഒറ്റത്തവണ മാത്രം)</span>
                  </button>
                </div>
              ) : (
                <p className="mt-6 pt-5 border-t border-[#ECEFF4] dark:border-[#242E3B] text-xs leading-relaxed text-[#6B7485] dark:text-[#8A97AA] text-center">
                  പുറത്തുനിന്നുള്ളവർക്ക് സ്വയം അക്കൗണ്ട് തുറക്കാൻ അനുമതി ഇല്ല. ലോഗിൻ വിവരങ്ങൾക്കായി
                  സിഇഒയെ സമീപിക്കുക.
                </p>
              )}
            </>
          ) : (
            <>
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setConfirmPassword('');
                    setShowCeoSetup(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] hover:text-[#181C24] dark:text-[#9AA6B8] dark:hover:text-white mb-4 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>ലോഗിൻ പേജിലേക്ക്</span>
                </button>

                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>ഒറ്റത്തവണ സിഇഒ സജ്ജീകരണം</span>
                </p>
                <h1 className="text-xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
                  സിഇഒ പ്രവേശന വിവരങ്ങൾ ലോക്ക് ചെയ്യുക
                </h1>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#525B6B] dark:text-[#9AA6B8]">
                  ഇവിടെ സിഇഒയുടെ പേരും പാസ്‌വേർഡും നൽകിയാൽ ഉടൻ നിങ്ങൾ സിഇഒ പാനലിലേക്ക്
                  പ്രവേശിക്കും. അവിടെ നിന്ന് ബാക്കി എല്ലാ സ്റ്റാഫ് അംഗങ്ങളുടെയും ഐഡിയും
                  പാസ്‌വേർഡും നിർമ്മിക്കാം.
                </p>
              </div>

              <form onSubmit={handleInitialSetup} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="ceo-setup-name"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    സിഇഒയുടെ പേര് / ഐഡി
                  </label>
                  <input
                    id="ceo-setup-name"
                    type="text"
                    autoComplete="username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ഉദാ: സിഇഒ / EGI-CEO"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="ceo-setup-password"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    സിഇഒ പാസ്‌വേർഡ്
                  </label>
                  <div className="relative">
                    <input
                      id="ceo-setup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="കുറഞ്ഞത് 6 അക്ഷരങ്ങൾ"
                      className="w-full pl-3.5 pr-11 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7485] hover:text-[#181C24] dark:text-[#8A97AA] dark:hover:text-white cursor-pointer"
                      aria-label={showPassword ? 'പാസ്‌വേർഡ് മറയ്ക്കുക' : 'പാസ്‌വേർഡ് കാണിക്കുക'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ceo-setup-confirm"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    പാസ്‌വേർഡ് ഉറപ്പിക്കുക
                  </label>
                  <input
                    id="ceo-setup-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="പാസ്‌വേർഡ് വീണ്ടും നൽകുക"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="ceo-setup-dob"
                    className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
                  >
                    ജനനത്തീയതി (നിർബന്ധമില്ല)
                  </label>
                  <input
                    id="ceo-setup-dob"
                    type="date"
                    max={new Date().toISOString().slice(0, 10)}
                    value={ceoDob}
                    onChange={(e) => setCeoDob(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors tabular-nums"
                  />
                </div>

                {errorMsg && (
                  <div
                    className="rounded-lg p-3.5 bg-[#FEF3F2] dark:bg-[#2C1817] border border-[#FECDCA] dark:border-[#5C2925] text-[13px] leading-relaxed text-[#912018] dark:text-[#FDA29B] flex items-start gap-2.5"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'ലോക്ക് ചെയ്യുന്നു...' : 'ലോക്ക് ചെയ്ത് സിഇഒ പാനൽ തുറക്കുക'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      <footer className="w-full max-w-[1120px] mx-auto px-5 py-5 text-center text-xs text-[#6B7485] dark:text-[#7E8CA0]">
        EGI (എജിഐ) · ഔദ്യോഗിക സ്റ്റാഫ് നോട്ട്ബുക്ക്
      </footer>
    </div>
  );
}
