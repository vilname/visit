import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../../components/AuthForm/AuthForm';
import { login } from '../../services/authService';

const USERNAME_MIN = 3;
const USERNAME_MAX = 50;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 100;
const USERNAME_REGEXP = /^[a-zA-Z0-9_]+$/;
const PASSWORD_REGEXP = /^(?=.*[0-9])(?=.*[a-zA-Z]).+$/;

function validateField(name, value) {
  switch (name) {
    case 'username': {
      if (!value) return 'Имя пользователя обязательно';
      if (value.length < USERNAME_MIN || value.length > USERNAME_MAX)
        return `От ${USERNAME_MIN} до ${USERNAME_MAX} символов`;
      if (!USERNAME_REGEXP.test(value))
        return 'Только буквы, цифры и подчёркивание';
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

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = useCallback((name, setter) => (e) => {
    setter(e.target.value);
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const fieldErrors = {};
      ['username', 'password'].forEach((name) => {
        const val = name === 'username' ? username : password;
        const err = validateField(name, val);
        if (err) fieldErrors[name] = err;
      });
      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        return;
      }
      setIsLoading(true);
      try {
        const { token } = await login(username, password);
        localStorage.setItem('token', token);
        navigate('/lk');
      } catch (err) {
        setServerError(err.message || 'Не удалось войти');
      } finally {
        setIsLoading(false);
      }
    },
    [username, password, navigate]
  );

  const fields = useMemo(
    () => [
      {
        name: 'username',
        label: 'Имя пользователя',
        type: 'text',
        placeholder: 'ivan_ivanov',
        value: username,
        onChange: handleChange('username', setUsername),
        error: errors.username,
      },
      {
        name: 'password',
        label: 'Пароль',
        type: 'password',
        placeholder: '••••••••',
        value: password,
        onChange: handleChange('password', setPassword),
        error: errors.password,
      },
    ],
    [username, password, errors, handleChange]
  );

  return (
    <div className="auth-page">
      <div className="auth-page__card">
        <AuthForm
          fields={fields}
          onSubmit={handleSubmit}
          title="Вход"
          submitLabel="Войти"
          isLoading={isLoading}
          error={serverError}
        />
        <p className="auth-page__switch">
          Нет аккаунта?{' '}
          <Link to="/register" className="auth-page__switch-link">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
}
