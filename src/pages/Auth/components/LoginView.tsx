// LoginView.tsx
import React from 'react';
import InputField from './InputField';
import PasswordInput from './PasswordInput'; // ¡Nuevo componente!
import RememberMeCheckbox from './RememberMeCheckbox';

// Mantienes la misma interfaz de props, ya que la lógica del toggle es local a PasswordInput.
interface LoginViewProps {
  email: string;
  password: string;
  rememberMe: boolean;
  error: string;
  loading: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  handleRememberMeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const LoginView: React.FC<LoginViewProps> = (props) => {
  const { 
    email, 
    password, 
    rememberMe, 
    error,
    loading,
    handleChange, 
    handleSubmit, 
    handleRememberMeChange 
  } = props;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 space-y-3">
        <h2 className="text-3xl font-extrabold text-indigo-600 text-center">
          Ventu
        </h2>
        <p className="text-center text-gray-600">
          Inicia sesión para acceder a tu panel.
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email (Usa el InputField genérico) */}
          <InputField
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="tu.email@negocio.com"
            autoComplete="email"
          />

          {/* Contraseña (¡Ahora usa el PasswordInput específico con el ojito!) */}
          <PasswordInput
            id="password"
            label="Contraseña"
            value={password}
            onChange={handleChange}
            placeholder="••••••••"
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between">
            {/* Checkbox */}
            <RememberMeCheckbox
              checked={rememberMe}
              onChange={handleRememberMeChange}
            />
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200" role="alert">
              {error}
            </div>
          )}

          {/* Botón de Submit */}
          <div>
<button
  type="submit"
  // Deshabilitar el botón si está cargando
  disabled={loading} // <-- APLICAR EL ESTADO DE CARGA
  className={`w-full flex justify-center py-2 px-4 border cursor-pointer border-transparent rounded-md shadow-sm text-sm font-medium text-white 
    ${loading 
        ? 'bg-indigo-400 cursor-not-allowed' // Estilo para cargando
        : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500' // Estilo normal
    } 
    focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-150 ease-in-out`}
>
  {/* Mostrar texto diferente o un spinner si está cargando */}
  {loading ? 'Iniciando Sesión...' : 'Iniciar Sesión'} 
</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginView;