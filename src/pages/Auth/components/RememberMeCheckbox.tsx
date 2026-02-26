// RememberMeCheckbox.tsx
import React from 'react';

interface RememberMeCheckboxProps {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RememberMeCheckbox: React.FC<RememberMeCheckboxProps> = ({ checked, onChange }) => (
  <div className="flex items-center">
    <input
      id="remember-me"
      name="remember-me"
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
    />
    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 select-none">
      Recordar mi email
    </label>
  </div>
);

export default RememberMeCheckbox;