'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { carpetasApi, Carpeta } from '@/lib/api';

export default function CarpetasList() {
  const [carpetas, setCarpetas] = useState<Carpeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await carpetasApi.listar();
      setCarpetas(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar las carpetas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id_carpeta: number) => {
    if (!confirm('¿Está seguro de eliminar esta carpeta?')) return;
    try {
      await carpetasApi.eliminar(id_carpeta);
      setCarpetas(carpetas.filter((c) => c.id_carpeta !== id_carpeta));
    } catch {
      setError('Error al eliminar la carpeta');
    }
  };

  if (loading) return <div className="loading">Cargando carpetas...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Carpetas</h1>
        <Link href="/carpetas/create" className="btn btn-primary">Nueva Carpeta</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {carpetas.length === 0 ? (
        <div className="card"><div className="empty">No hay carpetas registradas.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Documento ID</th>
                  <th>Supervisor ID</th>
                  <th>Horas Acum.</th>
                  <th>Horas Req.</th>
                  <th>Inicio Prácticas</th>
                  <th>Fin Prácticas</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {carpetas.map((c) => (
                  <tr key={c.id_carpeta}>
                    <td>{c.id_carpeta}</td>
                    <td>{c.id_documento ?? '-'}</td>
                    <td>{c.id_supervisor ?? '-'}</td>
                    <td>{c.horas_acumuladas}</td>
                    <td>{c.horas_requeridas}</td>
                    <td>{c.fecha_inicio_practicas || '-'}</td>
                    <td>{c.fecha_fin_practicas || '-'}</td>
                    <td>
                      <span className={`badge ${c.estado_general === 'activo' ? 'badge-active' : 'badge-inactive'}`}>
                        {c.estado_general === 'activo' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <Link href={`/carpetas/${c.id_carpeta}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(c.id_carpeta!)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
