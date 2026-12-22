import {FormEvent, useEffect, useState} from 'react';
import {ExternalLink, Mail, X} from 'lucide-react';
import {
  isSupabaseConfigured,
  supabase,
  supabaseAnonKey,
  supabaseUrl,
} from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({isOpen, onClose}: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleAuthUrl, setGoogleAuthUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setGoogleAuthUrl(null);
      setErrorMessage(null);
      setInfoMessage(null);
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    setGoogleAuthUrl(null);

    if (!supabase || !isSupabaseConfigured) {
      setErrorMessage(
        'Supabase environment variables are not configured yet.',
      );
      return;
    }

    setIsGoogleLoading(true);
    try {
      const settingsRes = await fetch(`${supabaseUrl}/auth/v1/settings`, {
        headers: {apikey: supabaseAnonKey},
      });
      if (settingsRes.ok) {
        const settings = (await settingsRes.json()) as {
          external?: {google?: boolean};
        };
        if (settings.external?.google === false) {
          setErrorMessage(
            'Google sign-in is not enabled in your Supabase project yet. Enable it under Authentication → Providers → Google.',
          );
          return;
        }
      }

      const {data, error} = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
          queryParams: {prompt: 'select_account'},
          skipBrowserRedirect: true,
        },
      });

      if (error || !data?.url) {
        setErrorMessage(
          error?.message ?? 'Unable to start Google sign-in right now.',
        );
        return;
      }

      const isEmbedded = (() => {
        try {
          return window.self !== window.top;
        } catch {
          return true;
        }
      })();

      if (isEmbedded) {
        setGoogleAuthUrl(data.url);
        setInfoMessage(
          'Click "Open Google Sign-In" below to continue in a new tab.',
        );
      } else {
        window.location.assign(data.url);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to connect to Google sign-in right now.',
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleEmailSignIn = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);
    setGoogleAuthUrl(null);

    if (!supabase || !isSupabaseConfigured) {
      setErrorMessage(
        'Supabase environment variables are not configured yet.',
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMessage('Enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const {error} = await supabase.auth.signInWithOtp({
        email: trimmedEmail,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) {
        setErrorMessage(error.message);
      } else {
        setInfoMessage(
          `Sign-in link sent to ${trimmedEmail}. Check your inbox to finish signing in.`,
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070b]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-xl border border-[#d5a84f]/50 bg-[#12161f] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#2a3140] bg-[#0e1219] text-[#d0d4dc] transition-colors hover:border-[#d5a84f] hover:text-[#f4f3ef]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium tracking-[0.16em] text-[#d5a84f] uppercase">
          Collector Account
        </p>
        <h2
          id="auth-modal-title"
          className="mt-2 font-display text-3xl font-semibold text-[#f4f3ef]"
        >
          Sign In to AUTOVERSE
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#a5aab5]">
          Sign in to sync your saved shortlist and feedback history.
        </p>

        <button
          type="button"
          onClick={() => void handleGoogleSignIn()}
          disabled={isGoogleLoading || isSubmitting}
          className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border border-[#2a3140] bg-[#f4f3ef] px-4 py-3 text-xs font-semibold text-[#11151d] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
          >
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>
            {isGoogleLoading ? 'Connecting to Google...' : 'Sign in with Google'}
          </span>
        </button>

        {googleAuthUrl && (
          <a
            href={googleAuthUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-md border border-[#d5a84f]/70 bg-[#d5a84f]/15 px-4 py-2.5 text-xs font-semibold text-[#f4f3ef] transition-colors hover:bg-[#d5a84f] hover:text-[#090b10]"
          >
            <span>Open Google Sign-In</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#252c3a]" />
          <span className="text-[11px] font-medium tracking-wider text-[#8c92a0] uppercase">
            or with email
          </span>
          <div className="h-px flex-1 bg-[#252c3a]" />
        </div>

        <form onSubmit={handleEmailSignIn} className="space-y-4">
          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-[#d0d4dc]"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="collector@domain.com"
              className="mt-1.5 w-full rounded-md border border-[#252c3a] bg-[#0d1118] px-3.5 py-2.5 text-sm text-[#f4f3ef] placeholder-[#6e7482] focus:border-[#d5a84f] focus:outline-none"
            />
          </div>

          {errorMessage && (
            <p className="rounded-md border border-red-500/40 bg-red-950/30 px-3 py-2 text-xs leading-relaxed text-red-200">
              {errorMessage}
            </p>
          )}

          {infoMessage && (
            <p className="rounded-md border border-[#d5a84f]/40 bg-[#d5a84f]/10 px-3 py-2 text-xs leading-relaxed text-[#f4f3ef]">
              {infoMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isGoogleLoading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#d5a84f] px-5 py-3 text-xs font-semibold tracking-wide text-[#090b10] transition-colors hover:bg-[#e1ba68] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>
              {isSubmitting ? 'Sending link...' : 'Sign in with Email'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
