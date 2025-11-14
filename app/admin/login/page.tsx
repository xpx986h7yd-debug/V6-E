
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (password === 'nightvision2025') {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin');
    } else {
      alert('Mot de passe incorrect');
    }
  };

  return (
    <main className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Connexion Admin</h1>
      <input
        type="password"
        placeholder="Mot de passe"
        className="border px-4 py-2 rounded mb-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleLogin}
        className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
      >
        Se connecter
      </button>
    </main>
  );
}
