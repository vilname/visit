import React, { useId } from 'react';
import './AuthForm.css';

export default function AuthForm({ fields, onSubmit, title, submitLabel, isLoading, error }) {
  const idPrefix = useId();

  return (
    <form className="auth-form" onSubmit={onSubmit} noValidate>
      <h2 className="auth-form__title">{title}</h2>

      {error && <div className="auth-form__error">{error}</div>}

      {fields.map((field) => {
        const inputId = `${idPrefix}-${field.name}`;
        return (
          <div className="auth-form__field" key={field.name}>
            <label htmlFor={inputId} className="auth-form__label">
              {field.label}
            </label>
            <input
              id={inputId}
              type={field.type}
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              placeholder={field.placeholder}
              className="auth-form__input"
              disabled={isLoading}
              required
            />
            {field.error && (
              <span className="auth-form__field-error">{field.error}</span>
            )}
          </div>
        );
      })}

      <button type="submit" className="auth-form__submit" disabled={isLoading}>
        {isLoading ? 'Подождите…' : submitLabel}
      </button>
    </form>
  );
}
