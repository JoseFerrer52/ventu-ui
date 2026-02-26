// LoginFormContainer.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginView from './LoginView';
// Asumo que tu HttpHandler tiene métodos como .post(endpoint, body, options)
import HttpHandler from '../../../helpers/httpHandler';

// Importa tipos de eventos de React (si no están ya en un archivo 'types')
type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;
type FormSubmitEvent = React.FormEvent<HTMLFormElement>;
type CheckboxChangeEvent = React.ChangeEvent<HTMLInputElement>;


const LOCAL_STORAGE_EMAIL_KEY: string = 'vmb_remember_email';
const LOCAL_STORAGE_PASSWORD_KEY: string = 'vmb_remember_password';
const LOCAL_STORAGE_USER_ID: string = 'user_id';
const LOCAL_STORAGE_BUSINESS_ID: string = 'business_id';
// URL de la función de Supabase para el login/autenticación
const AUTH_ENDPOINT: string = "http://localhost:3000/api/login/signin"; 
// ^ Asumo que has cambiado el endpoint a algo más lógico para el login

const LoginFormContainer: React.FC = () => {
    // --- Estados ---
    const initialEmail: string = localStorage.getItem(LOCAL_STORAGE_EMAIL_KEY) || '';
    const initialPasword: string = localStorage.getItem(LOCAL_STORAGE_PASSWORD_KEY) || '';
    const [email, setEmail] = useState<string>(initialEmail);
    const [password, setPassword] = useState<string>(initialPasword);
    const [rememberMe, setRememberMe] = useState<boolean>(!!initialEmail); 
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    // Usado para deshabilitar el botón y mostrar feedback
    
    const navigate = useNavigate() 
    

    // --- 1. Manejadores de Estado ---
    const handleChange = (e: InputChangeEvent) => {
        const { id, value } = e.target;
        if (id === 'email') {
            setEmail(value);
        } else if (id === 'password') {
            setPassword(value);
        }
    };

    const handleRememberMeChange = (e: CheckboxChangeEvent) => {
        setRememberMe(e.target.checked);
    };

    // --- 2. Lógica de Autenticación Asíncrona ---
    const loginUser = async () => {
        setLoading(true);
        setError('');

        const loginData = {
            userEmail: email,
            userPassword: password,
        };

        const options = {
            method: "POST" as const, // El login debe ser POST
            headers: {
                "Content-Type": "application/json",
                // Si la función de Supabase requiere una API Key, la añadirías aquí:
                // "Authorization": "Bearer YOUR_SUPABASE_API_KEY", 
            },
            body: loginData, // Enviar email y password en el cuerpo
        };

        try {
            // Asumo que HttpHandler.post maneja fetch y devuelve { data, error }
            
            const response = await HttpHandler.post(AUTH_ENDPOINT, options);
            console.log("data-response", response.data.object[0].registerBusiness);
            
            // Verifica si la respuesta contiene un error del servidor o del helper
            if (response.error || !response.data) {
                // Supabase a menudo devuelve errores bajo 'error' o un mensaje en el cuerpo
                const errorMessage = typeof response.error === "string" 
                    ? response.error 
                    : "Credenciales inválidas o error de conexión.";
                
                throw new Error(errorMessage);
            }
            if(response.data.object[0].registerBusiness === false){
                alert("debe registrar tu negocio")
            }
            if(response.data){

                localStorage.setItem(LOCAL_STORAGE_USER_ID, response.data.object[0].userId );
                localStorage.setItem(LOCAL_STORAGE_BUSINESS_ID, response.data.object[0].userBusinessId)
                navigate('/main/home');
            }

            
            // 3. Persistencia de datos (LocalStorage)
            if (rememberMe) {
                localStorage.setItem(LOCAL_STORAGE_EMAIL_KEY, email);
                localStorage.setItem(LOCAL_STORAGE_PASSWORD_KEY, password);
            } else {
                localStorage.removeItem(LOCAL_STORAGE_EMAIL_KEY);
            }
            
            // NOTA: Típicamente, aquí guardarías el token JWT del servidor
            // localStorage.setItem('auth_token', response.data.token);
            
            alert('¡Bienvenido al software de Gestión de Ventas!');
            
        } catch (err) {
            // Captura errores de red o errores lanzados por la validación/servidor
            const errorMessage = err instanceof Error ? err.message : "Error desconocido durante el inicio de sesión.";
            setError(errorMessage);
            console.error("Error de login:", err);
            
        } finally {
            setLoading(false);
        }
    };


    // --- 4. Manejador de Envío de Formulario ---
    const handleSubmit = (e: FormSubmitEvent) => {
        e.preventDefault();
        setError('');
        
        if (!email || !password) {
            setError('Por favor, ingresa tu email y contraseña.');
            return;
        }

        // Llamar a la función asíncrona de autenticación
        loginUser(); 
    };

    // --- Renderizado ---
    return (
        <LoginView
            email={email}
            password={password}
            rememberMe={rememberMe}
            error={error}
            loading={loading} // ¡Añadir prop de loading a LoginView!
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleRememberMeChange={handleRememberMeChange}
        />
    );
};

export default LoginFormContainer;