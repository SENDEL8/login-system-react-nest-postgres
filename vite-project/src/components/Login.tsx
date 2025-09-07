import React, { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import api from '../api/api';

export default function Login() {
  const login = useAuthStore((s: any) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      const { access_token } = res.data;
      if (access_token) {
        // Decodificar el JWT para obtener datos y roles
        const payload = JSON.parse(atob(access_token.split('.')[1]));
        login(
          {
            id: payload.sub,
            name: payload.email,
            email: payload.email,
          },
          access_token,
          payload.roles || []
        );
      } else {
        setError('Credenciales incorrectas');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Credenciales incorrectas o error de conexión'
      );
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-400 animate-gradient-x">
      <form
        className="bg-white/90 p-10 rounded-2xl shadow-2xl w-96 flex flex-col gap-4 border border-gray-200 backdrop-blur-lg animate-fade-in"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col items-center mb-2">
          <img src="https://img.icons8.com/fluency/96/000000/tourist.png" alt="Logo" className="mb-2 animate-bounce" />
          <h2 className="text-3xl font-extrabold mb-2 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-pink-500">Agencia de Tours</h2>
        </div>
        <input
          type="email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-red-500 mb-2 text-center animate-shake">{error}</div>}
        <button
          type="submit"
          className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-pink-500 text-white font-bold rounded-lg hover:scale-105 transition-transform shadow-lg"
          disabled={loading}
        >
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <style>{`
        @keyframes gradient-x {
          0%, 100% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 1s ease; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.4s; }
      `}</style>
    </div>
  );
}
