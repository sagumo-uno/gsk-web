import { useState } from 'react';

export type OTPLoginProps = {
  onSuccess: (email: string, token: string) => void;
};

export default function OTPLogin({ onSuccess }: OTPLoginProps) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const requestOTP = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/otp/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) setStep('otp');
      else setError('Something went wrong. Please try again.');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; token?: string };
      if (res.ok && data.token) {
        onSuccess(email, data.token);
        return;
      }
      setError(data.error || 'Invalid code. Please try again.');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">Global Shift Kenya</p>
        <h1 className="font-display text-2xl font-bold text-black mb-2">Your Relocation Itinerary</h1>
        <p className="text-sm text-gray-600 mb-8 leading-relaxed">
          {step === 'email'
            ? 'Enter your email address to receive your access code.'
            : `We sent a 6 digit code to ${email}. Enter it below.`}
        </p>

        {step === 'email' ? (
          <div className="space-y-4">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-3 text-sm border-2 border-gray-200 rounded-lg outline-none focus:border-black transition-colors"
              autoComplete="email"
            />
            <button
              type="button"
              onClick={requestOTP}
              disabled={loading || !email.trim()}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-black text-white hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Sending...' : 'Send Access Code'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              className="w-full px-3 py-3 text-2xl tracking-[0.5em] text-center border-2 border-gray-200 rounded-lg outline-none focus:border-black transition-colors font-mono"
              autoComplete="one-time-code"
            />
            <button
              type="button"
              onClick={verifyOTP}
              disabled={loading || otp.length < 6}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-black text-white hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Verifying...' : 'Access Itinerary'}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep('email');
                setOtp('');
                setError('');
              }}
              className="w-full text-center text-sm text-gray-500 hover:text-black transition-colors"
            >
              Use a different email
            </button>
          </div>
        )}

        {error ? <p className="text-red-600 text-sm mt-4">{error}</p> : null}

        <p className="text-xs text-gray-400 mt-12">A Sagumo Company</p>
      </div>
    </div>
  );
}
