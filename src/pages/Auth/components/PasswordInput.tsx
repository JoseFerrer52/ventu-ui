// PasswordInput.tsx
import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  autoComplete?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ 
    id, label, value, onChange, placeholder, autoComplete = 'current-password' 
}) => {
  // Estado local para manejar si la contraseña está visible o no
  const [showPassword, setShowPassword] = useState(false);
  
  const toggleVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          name={id}
          // Cambia el tipo entre 'password' y 'text'
          type={showPassword ? 'text' : 'password'} 
          autoComplete={autoComplete}
          required
          value={value}
          onChange={onChange}
          className="block w-full pr-10 pl-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={toggleVisibility}
          className="absolute cursor-pointer inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out"
          aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
          {/* Renderiza el ícono según el estado de showPassword */}
          {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;