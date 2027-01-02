const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function register(email, password) {
  const response = await fetch(`${API_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const data = await response.text();
    throw new Error(data || 'Ошибка регистрации');
  }
}

export async function login(email, password) {
  const response = await fetch(`${API_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const data = await response.text();
    throw new Error(data || 'Ошибка входа');
  }
  return response.json();
}
