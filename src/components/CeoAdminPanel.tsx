import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Cake,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  addStaffMember,
  changeCeoPassword,
  isBirthdayToday,
  listActiveStaff,
  removeStaffMember,
  resetStaffPassword,
  updateStaffDateOfBirth,
} from '../services/authService';
import { AuthSession, StaffPublicProfile } from '../types/notebook';

interface CeoAdminPanelProps {
  session: AuthSession;
  onSessionUpdated: (session: AuthSession) => void;
  onStaffChanged: () => void;
  onOpenBirthdayCard: (staffId: string) => void;
}

export function CeoAdminPanel({
  session,
  onSessionUpdated,
  onStaffChanged,
  onOpenBirthdayCard,
}: CeoAdminPanelProps) {
  const [staffList, setStaffList] = useState<StaffPublicProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [newName, setNewName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newDob, setNewDob] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [formError, setFormError] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [resetTargetId, setResetTargetId] = useState<string | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [dobEditTargetId, setDobEditTargetId] = useState<string | null>(null);
  const [dobEditValue, setDobEditValue] = useState('');
  const [rowError, setRowError] = useState('');

  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  const [ceoCurrentPass, setCeoCurrentPass] = useState('');
  const [ceoNewPass, setCeoNewPass] = useState('');
  const [ceoPassError, setCeoPassError] = useState('');
  const [ceoPassSaving, setCeoPassSaving] = useState(false);

  const handleChangeCeoPassword = async (e: FormEvent) => {
    e.preventDefault();
    setCeoPassError('');
    setCeoPassSaving(true);
    try {
      const result = await changeCeoPassword(session, ceoCurrentPass, ceoNewPass);
      if (!result.ok) {
        setCeoPassError(result.error);
        return;
      }
      setCeoCurrentPass('');
      setCeoNewPass('');
      onSessionUpdated(result.session);
      showTempFeedback('സിഇഒ പാസ്‌വേർഡ് വിജയകരമായി മാറ്റി.');
    } finally {
      setCeoPassSaving(false);
    }
  };

  const loadStaff = useCallback(async () => {
    setIsLoading(true);
    try {
      const list = await listActiveStaff(session);
      setStaffList(list);
    } catch {
      setStaffList([]);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    void loadStaff();
  }, [loadStaff]);

  const showTempFeedback = (message: string) => {
    setFeedbackMsg(message);
    window.setTimeout(() => {
      setFeedbackMsg((prev) => (prev === message ? '' : prev));
    }, 4000);
  };

  const handleAddStaff = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFeedbackMsg('');

    setIsSaving(true);
    try {
      const result = await addStaffMember(session, {
        name: newName,
        password: newPassword,
        roleTitle: newRole,
        dateOfBirth: newDob,
      });
      if (!result.ok) {
        setFormError(result.error);
        return;
      }

      const createdName = result.staff.name;
      setNewName('');
      setNewPassword('');
      setNewRole('');
      setNewDob('');
      setShowNewPassword(false);
      await loadStaff();
      onStaffChanged();
      showTempFeedback(`"${createdName}" എന്ന സ്റ്റാഫ് അംഗത്തെ വിജയകരമായി ചേർത്തു.`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDob = async (e: FormEvent, staff: StaffPublicProfile) => {
    e.preventDefault();
    setRowError('');
    const result = await updateStaffDateOfBirth(session, staff.id, dobEditValue);
    if (!result.ok) {
      setRowError(result.error);
      return;
    }

    setDobEditTargetId(null);
    setDobEditValue('');
    await loadStaff();
    onStaffChanged();
    showTempFeedback(`"${staff.name}" എന്ന അംഗത്തിന്റെ ജനനത്തീയതി സേവ് ചെയ്തു.`);
  };

  const handleResetPassword = async (e: FormEvent, staff: StaffPublicProfile) => {
    e.preventDefault();
    setRowError('');
    const result = await resetStaffPassword(session, staff.id, resetPasswordValue);
    if (!result.ok) {
      setRowError(result.error);
      return;
    }

    setResetTargetId(null);
    setResetPasswordValue('');
    setShowResetPassword(false);
    await loadStaff();
    onStaffChanged();
    showTempFeedback(`"${staff.name}" എന്ന അംഗത്തിന്റെ പാസ്‌വേർഡ് വിജയകരമായി മാറ്റി.`);
  };

  const handleRemoveStaff = async (staff: StaffPublicProfile) => {
    setRowError('');
    const result = await removeStaffMember(session, staff.id);
    if (!result.ok) {
      setRowError(result.error);
      return;
    }

    setConfirmRemoveId(null);
    await loadStaff();
    onStaffChanged();
    showTempFeedback(`"${staff.name}" എന്ന അംഗത്തിന്റെ അനുമതി ഉടൻ നീക്കം ചെയ്തു.`);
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

  const formatDob = (dob?: string) => {
    if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return 'നൽകിയിട്ടില്ല';
    const [y, m, d] = dob.split('-').map(Number);
    try {
      return new Intl.DateTimeFormat('ml-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(y, m - 1, d));
    } catch {
      return dob;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="pb-6 border-b border-[#E2E6ED] dark:border-[#26303E]">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] dark:text-[#7CD0E2] mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>സിഇഒയ്ക്ക് മാത്രം</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181C24] dark:text-[#F4F7FA]">
          സിഇഒ പാനൽ - സ്റ്റാഫ് മാനേജ്‌മെന്റ്
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#525B6B] dark:text-[#9AA6B8] max-w-[68ch]">
          പുതിയ സ്റ്റാഫ് അംഗങ്ങളെ ചേർക്കാനും പാസ്‌വേർഡ് മാറ്റാനും അനുമതി നീക്കം ചെയ്യാനും ഇവിടെ
          കഴിയും. നീക്കം ചെയ്യുന്ന അംഗങ്ങൾക്ക് ഉടൻ തന്നെ പോർട്ടലിലേക്കുള്ള പ്രവേശനം നഷ്ടമാകും.
        </p>
      </header>

      {/* Success Toast Banner */}
      {feedbackMsg && (
        <div
          className="rounded-lg p-4 bg-[#EBF5F6] dark:bg-[#142930] border border-[#BBD8DD] dark:border-[#274D59] text-sm text-[#0F4A58] dark:text-[#A4E2EE] flex items-center gap-2.5"
          role="status"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Add Staff Form */}
      <section
        className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6"
        aria-labelledby="add-staff-heading"
      >
        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
          <h2
            id="add-staff-heading"
            className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]"
          >
            പുതിയ സ്റ്റാഫ് അംഗത്തെ ചേർക്കുക
          </h2>
        </div>

        <form onSubmit={handleAddStaff} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="new-staff-name"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                സ്റ്റാഫിന്റെ പേര്
              </label>
              <input
                id="new-staff-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="ഉദാ: അരുൺ കുമാർ"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                required
              />
            </div>

            <div>
              <label
                htmlFor="new-staff-password"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                ലോഗിൻ പാസ്‌വേർഡ്
              </label>
              <div className="relative">
                <input
                  id="new-staff-password"
                  type={showNewPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="കുറഞ്ഞത് 6 അക്ഷരങ്ങൾ"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7485] hover:text-[#181C24] dark:text-[#8A97AA] dark:hover:text-white cursor-pointer"
                  aria-label={showNewPassword ? 'പാസ്‌വേർഡ് മറയ്ക്കുക' : 'പാസ്‌വേർഡ് കാണിക്കുക'}
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="new-staff-dob"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                ജനനത്തീയതി
              </label>
              <input
                id="new-staff-dob"
                type="date"
                value={newDob}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setNewDob(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors tabular-nums"
                required
              />
            </div>

            <div>
              <label
                htmlFor="new-staff-role"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                റോൾ / ഡിപ്പാർട്ട്‌മെന്റ് (നിർബന്ധമില്ല)
              </label>
              <input
                id="new-staff-role"
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                placeholder="ഉദാ: വെബ് ഡെവലപ്പർ"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] focus:bg-white dark:focus:bg-[#1F2935] transition-colors"
              />
            </div>
          </div>

          {formError && (
            <p
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B42318] dark:text-[#F97066]"
              role="alert"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{formError}</span>
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              <span>{isSaving ? 'ചേർക്കുന്നു...' : 'സ്റ്റാഫിനെ ചേർക്കുക'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Active Staff List */}
      <section
        className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] overflow-hidden"
        aria-labelledby="staff-list-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-[#ECEFF4] dark:border-[#242E3B]">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
            <h2
              id="staff-list-heading"
              className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]"
            >
              സജീവ സ്റ്റാഫ് അംഗങ്ങൾ
            </h2>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#6B7485] dark:text-[#8A97AA]">
            ആകെ: {staffList.length}
          </span>
        </div>

        {rowError && (
          <div className="px-5 sm:px-6 py-3 bg-[#FEF3F2] dark:bg-[#2C1817] border-b border-[#FECDCA] dark:border-[#5C2925] text-xs font-medium text-[#912018] dark:text-[#FDA29B]">
            {rowError}
          </div>
        )}

        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#6B7485] dark:text-[#8A97AA]">
            സ്റ്റാഫ് പട്ടിക ലോഡ് ചെയ്യുന്നു...
          </div>
        ) : staffList.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-[#252B36] dark:text-[#DCE2EC]">
              ഇതുവരെ സ്റ്റാഫ് അംഗങ്ങളെ ആരെയും ചേർത്തിട്ടില്ല.
            </p>
            <p className="mt-1 text-xs text-[#6B7485] dark:text-[#8A97AA]">
              മുകളിലെ ഫോം ഉപയോഗിച്ച് ആദ്യ സ്റ്റാഫ് അംഗത്തെ ചേർക്കാം.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#ECEFF4] dark:divide-[#242E3B]">
            {staffList.map((staff) => {
              const isResetting = resetTargetId === staff.id;
              const isEditingDob = dobEditTargetId === staff.id;
              const isRemoving = confirmRemoveId === staff.id;
              const birthdayToday = isBirthdayToday(staff.dateOfBirth);

              return (
                <li key={staff.id} className="px-5 sm:px-6 py-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#181C24] dark:text-[#F0F4F8] truncate">
                        {staff.name}
                      </p>
                      <p className="text-xs text-[#6B7485] dark:text-[#8A97AA] mt-0.5 tabular-nums">
                        {staff.roleTitle}
                        <span aria-hidden="true"> · </span>
                        <span>ജനനത്തീയതി: {formatDob(staff.dateOfBirth)}</span>
                        {birthdayToday && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-semibold text-[#8F5A0E] dark:text-[#F4CB7F]">
                              ഇന്ന് ജന്മദിനം!
                            </span>
                          </>
                        )}
                        <span aria-hidden="true"> · </span>
                        <span>ചേർത്തത്: {formatDate(staff.createdAt)}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenBirthdayCard(staff.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#EED7A5] dark:border-[#594620] bg-[#FFF8EB] dark:bg-[#2A2213] text-[#7D5112] dark:text-[#F4CB7F] hover:bg-[#F7EBCE] dark:hover:bg-[#382C17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Cake className="w-3.5 h-3.5 shrink-0" />
                        <span>കാർഡ്</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setConfirmRemoveId(null);
                          setResetTargetId(null);
                          setRowError('');
                          if (isEditingDob) {
                            setDobEditTargetId(null);
                            setDobEditValue('');
                          } else {
                            setDobEditTargetId(staff.id);
                            setDobEditValue(staff.dateOfBirth ?? '');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:bg-[#F1F4F7] dark:hover:bg-[#232D39] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>ജനനത്തീയതി</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setConfirmRemoveId(null);
                          setDobEditTargetId(null);
                          setRowError('');
                          if (isResetting) {
                            setResetTargetId(null);
                            setResetPasswordValue('');
                          } else {
                            setResetTargetId(staff.id);
                            setResetPasswordValue('');
                            setShowResetPassword(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-white dark:bg-[#1A222B] text-[#3E4654] dark:text-[#CBD3DF] hover:bg-[#F1F4F7] dark:hover:bg-[#232D39] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5 shrink-0" />
                        <span>പാസ്‌വേർഡ് മാറ്റുക</span>
                      </button>

                      {isRemoving ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleRemoveStaff(staff)}
                            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#B42318] text-white hover:bg-[#912018] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            നീക്കം ഉറപ്പാക്കുക
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveId(null)}
                            className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-[#525B6B] hover:bg-[#F1F4F7] dark:text-[#9AA6B8] dark:hover:bg-[#232D39] transition-colors cursor-pointer"
                          >
                            വേണ്ട
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setResetTargetId(null);
                            setDobEditTargetId(null);
                            setRowError('');
                            setConfirmRemoveId(staff.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#F2C6C2] dark:border-[#5D2A26] bg-white dark:bg-[#1A222B] text-[#B42318] dark:text-[#F97066] hover:bg-[#FEF3F2] dark:hover:bg-[#2C1817] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          <span>നീക്കം ചെയ്യുക</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {isEditingDob && (
                    <form
                      onSubmit={(e) => void handleSaveDob(e, staff)}
                      className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#F0F2F6] dark:border-[#212A36]"
                    >
                      <input
                        type="date"
                        value={dobEditValue}
                        max={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setDobEditValue(e.target.value)}
                        className="px-3 py-2 text-xs rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] tabular-nums"
                        required
                      />
                      <button
                        type="submit"
                        className="px-3 py-2 text-xs font-medium rounded-lg bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] cursor-pointer"
                      >
                        സേവ് ചെയ്യുക
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDobEditTargetId(null);
                          setDobEditValue('');
                          setRowError('');
                        }}
                        className="px-2.5 py-2 text-xs font-medium rounded-lg text-[#525B6B] hover:bg-[#F1F4F7] dark:text-[#9AA6B8] dark:hover:bg-[#232D39] cursor-pointer"
                      >
                        റദ്ദാക്കുക
                      </button>
                    </form>
                  )}

                  {isResetting && (
                    <form
                      onSubmit={(e) => void handleResetPassword(e, staff)}
                      className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#F0F2F6] dark:border-[#212A36]"
                    >
                      <div className="relative flex-1 min-w-[200px] max-w-[300px]">
                        <input
                          type={showResetPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={resetPasswordValue}
                          onChange={(e) => setResetPasswordValue(e.target.value)}
                          placeholder="പുതിയ പാസ്‌വേർഡ് നൽകുക"
                          className="w-full pl-3 pr-9 py-2 text-xs rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowResetPassword((prev) => !prev)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#6B7485] dark:text-[#8A97AA] cursor-pointer"
                          aria-label={showResetPassword ? 'പാസ്‌വേർഡ് മറയ്ക്കുക' : 'പാസ്‌വേർഡ് കാണിക്കുക'}
                        >
                          {showResetPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <button
                        type="submit"
                        className="px-3 py-2 text-xs font-medium rounded-lg bg-[#0F5C6E] text-white hover:bg-[#0B4958] dark:bg-[#1E7C91] dark:hover:bg-[#176577] cursor-pointer"
                      >
                        സേവ് ചെയ്യുക
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setResetTargetId(null);
                          setResetPasswordValue('');
                          setRowError('');
                        }}
                        className="px-2.5 py-2 text-xs font-medium rounded-lg text-[#525B6B] hover:bg-[#F1F4F7] dark:text-[#9AA6B8] dark:hover:bg-[#232D39] cursor-pointer"
                      >
                        റദ്ദാക്കുക
                      </button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* CEO own password rotation */}
      <section
        className="rounded-xl bg-white dark:bg-[#161D26] border border-[#E2E6ED] dark:border-[#26303E] p-5 sm:p-6"
        aria-labelledby="ceo-pass-heading"
      >
        <div className="flex items-center gap-2 mb-4">
          <KeyRound className="w-4 h-4 text-[#0F5C6E] dark:text-[#7CD0E2]" />
          <h2
            id="ceo-pass-heading"
            className="text-base font-semibold text-[#181C24] dark:text-[#F0F4F8]"
          >
            സിഇഒയുടെ പാസ്‌വേർഡ് മാറ്റുക
          </h2>
        </div>

        <form onSubmit={handleChangeCeoPassword} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ceo-current-pass"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                നിലവിലെ പാസ്‌വേർഡ്
              </label>
              <input
                id="ceo-current-pass"
                type="password"
                autoComplete="current-password"
                value={ceoCurrentPass}
                onChange={(e) => setCeoCurrentPass(e.target.value)}
                placeholder="നിലവിലെ പാസ്‌വേർഡ് നൽകുക"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] transition-colors"
                required
              />
            </div>

            <div>
              <label
                htmlFor="ceo-new-pass"
                className="block text-xs font-medium text-[#3E4654] dark:text-[#C5CFDD] mb-1.5"
              >
                പുതിയ സിഇഒ പാസ്‌വേർഡ്
              </label>
              <input
                id="ceo-new-pass"
                type="password"
                autoComplete="new-password"
                value={ceoNewPass}
                onChange={(e) => setCeoNewPass(e.target.value)}
                placeholder="കുറഞ്ഞത് 6 അക്ഷരങ്ങൾ"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F6F8FA] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] placeholder:text-[#7A8496] border border-[#DCE1E8] dark:border-[#2C3745] focus:outline-none focus:border-[#0F5C6E] dark:focus:border-[#3EA3B8] transition-colors"
                required
              />
            </div>
          </div>

          {ceoPassError && (
            <p
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B42318] dark:text-[#F97066]"
              role="alert"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{ceoPassError}</span>
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={ceoPassSaving}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[#DCE1E8] dark:border-[#2C3745] bg-[#F4F6F9] dark:bg-[#1B232E] text-[#181C24] dark:text-[#E8ECF2] hover:bg-[#E9EDF2] dark:hover:bg-[#232D3B] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {ceoPassSaving ? 'മാറ്റുന്നു...' : 'സിഇഒ പാസ്‌വേർഡ് സേവ് ചെയ്യുക'}
            </button>
          </div>
        </form>
      </section>

      {/* Quiet Security & Future Integration Note */}
      <section className="rounded-xl bg-[#F4F8F9] dark:bg-[#142329] border border-[#D5E4E7] dark:border-[#26414B] p-5 text-[13.5px] leading-relaxed text-[#1F4A54] dark:text-[#A9DCE7]">
        <p className="font-semibold mb-1">സുരക്ഷാ കുറിപ്പ്</p>
        <p>
          എല്ലാ പാസ്‌വേർഡുകളും സുരക്ഷിത ഹാഷ് (Salted PBKDF2-SHA-256) രൂപത്തിലാണ് സൂക്ഷിക്കുന്നത്;
          അസൽ പാസ്‌വേർഡുകൾ ഒരിക്കലും സ്ക്രീനിലോ സ്റ്റോറേജിലോ കാണിക്കില്ല. ഒന്നിലധികം
          ഉപകരണങ്ങളിൽ ഒരേസമയം സ്റ്റാഫ് ലിസ്റ്റ് പങ്കിടാനും സെർവർ സുരക്ഷ ഉറപ്പാക്കാനും ഭാവിയിൽ
          Firebase അല്ലെങ്കിൽ സ്വന്തം ബാക്ക്‌എൻഡ് / Google Sheet ഇതുമായി എളുപ്പത്തിൽ ബന്ധിപ്പിക്കാൻ
          സാധിക്കുന്ന വിധത്തിലാണ് ലോഗിൻ കോഡ് ക്രമീകരിച്ചിരിക്കുന്നത്.
        </p>
      </section>
    </div>
  );
}
