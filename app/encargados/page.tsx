'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { encargadosApi, Encargado } from '@/lib/api';

export default function EncargadosList() {
  const [encargados, setEncargados] = useState<Encargado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await encargadosApi.listar();
      setEncargados(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar los encargados');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id_encargado: number) => {
    if (!confirm('¿Está seguro de eliminar este encargado?')) return;
    try {
      await encargadosApi.eliminar(id_encargado);
      setEncargados(encargados.filter((e) => e.id_encargado !== id_encargado));
    } catch {
      setError('Error al eliminar el encargado');
    }
  };

  if (loading) return <div className="loading">Cargando encargados...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Encargados</h1>
        <Link href="/encargados/create" className="btn btn-primary">Nuevo Encargado</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {encargados.length === 0 ? (
        <div className="card"><div className="empty">No hay encargados registrados.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Empresa ID</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Cargo</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {encargados.map((e) => (
                  <tr key={e.id_encargado}>
                    <td>{e.id_encargado}</td>
                    <td>{e.id_empresa ?? '-'}</td>
                    <td>{e.nombres}</td>
                    <td>{e.apellidos}</td>
                    <td>{e.cargo || '-'}</td>
                    <td>{e.correo || '-'}</td>
                    <td>{e.telefono || '-'}</td>
                    <td>
                      <div className="actions">
                        <Link href={`/encargados/${e.id_encargado}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(e.id_encargado!)}>Eliminar</button>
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
