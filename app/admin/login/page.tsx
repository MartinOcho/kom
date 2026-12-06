'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card } from '@/components/ui';

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });

      const json = await response.json();

      if (!response.ok) {
        setError(json?.error || 'Mot de passe incorrect.');
        setLoading(false);
        return;
      }

      router.push('/admin/projects');
      router.refresh();
    } catch {
      setError('Impossible de se connecter pour le moment.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <Card className="w-full max-w-md">
        <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Administration</p>
        <h1 className="text-3xl font-bold mb-5">Connexion admin</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-identifier" className="block text-sm font-medium mb-2">E-mail ou identifiant</label>
            <input
              id="admin-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
              required
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium mb-2">Mot de passe</label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
              placeholder="Votre mot de passe"
              required
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-100 px-4 py-3 text-sm text-red-800">{error}</div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
