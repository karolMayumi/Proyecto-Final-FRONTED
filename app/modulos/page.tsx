'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { modulosApi, Modulo } from '@/lib/api';

export default function ModulosList() {
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargarModulos = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await modulosApi.listar();
      setModulos(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar los módulos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargarModulos(); }, []);

  const eliminar = async (id_modulo: number) => {
    if (!confirm('¿Está seguro de eliminar este módulo?')) return;
    try {
      await modulosApi.eliminar(id_modulo);
      setModulos(modulos.filter((m) => m.id_modulo !== id_modulo));
    } catch {
      setError('Error al eliminar el módulo');
    }
  };

  if (loading) return <div className="loading">Cargando módulos...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Módulos</h1>
        <Link href="/modulos/create" className="btn btn-primary">Nuevo Módulo</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {modulos.length === 0 ? (
        <div className="card"><div className="empty">No hay módulos registrados.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Estudiante ID</th>
                  <th>N° Módulo</th>
                  <th>Nombre</th>
                  <th>Nota Final</th>
                  <th>Fecha Inicio</th>
                  <th>Fecha Fin</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {modulos.map((modulo) => (
                  <tr key={modulo.id_modulo}>
                    <td>{modulo.id_modulo}</td>
                    <td>{modulo.id_estudiante ?? '-'}</td>
                    <td>{modulo.numero_modulo}</td>
                    <td>{modulo.nombre_modulo}</td>
                    <td>{modulo.nota_final || '-'}</td>
                    <td>{modulo.fecha_inicio || '-'}</td>
                    <td>{modulo.fecha_fin || '-'}</td>
                    <td>
                      <span className={`badge ${modulo.estado === 'activo' ? 'badge-active' : 'badge-inactive'}`}>
                        {modulo.estado === 'activo' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <Link href={`/modulos/${modulo.id_modulo}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(modulo.id_modulo!)}>Eliminar</button>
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
