export const EMAIL_MAX = 50;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 100;

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEXP = /^(?=.*[0-9])(?=.*[a-zA-Z]).+$/;

export function validateField(name, value) {
  switch (name) {
    case 'email': {
      if (!value) return 'Email обязателен';
      if (value.length > EMAIL_MAX) return `Максимум ${EMAIL_MAX} символов`;
      if (!EMAIL_REGEXP.test(value)) return 'Некорректный формат email';
      return '';
    }
    case 'password': {
      if (!value) return 'Пароль обязателен';
      if (value.length < PASSWORD_MIN || value.length > PASSWORD_MAX)
        return `От ${PASSWORD_MIN} до ${PASSWORD_MAX} символов`;
      if (!PASSWORD_REGEXP.test(value))
        return 'Должна быть буква и цифра';
      return '';
    }
    default:
      return '';
  }
}