'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { documentosApi, Documento } from '@/lib/api';

export default function DocumentosList() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await documentosApi.listar();
      setDocumentos(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar los documentos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id_documento: number) => {
    if (!confirm('¿Está seguro de eliminar este documento?')) return;
    try {
      await documentosApi.eliminar(id_documento);
      setDocumentos(documentos.filter((d) => d.id_documento !== id_documento));
    } catch {
      setError('Error al eliminar el documento');
    }
  };

  if (loading) return <div className="loading">Cargando documentos...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Documentos</h1>
        <Link href="/documentos/create" className="btn btn-primary">Nuevo Documento</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {documentos.length === 0 ? (
        <div className="card"><div className="empty">No hay documentos registrados.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Módulo ID</th>
                  <th>Nombre</th>
                  <th>Archivo</th>
                  <th>Fecha Subida</th>
                  <th>Estado Revisión</th>
                  <th>Comentarios</th>
                  <th>Fecha Revisión</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {documentos.map((d) => (
                  <tr key={d.id_documento}>
                    <td>{d.id_documento}</td>
                    <td>{d.id_modulo ?? '-'}</td>
                    <td>{d.nombre_documento}</td>
                    <td>{d.url_archivo || '-'}</td>
                    <td>{d.fecha_subida ? new Date(d.fecha_subida).toLocaleDateString() : '-'}</td>
                    <td>
                      <span className={`badge ${d.estado_revision === 'aprobado' ? 'badge-active' : d.estado_revision === 'rechazado' ? 'badge-inactive' : 'badge'}`}
                        style={d.estado_revision === 'pendiente' ? { background: 'rgba(245, 166, 35, 0.15)', color: 'var(--accent)' } : undefined}>
                        {d.estado_revision || 'pendiente'}
                      </span>
                    </td>
                    <td>{d.comentarios_profesor || '-'}</td>
                    <td>{d.fecha_revision ? new Date(d.fecha_revision).toLocaleDateString() : '-'}</td>
                    <td>
                      <div className="actions">
                        <Link href={`/documentos/${d.id_documento}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(d.id_documento!)}>Eliminar</button>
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
