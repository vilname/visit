import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../../components/AuthForm/AuthForm';
import { login } from '../../services/authService';
import { validateField } from '../../utils/authValidation';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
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
      ['email', 'password'].forEach((name) => {
        const val = name === 'email' ? email : password;
        const err = validateField(name, val);
        if (err) fieldErrors[name] = err;
      });
      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        return;
      }
      setIsLoading(true);
      try {
        const { token } = await login(email, password);
        localStorage.setItem('token', token);
        navigate('/');
      } catch (err) {
        setServerError(err.message || 'Не удалось войти');
      } finally {
        setIsLoading(false);
      }
    },
    [email, password, navigate]
  );

  const fields = useMemo(
    () => [
      {
        name: 'email',
        label: 'Имя пользователя',
        type: 'text',
        placeholder: 'ivan_ivanov',
        value: email,
        onChange: handleChange('email', setEmail),
        error: errors.email,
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
    [email, password, errors, handleChange]
  );

  return (
    <div className="w-full px-6">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
            <AuthForm
                fields={fields}
                onSubmit={handleSubmit}
                title="Вход"
                submitLabel="Войти"
                isLoading={isLoading}
                error={serverError}
            />

            <p className="text-sm text-gray-500 text-center mt-4">
                Нет аккаунта?{' '}
                <Link to="/register"
                                 className="text-blue-500 font-semibold hover:text-blue-600 hover:underline transition-colors">Зарегистрироваться</Link>
            </p>
        </div>
    </div>
  );
}
