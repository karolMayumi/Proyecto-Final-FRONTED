'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supervisoresApi, Supervisor } from '@/lib/api';

export default function SupervisorList() {
  const [supervisores, setSupervisores] = useState<Supervisor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await supervisoresApi.listar();
      setSupervisores(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar los supervisores');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id_supervisor: number) => {
    if (!confirm('¿Está seguro de eliminar este supervisor?')) return;
    try {
      await supervisoresApi.eliminar(id_supervisor);
      setSupervisores(supervisores.filter((s) => s.id_supervisor !== id_supervisor));
    } catch {
      setError('Error al eliminar el supervisor');
    }
  };

  if (loading) return <div className="loading">Cargando supervisores...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Supervisores</h1>
        <Link href="/supervisor/create" className="btn btn-primary">Nuevo Supervisor</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {supervisores.length === 0 ? (
        <div className="card"><div className="empty">No hay supervisores registrados.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Código Docente</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {supervisores.map((s) => (
                  <tr key={s.id_supervisor}>
                    <td>{s.id_supervisor}</td>
                    <td>{s.nombres}</td>
                    <td>{s.apellidos}</td>
                    <td>{s.correo || '-'}</td>
                    <td>{s.telefono || '-'}</td>
                    <td>{s.codigo_docente || '-'}</td>
                    <td>
                      <span className={`badge ${s.activo === 1 ? 'badge-active' : 'badge-inactive'}`}>
                        {s.activo === 1 ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <Link href={`/supervisor/${s.id_supervisor}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(s.id_supervisor!)}>Eliminar</button>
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
