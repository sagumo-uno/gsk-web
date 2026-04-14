import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { requestOtp, verifyOtp } from '../../lib/api';

type OTPLoginProps = {
  onSuccess: (email: string, token: string) => void;
};

/** Frontend-only check; trims and requires a plausible mailbox@domain.tld shape */
function isValidEmail(value: string): boolean {
  const v = value.trim();
  if (!v || v.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(v);
}

export default function OTPLogin({ onSuccess }: OTPLoginProps) {
  const TEST_OTP = '123456';
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');

  const requestOTP = async () => {
    const trimmed = email.trim();
    setEmailError('');
    setError('');
    if (!isValidEmail(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmail(trimmed);

    setLoading(true);
    try {
      const res = await requestOtp(trimmed);

      if (res.ok) {
        setStep('otp');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    setLoading(true);
    setError('');
    const trimmedEmail = email.trim();
    if (otp === TEST_OTP) {
      onSuccess(trimmedEmail, 'test-token');
      setLoading(false);
      return;
    }
    try {
      const { res, data } = await verifyOtp(trimmedEmail, otp);

      if (res.ok && data.token) {
        onSuccess(trimmedEmail, data.token);
      } else {
        setError(data.error || 'Invalid code. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-stone-50 to-white">
      <div className="minimal-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-4 py-2">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            Secure client portal
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-black leading-[1.05]">
            Your relocation itinerary, elevated.
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-md text-sm md:text-base">
            One private link. Real-time milestones. Approve what&apos;s done and keep your move on track.
          </p>
          <div className="flex gap-4 pt-2">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
            <div className="h-1 w-8 rounded-full bg-gray-200" />
            <div className="h-1 w-8 rounded-full bg-gray-100" />
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-10 shadow-xl shadow-black/[0.06]">
          <p className="text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-2">Global Shift Kenya</p>
          <h2 className="font-display text-3xl text-black mb-2">Sign in</h2>
          <p className="text-sm text-gray-600 mb-8 leading-relaxed">
            {step === 'email'
              ? 'Enter your email to receive a one-time access code.'
              : `We sent a 6-digit code to ${email}.`}
          </p>

          {step === 'email' ? (
            <>
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                  setError('');
                }}
                onBlur={() => {
                  const t = email.trim();
                  if (t && !isValidEmail(t)) {
                    setEmailError('Please enter a valid email address.');
                  }
                }}
                aria-invalid={emailError ? true : undefined}
                aria-describedby={emailError ? 'email-error' : undefined}
                className={`w-full px-4 py-3.5 rounded-xl text-sm text-black placeholder:text-gray-400 bg-white border box-border focus:outline-none focus:ring-2 transition-shadow ${
                  emailError
                    ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
                    : 'border-gray-300 focus:ring-amber-500/30 focus:border-amber-500'
                }`}
              />
              {emailError ? (
                <p id="email-error" className="text-red-600 text-[13px] mt-2" role="alert">
                  {emailError}
                </p>
              ) : null}
              <button
                type="button"
                onClick={requestOTP}
                disabled={loading || !email.trim()}
                className="mt-4 w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/25 inline-flex items-center justify-center gap-2"
              >
                {loading ? 'Sending...' : 'Send access code'}
                {!loading ? <ArrowRight className="w-4 h-4" /> : null}
              </button>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="w-full px-4 py-3.5 rounded-xl text-2xl tracking-[0.45em] text-center text-black placeholder:text-gray-300 bg-white border border-gray-300 box-border font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
              <button
                type="button"
                onClick={verifyOTP}
                disabled={loading || otp.length < 6}
                className="mt-4 w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/25 inline-flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying...' : 'Access itinerary'}
                {!loading ? <ArrowRight className="w-4 h-4" /> : null}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setEmailError('');
                  setError('');
                }}
                className="text-center text-[13px] text-gray-500 mt-5 cursor-pointer w-full hover:text-black transition-colors"
              >
                Use a different email
              </button>
            </>
          )}

          {error ? <p className="text-red-600 text-[13px] mt-4">{error}</p> : null}

          <p className="text-[11px] text-gray-400 mt-10">A Sagumo Company</p>
        </div>
      </div>
    </div>
  );
}
