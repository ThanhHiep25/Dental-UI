'use client'

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { AuthAPI } from '../../services/auth';
import { UserObject } from '../../type/user';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { toast } from 'react-toastify';
import { X, Eye, EyeOff, Mail, User, Lock, ArrowLeft } from 'lucide-react';

// Local type for login response data to avoid importing from services and keep types explicit
interface LoginData {
  access_token?: string;
  refresh_token?: string;
  token_type?: string;
  username?: string;
  email?: string;
  role?: string;
  avatar_url?: string;
  cookies_set?: boolean | string;
  [key: string]: unknown;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (user: UserObject) => void;
}

const authInputClass =
  'w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/70 text-gray-800 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none transition-all disabled:opacity-60';
const authLabelClass = 'block text-xs font-semibold text-gray-700 mb-1.5';

const RegisterForm: React.FC<{
  onSubmit: (captchaToken: string) => void;
  email: string;
  setEmail: (v: string) => void;
  userName: string;
  setUserName: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  loading: boolean;
}> = ({ onSubmit, email, setEmail, userName, setUserName, password, setPassword, loading }) => {
  const { t } = useTranslation();
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (password.length < 6) {
      setFormError(t('auth_err_password_min'));
      return;
    }
    if (password !== confirmPassword) {
      setFormError(t('auth_err_password_mismatch'));
      return;
    }
    if (!agreeTerms) {
      setFormError(t('auth_err_agree_terms'));
      return;
    }
    if (!executeRecaptcha) {
      toast.error(t('auth_err_recaptcha'));
      return;
    }
    const token = await executeRecaptcha('register');
    onSubmit(token);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label className={authLabelClass}>{t('auth_username')}</label>
        <div className="relative">
          <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="nguyenvana"
            className={authInputClass}
            required
            disabled={loading}
          />
        </div>
      </div>

      <div>
        <label className={authLabelClass}>Email</label>
        <div className="relative">
          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            className={authInputClass}
            required
            disabled={loading}
          />
        </div>
      </div>

      <div>
        <label className={authLabelClass}>{t('auth_password')}</label>
        <div className="relative">
          <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('auth_password_placeholder')}
            className={`${authInputClass} pr-10`}
            required
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
            disabled={loading}
            aria-label={showPassword ? t('auth_hide_password') : t('auth_show_password')}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div>
        <label className={authLabelClass}>{t('auth_confirm_password')}</label>
        <div className="relative">
          <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder={t('auth_confirm_password_placeholder')}
            className={`${authInputClass} pr-10`}
            required
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
            disabled={loading}
            aria-label={showConfirmPassword ? t('auth_hide_password') : t('auth_show_password')}
          >
            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer select-none pt-0.5">
        <input
          type="checkbox"
          checked={agreeTerms}
          onChange={(e) => setAgreeTerms(e.target.checked)}
          disabled={loading}
          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
        />
        <span>{t('auth_agree_terms')}</span>
      </label>

      {formError && (
        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
          {formError}
        </div>
      )}

      <motion.button
        whileHover={{ scale: loading ? 1 : 1.01 }}
        whileTap={{ scale: loading ? 1 : 0.99 }}
        type="submit"
        disabled={loading}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3 rounded-xl shadow-sm transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
      >
        {loading && (
          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {loading ? t('auth_creating_account') : t('auth_create_account')}
      </motion.button>
    </form>
  );
};

const ForgotPasswordForm: React.FC<{ onSubmit: (email: string) => void; email: string; setEmail: (v: string) => void; loading: boolean }> = ({ onSubmit, email, setEmail, loading }) => {
  const { t } = useTranslation();
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(email); }} className="space-y-4">
      <div>
        <label className={authLabelClass}>{t('auth_registered_email')}</label>
        <div className="relative">
          <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            className={authInputClass}
            required
            disabled={loading}
          />
        </div>
      </div>
      <motion.button
        whileHover={{ scale: loading ? 1 : 1.01 }}
        whileTap={{ scale: loading ? 1 : 0.99 }}
        type="submit"
        disabled={loading}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3 rounded-xl shadow-sm transition-colors duration-200 disabled:opacity-50 cursor-pointer"
      >
        {loading ? t('auth_sending') : t('auth_send_reset_link')}
      </motion.button>
    </form>
  );
};

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userName, setUserName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const payload = { usernameOrEmail: email, password };
      const res = await AuthAPI.login(payload, { saveCookies: rememberMe });
      if (res.success) {
        try { localStorage.setItem('rememberMe', String(rememberMe)); } catch {}
        const data: LoginData | undefined = res.data as LoginData | undefined;
        if (data && data.access_token) {
          try { localStorage.setItem('accessToken', data.access_token as string); } catch {}
          if (data.refresh_token && data.cookies_set !== true && data.cookies_set !== 'true') {
            try { localStorage.setItem('refreshToken', data.refresh_token as string); } catch {}
          }
          // Standardize user object format to match OAuth
          const userObj: UserObject = {
            username: (data.username as string) || email,
            email: (data.email as string) || email,
            role: (data.role as string) || 'USER',
            avatar_url: (data.avatar_url as string) || '/images/default-avatar.jpg',
          };
          try { localStorage.setItem('user', JSON.stringify(userObj)); } catch {}
          //console.log('Saved user to localStorage:', userObj); // Debug log
          onSuccess?.(userObj);
          onClose();
        } else {
          try {
            const who = await AuthAPI.whoami();
            if (who.success) {
              // Standardize user object format to match OAuth
              const userObj: UserObject = {
                username: who.data.username || who.data.name || email,
                email: who.data.email || email,
                role: who.data.role || 'USER',
                avatar_url: who.data.avatar_url || who.data.avatarUrl || '/images/default-avatar.jpg',
              };
              try { localStorage.setItem('user', JSON.stringify(userObj)); } catch {}
              onSuccess?.(userObj);
            } else {
              const fallback: UserObject = {
                username: email,
                email: email,
                role: 'USER',
                avatar_url: '/images/default-avatar.jpg'
              };
              try { localStorage.setItem('user', JSON.stringify(fallback)); } catch {}
              onSuccess?.(fallback);
            }
          } catch {
            const fallback: UserObject = {
              username: email,
              email: email,
              role: 'USER',
              avatar_url: '/images/default-avatar.jpg'
            };
            try { localStorage.setItem('user', JSON.stringify(fallback)); } catch {}
            onSuccess?.(fallback);
          }
        }
      } else {
        toast.error(res.message || 'Login failed');
      }
    } catch (err) {
      const unknownErr: unknown = err;
      let serverMsg: string | undefined;
      if (typeof unknownErr === 'object' && unknownErr !== null) {
        const e = unknownErr as { response?: { data?: { message?: string } }; message?: string };
        serverMsg = e.response?.data?.message || e.message;
      } else if (typeof unknownErr === 'string') {
        serverMsg = unknownErr;
      }
      toast.error('Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin của bạn.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (captchaToken: string) => {
    setRegisterLoading(true);
    try {
      const payload = { username: userName, email, password, captchaToken };
      const res = await AuthAPI.register(payload);
      if (res.success) {
        toast.success('Đăng ký thành công! Vui lòng đăng nhập.');
        setIsRegistering(false);
      } else {
        toast.error(res.message || 'Đăng ký thất bại. Vui lòng thử lại.');
      }
    } catch (err) {
      const unknownErr: unknown = err;
      let serverMsg: string | undefined;
      if (typeof unknownErr === 'object' && unknownErr !== null) {
        const e = unknownErr as { response?: { data?: { message?: string } }; message?: string };
        serverMsg = e.response?.data?.message || e.message;
      } else if (typeof unknownErr === 'string') {
        serverMsg = unknownErr;
      }
      toast.error(serverMsg || 'Đăng ký thất bại. Vui lòng thử lại.');
    } finally {
      setRegisterLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (email: string) => {
    setForgotPasswordLoading(true);
    setForgotPasswordMessage('');
    try {
      const res = await AuthAPI.forgotPassword({ email });
      if (res.success) {
        setForgotPasswordMessage('Vui lòng kiểm tra email để xác thực và lập mật khẩu mới.');
      } else {
        setForgotPasswordMessage(res.message || 'Gửi yêu cầu thất bại.');
      }
    } catch (err) {
      setForgotPasswordMessage('Gửi yêu cầu thất bại.');
    }
    setForgotPasswordLoading(false);
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      try { localStorage.setItem('rememberMe', String(rememberMe)); } catch {}
      window.location.href = await AuthAPI.oauth2GoogleUrl({ rememberMe, saveCookies: rememberMe });
    } catch {
      alert('Unable to start Google sign-in.');
      setGoogleLoading(false);
    }
  };

  const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
  const modalVariants = {
    hidden: { y: '-100vh', opacity: 0 },
    visible: { y: '0', opacity: 1, transition: { duration: 0.5, damping: 25, stiffness: 500 } },
    exit: { y: '100vh', opacity: 0 },
  };

  if (!isOpen || !mounted) return null;
  return createPortal(
    <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KE || ''}>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md mx-auto p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto"
          variants={modalVariants}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Clean header without logo */}
          <div className="pr-10 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              {isForgotPassword
                ? t('auth_forgot_title')
                : isRegistering
                  ? t('auth_register_title')
                  : t('auth_login_title')}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {isForgotPassword
                ? t('auth_forgot_subtitle')
                : isRegistering
                  ? t('auth_register_subtitle')
                  : t('auth_login_subtitle')}
            </p>
          </div>

          {/* Segmented Tabs for Login / Register */}
          {!isForgotPassword && (
            <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => setIsRegistering(false)}
                disabled={loginLoading || registerLoading || googleLoading}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  !isRegistering
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {t('auth_tab_login')}
              </button>
              <button
                type="button"
                onClick={() => setIsRegistering(true)}
                disabled={loginLoading || registerLoading || googleLoading}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  isRegistering
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {t('auth_tab_register')}
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isForgotPassword ? (
              <motion.div key="forgot" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
                <ForgotPasswordForm onSubmit={handleForgotPasswordSubmit} email={email} setEmail={setEmail} loading={forgotPasswordLoading} />
                {forgotPasswordMessage && (
                  <div className="mt-4 p-3 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 text-xs sm:text-sm text-center font-medium">
                    {forgotPasswordMessage}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => { setIsForgotPassword(false); setForgotPasswordMessage(''); }}
                  className="w-full mt-4 inline-flex items-center justify-center gap-1.5 text-sm text-teal-600 font-semibold hover:text-teal-700 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t('auth_back_to_login')}</span>
                </button>
              </motion.div>
            ) : isRegistering ? (
              <motion.div key="register" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
                <RegisterForm onSubmit={handleRegisterSubmit} email={email} setEmail={setEmail} userName={userName} setUserName={setUserName} password={password} setPassword={setPassword} loading={registerLoading} />
              </motion.div>
            ) : (
              <motion.div key="login" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className={authLabelClass}>{t('auth_username_or_email')}</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('auth_username_or_email_placeholder')}
                        className={authInputClass}
                        required
                        disabled={loginLoading}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={authLabelClass}>{t('auth_password')}</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`${authInputClass} pr-10`}
                        required
                        disabled={loginLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                        disabled={loginLoading}
                        aria-label={showPassword ? t('auth_hide_password') : t('auth_show_password')}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <label htmlFor="remember" className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-600 cursor-pointer select-none">
                      <input
                        id="remember"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        disabled={loginLoading}
                        className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                      />
                      <span>{t('remember')}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsForgotPassword(true)}
                      disabled={loginLoading || googleLoading}
                      className="text-xs sm:text-sm text-teal-600 font-medium hover:text-teal-700 hover:underline disabled:opacity-50 cursor-pointer"
                    >
                      {t('auth_forgot_password')}
                    </button>
                  </div>

                  <motion.button
                    whileHover={{ scale: loginLoading ? 1 : 1.01 }}
                    whileTap={{ scale: loginLoading ? 1 : 0.99 }}
                    type="submit"
                    disabled={loginLoading}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3 rounded-xl shadow-sm transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loginLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {loginLoading ? t('auth_logging_in') : t('auth_tab_login')}
                  </motion.button>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="shrink mx-3 text-[11px] font-medium text-gray-400 uppercase">{t('auth_or')}</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>

                  <motion.button
                    type="button"
                    onClick={handleGoogleLogin}
                    aria-label="Sign in with Google"
                    whileHover={{ scale: googleLoading ? 1 : 1.01 }}
                    whileTap={{ scale: googleLoading ? 1 : 0.99 }}
                    disabled={googleLoading || loginLoading}
                    className="w-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-3 py-2.5 rounded-xl bg-white text-sm font-semibold text-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {googleLoading ? (
                      <svg className="animate-spin h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="inline-block">
                        <path fill="#EA4335" d="M24 9.5c3.9 0 7.3 1.4 10 3.9l7.4-7.4C36.1 2.7 30.4 0 24 0 14 0 5.3 5.7 1.6 14.1l8.9 6.9C12.5 15 17.8 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3.5-2.4 6.4-5 8.4l8 6.2C43.7 38 46.5 31.7 46.5 24.5z"/>
                        <path fill="#FBBC05" d="M10.5 28.9c-.6-1.8-.6-3.6 0-5.4L1.6 16.6C.6 18.8 0 21.3 0 24c0 2.7.6 5.2 1.6 7.4l8.9-6.5z"/>
                        <path fill="#34A853" d="M24 48c6.5 0 12.2-2.1 16.3-5.7l-8-6.3c-2.3 1.5-5.2 2.4-8.3 2.4-6.2 0-11.5-4.5-12.9-10.5L1.6 31.1C5.3 39.5 14 45.2 24 45.2z"/>
                      </svg>
                    )}
                    <span>{googleLoading ? t('auth_processing') : t('auth_google_continue')}</span>
                  </motion.button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </GoogleReCaptchaProvider>,
    document.body
  );
};

export default AuthModal;
