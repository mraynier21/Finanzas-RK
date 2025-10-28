
import React, { useState } from 'react';

interface LoginProps {
    onLoginSuccess: () => void;
}

const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12m15 0a2.25 2.25 0 0 1 2.25 2.25m0 0a2.25 2.25 0 0 1-2.25 2.25m-15 0a2.25 2.25 0 0 1-2.25-2.25m0 0A2.25 2.25 0 0 1 5.25 12M3 12m0 0a2.25 2.25 0 0 0 2.25 2.25" />
    </svg>
);


const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!username || !password) {
            setError('El usuario y la contraseña no pueden estar vacíos.');
            return;
        }
        // This is a simulated login. In a real app, you would have
        // an API call here to authenticate the user.
        setError('');
        onLoginSuccess();
    };

    return (
        <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full mx-auto">
                <div className="flex flex-col items-center mb-6">
                    <WalletIcon className="w-12 h-12 text-primary" />
                    <h1 className="text-3xl font-bold text-text-primary mt-2">Finanzas Pro</h1>
                    <p className="text-text-secondary">Ingresa para administrar tus finanzas</p>
                </div>
                <div className="bg-surface p-8 rounded-xl shadow-lg">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-text-secondary">Usuario</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="mt-1 block w-full bg-background border border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="tu-usuario"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="mt-1 block w-full bg-background border border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="tu-contraseña"
                            />
                        </div>
                        {error && <p className="text-red-400 text-sm">{error}</p>}
                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary transition-colors"
                            >
                                Ingresar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
