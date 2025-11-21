const BASE = (import.meta.env.VITE_API_BASE as string) || 'http://localhost:4000/api';

type AuthResponse = {
  token: string;
  user: { id: string; email: string; name: string };
};

export async function apiRegister(payload: { email: string; password: string; name: string }) {
  const res = await fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw res;
  return (await res.json()) as AuthResponse;
}

export async function apiLogin(payload: { email: string; password: string }) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw res;
  return (await res.json()) as AuthResponse;
}

export default { apiRegister, apiLogin };
