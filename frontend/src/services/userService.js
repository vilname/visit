const API_URL = import.meta.env.VITE_API_URL

export async function getProfile(token) {

    const response = await fetch(`${API_URL}/api/v1/lk/profile`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Ошибка загрузки профиля');
    }

    return response.json();
}