'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { estudiantesApi, Estudiante } from '@/lib/api';

export default function EstudiantesList() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await estudiantesApi.listar();
      setEstudiantes(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar los estudiantes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id_estudiante: number) => {
    if (!confirm('¿Está seguro de eliminar este estudiante?')) return;
    try {
      await estudiantesApi.eliminar(id_estudiante);
      setEstudiantes(estudiantes.filter((e) => e.id_estudiante !== id_estudiante));
    } catch {
      setError('Error al eliminar el estudiante');
    }
  };

  if (loading) return <div className="loading">Cargando estudiantes...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Estudiantes</h1>
        <Link href="/estudiantes/create" className="btn btn-primary">Nuevo Estudiante</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {estudiantes.length === 0 ? (
        <div className="card"><div className="empty">No hay estudiantes registrados.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Código</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>DNI</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {estudiantes.map((e) => (
                  <tr key={e.id_estudiante}>
                    <td>{e.id_estudiante}</td>
                    <td>{e.codigo_estudiante}</td>
                    <td>{e.nombres}</td>
                    <td>{e.apellidos}</td>
                    <td>{e.correo || '-'}</td>
                    <td>{e.telefono || '-'}</td>
                    <td>{e.dni || '-'}</td>
                    <td>
                      <span className={`badge ${e.estado === 'activo' ? 'badge-active' : 'badge-inactive'}`}>
                        {e.estado === 'activo' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <Link href={`/estudiantes/${e.id_estudiante}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(e.id_estudiante!)}>Eliminar</button>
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
