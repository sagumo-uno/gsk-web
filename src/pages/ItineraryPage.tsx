import { useState } from 'react';
import OTPLogin from '../components/itinerary/OTPLogin';
import ItineraryView from '../components/itinerary/ItineraryView';

export default function ItineraryPage() {
  const [session, setSession] = useState<{ email: string; token: string } | null>(null);

  const handleSuccess = (email: string, token: string) => {
    setSession({ email, token });
  };

  if (!session) return <OTPLogin onSuccess={handleSuccess} />;
  return (
    <ItineraryView
      email={session.email}
      token={session.token}
      onSessionExpired={() => setSession(null)}
    />
  );
}
