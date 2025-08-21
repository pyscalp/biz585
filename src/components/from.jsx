// src/components/FormField.jsx
import React from 'react';

/**
 * Reusable FormField component for input and textarea elements, integrated with React Hook Form.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the form field.
 * @param {string} props.name - The name attribute for the input/textarea.
 * @param {string} [props.type='text'] - The type of input (e.g., 'text', 'email', 'password').
 * @param {boolean} [props.textarea=false] - If true, renders a textarea instead of an input.
 * @param {object} props.register - The register function from React Hook Form.
 * @param {object} [props.errors] - The errors object from React Hook Form.
 * @param {string} [props.placeholder=''] - Placeholder text for the input.
 * @param {string} [props.className=''] - Additional CSS classes for the container div.
 */
function FormField({ label, name, type = 'text', textarea = false, register, errors, placeholder = '', className = '' }) {
  const inputClasses = `w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
    errors && errors[name] ? 'border-red-500' : ''
  }`;

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          {...register(name)}
          rows="4"
          className={inputClasses}
          placeholder={placeholder}
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          className={inputClasses}
          placeholder={placeholder}
        />
      )}
      {errors && errors[name] && (
        <p className="mt-1 text-sm text-red-500">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;