const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export async function register(username, password) {
  const response = await fetch(`${API_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    const data = await response.text();
    throw new Error(data || 'Ошибка регистрации');
  }
}

export async function login(username, password) {
  const response = await fetch(`${API_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    const data = await response.text();
    throw new Error(data || 'Ошибка входа');
  }
  return response.json();
}
