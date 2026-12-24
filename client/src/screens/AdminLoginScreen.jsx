import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { adminLogin } from '../utils/api.js';

export function AdminLoginScreen({ t, isRtl, onLoginSuccess, onBack }) {
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError(t.adminBadPassword);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await adminLogin(password);
      onLoginSuccess(data.token);
    } catch (err) {
      if (err?.status === 401) {
        setError(t.adminBadPassword);
      } else if (err?.status === 503) {
        setError(t.adminNotConfigured);
      } else if (err?.status === 429) {
        setError(err.message);
      } else {
        setError(t.adminLoginError);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col flex-1 justify-center py-6 gap-5">
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-16 h-16 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
          <ShieldCheck className="w-9 h-9" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h1 className="text-[28px] font-extrabold text-[#0F172A]">
          {t.adminLoginTitle}
        </h1>
        <p className="text-[19px] text-[#334155] font-medium max-w-xs">
          {t.adminLoginHint}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="admin-password-input"
            className="flex items-center gap-2 font-extrabold text-[19px] text-[#0F172A]"
          >
            <Lock className="w-5 h-5 text-[#0369A1]" aria-hidden="true" />
            <span>{t.adminPasswordLabel}</span>
          </label>
          <div className="relative">
            <input
              id="admin-password-input"
              type={showPass ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder={t.adminPasswordPlaceholder}
              className="tap-target w-full px-4 pe-14 py-3 rounded-2xl bg-white border-[3px] border-[#BAE6FD] text-[#0F172A] font-bold text-[20px] focus:border-[#0369A1] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? t.adminHidePass : t.adminShowPass}
              className="absolute inset-y-0 end-0 px-3 flex items-center text-[#0369A1] hover:text-[#075985]"
            >
              {showPass ? (
                <EyeOff className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Eye className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error ? (
          <div
            id="admin-login-error"
            role="alert"
            className="p-4 rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] font-bold flex items-center gap-2.5"
          >
            <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        <button
          id="admin-login-submit-btn"
          type="submit"
          disabled={loading}
          className="tap-target w-full px-6 rounded-2xl bg-[#0369A1] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#075985] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
          ) : null}
          <span>{loading ? t.adminSigningIn : t.adminSignInBtn}</span>
        </button>

        <button
          id="admin-login-back-btn"
          type="button"
          onClick={onBack}
          className="tap-target w-full px-6 rounded-2xl border-2 border-[#0369A1] bg-white text-[#0369A1] font-bold flex items-center justify-center gap-2 hover:bg-[#E0F2FE]"
        >
          <BackIcon className="w-6 h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span>{t.back}</span>
        </button>
      </form>
    </section>
  );
}
