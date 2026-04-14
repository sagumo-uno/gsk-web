const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '/api';

function authHeaders(token: string | null | undefined): HeadersInit {
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

type OtpVerifyResponse = {
  success?: boolean;
  token?: string;
  email?: string;
  error?: string;
};

export async function requestOtp(email: string) {
  return fetch(`${API_BASE}/otp/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
}

export async function verifyOtp(email: string, otp: string): Promise<{ res: Response; data: OtpVerifyResponse }> {
  const res = await fetch(`${API_BASE}/otp/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
  });
  const data = (await res.json().catch(() => ({}))) as OtpVerifyResponse;
  return { res, data };
}

export async function getItineraryByEmail(email: string, token?: string | null) {
  return fetch(`${API_BASE}/itinerary/${encodeURIComponent(email)}`, {
    headers: { ...authHeaders(token) },
  });
}

export async function approveItineraryItem(itineraryId: string, itemId: string, token?: string | null) {
  return fetch(`${API_BASE}/itinerary/${itineraryId}/items/${itemId}/approve`, {
    method: 'PATCH',
    headers: { ...authHeaders(token) },
  });
}
