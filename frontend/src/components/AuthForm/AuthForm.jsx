import React, { useId } from 'react';
import './AuthForm.css';

export default function AuthForm({ fields, onSubmit, title, submitLabel, isLoading, error }) {
  const idPrefix = useId();

  return (
      <form className="flex flex-col gap-4 w-full max-w-[380px] mx-auto" onSubmit={onSubmit} method="POST">
          <h2 className="text-2xl font-semibold text-center mb-2">{title}</h2>

          {error && <div className="auth-form__error">{error}</div>}

          {fields.map((field) => {
              const inputId = `${idPrefix}-${field.name}`;
              return (
                  <div className="flex flex-col gap-1" key={field.name}>
                      <label htmlFor={inputId} className="text-sm font-medium text-gray-500">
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
                          className="px-3 py-2.5 border border-gray-300 rounded-lg text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 bg-white text-gray-900"
                          disabled={isLoading}
                          required
                      />
                      {field.error && (
                          <span className="auth-form__field-error">{field.error}</span>
                      )}
                  </div>
              );
          })}

          <button
              className="py-3 border-none rounded-lg bg-blue-500 text-white text-base font-semibold cursor-pointer hover:bg-blue-600 transition-colors mt-2"
              disabled={isLoading}
              type="submit">
              {isLoading ? 'Подождите…' : submitLabel}
          </button>
      </form>
    );
}
