'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AuthProvider, useAuth } from '@/lib/auth';

const roleLinks: Record<string, { label: string; href: string }[]> = {
  administrador: [
    { label: 'Módulos', href: '/modulos' },
    { label: 'Empresas', href: '/empresas' },
    { label: 'Estudiantes', href: '/estudiantes' },
    { label: 'Carpetas', href: '/carpetas' },
    { label: 'Supervisor', href: '/supervisor' },
    { label: 'Encargados', href: '/encargados' },
    { label: 'Documentos', href: '/documentos' },
  ],
  supervisor: [
    { label: 'Empresas', href: '/empresas' },
    { label: 'Estudiantes', href: '/estudiantes' },
    { label: 'Carpetas', href: '/carpetas' },
    { label: 'Encargados', href: '/encargados' },
    { label: 'Documentos', href: '/documentos' },
  ],
  encargado: [
    { label: 'Empresas', href: '/empresas' },
    { label: 'Estudiantes', href: '/estudiantes' },
    { label: 'Carpetas', href: '/carpetas' },
    { label: 'Documentos', href: '/documentos' },
  ],
  estudiante: [
    { label: 'Empresas', href: '/empresas' },
    { label: 'Carpetas', href: '/carpetas' },
    { label: 'Encargados', href: '/encargados' },
    { label: 'Documentos', href: '/documentos' },
  ],
};

function InnerLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();

  if (pathname === '/login') return <>{children}</>;

  if (loading) return <div className="loading">Cargando...</div>;

  if (!user) {
    if (typeof window !== 'undefined') window.location.href = '/login';
    return <div className="loading">Redirigiendo...</div>;
  }

  const links = roleLinks[user.role] || roleLinks.administrador;

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="header-brand">Sistema Gestión</Link>
          <nav className="header-nav">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? 'active' : ''}>{l.label}</Link>
            ))}
          </nav>
          <div className="header-right">
            <span className="header-user">{user.name} ({user.role})</span>
            <button className="btn btn-outline btn-sm" onClick={logout}>Salir</button>
          </div>
        </div>
      </header>
      <main className="main">{children}</main>
    </>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <InnerLayout>{children}</InnerLayout>
    </AuthProvider>
  );
}
