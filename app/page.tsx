'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';

const roleCards: Record<string, { label: string; href: string; desc: string }[]> = {
  administrador: [
    { label: 'Módulos', href: '/modulos', desc: 'Gestión de módulos del sistema.' },
    { label: 'Empresas', href: '/empresas', desc: 'Gestión de empresas registradas.' },
    { label: 'Estudiantes', href: '/estudiantes', desc: 'Gestión de estudiantes registrados.' },
    { label: 'Carpetas', href: '/carpetas', desc: 'Gestión de carpetas del sistema.' },
    { label: 'Supervisor', href: '/supervisor', desc: 'Gestión de supervisores.' },
    { label: 'Encargados', href: '/encargados', desc: 'Gestión de encargados de empresas.' },
    { label: 'Documentos', href: '/documentos', desc: 'Gestión de documentos.' },
  ],
  supervisor: [
    { label: 'Empresas', href: '/empresas', desc: 'Gestión de empresas.' },
    { label: 'Estudiantes', href: '/estudiantes', desc: 'Gestión de estudiantes.' },
    { label: 'Carpetas', href: '/carpetas', desc: 'Gestión de carpetas.' },
    { label: 'Encargados', href: '/encargados', desc: 'Gestión de encargados.' },
    { label: 'Documentos', href: '/documentos', desc: 'Gestión de documentos.' },
  ],
  encargado: [
    { label: 'Empresas', href: '/empresas', desc: 'Gestión de empresas.' },
    { label: 'Estudiantes', href: '/estudiantes', desc: 'Gestión de estudiantes.' },
    { label: 'Carpetas', href: '/carpetas', desc: 'Gestión de carpetas.' },
    { label: 'Documentos', href: '/documentos', desc: 'Gestión de documentos.' },
  ],
  estudiante: [
    { label: 'Empresas', href: '/empresas', desc: 'Consulta empresas.' },
    { label: 'Carpetas', href: '/carpetas', desc: 'Revisa tus carpetas.' },
    { label: 'Encargados', href: '/encargados', desc: 'Consulta encargados.' },
    { label: 'Documentos', href: '/documentos', desc: 'Sube y consulta documentos.' },
  ],
};

export default function Home() {
  const { user } = useAuth();
  const cards = roleCards[user?.role || ''] || roleCards.administrador;

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        Panel de {user?.role === 'administrador' ? 'Administrador' : user?.role === 'supervisor' ? 'Supervisor' : user?.role === 'encargado' ? 'Encargado' : 'Estudiante'}
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '0.5rem' }}>
        Bienvenido, {user?.name}. Seleccione un módulo para gestionar.
      </p>
      <div className="home-cards">
        {cards.map(c => (
          <div className="home-card" key={c.href}>
            <h2>{c.label}</h2>
            <p>{c.desc}</p>
            <Link href={c.href} className="btn btn-primary">Ir a {c.label}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
