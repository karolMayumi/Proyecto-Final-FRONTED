'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const roles = [
  { key: 'administrador', label: 'Administrador', email: 'admin@test.com' },
  { key: 'estudiante', label: 'Estudiante', email: 'estudiante@test.com' },
  { key: 'supervisor', label: 'Supervisor', email: 'supervisor@test.com' },
  { key: 'encargado', label: 'Encargado', email: 'encargado@test.com' },
];

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const seleccionarRol = (e: string) => {
    const role = roles.find(r => r.key === e);
    if (role) setEmail(role.email);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) { setError('Correo y contraseña requeridos'); return; }
    setLoading(true); setError('');
    try {
      await login(email, password);
      router.push('/');
    } catch (e: any) {
      setError(e.message || 'Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">Iniciar Sesión</h1>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Rol</label>
            <select className="form-select" value={roles.find(r => r.email === email)?.key || ''} onChange={e => seleccionarRol(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              {roles.map(r => <option key={r.key} value={r.key}>{r.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Correo electrónico</label>
            <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com" required autoFocus />
          </div>
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-input" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}
