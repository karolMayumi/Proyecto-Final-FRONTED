'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { empresasApi, Empresa } from '@/lib/api';

export default function EmpresasList() {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargarEmpresas = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await empresasApi.listar();
      setEmpresas(Array.isArray(data) ? data : []);
    } catch {
      setError('Error al cargar las empresas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargarEmpresas(); }, []);

  const eliminar = async (id_empresa: number) => {
    if (!confirm('¿Está seguro de eliminar esta empresa?')) return;
    try {
      await empresasApi.eliminar(id_empresa);
      setEmpresas(empresas.filter((e) => e.id_empresa !== id_empresa));
    } catch {
      setError('Error al eliminar la empresa');
    }
  };

  if (loading) return <div className="loading">Cargando empresas...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Empresas</h1>
        <Link href="/empresas/create" className="btn btn-primary">Nueva Empresa</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {empresas.length === 0 ? (
        <div className="card"><div className="empty">No hay empresas registradas.</div></div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Carpeta ID</th>
                  <th>RUC</th>
                  <th>Razón Social</th>
                  <th>Sector</th>
                  <th>Dirección</th>
                  <th>Ciudad</th>
                  <th>Teléfono</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empresas.map((empresa) => (
                  <tr key={empresa.id_empresa}>
                    <td>{empresa.id_empresa}</td>
                    <td>{empresa.id_carpeta ?? '-'}</td>
                    <td>{empresa.ruc || '-'}</td>
                    <td>{empresa.razon_social}</td>
                    <td>{empresa.sector_economico || '-'}</td>
                    <td>{empresa.direccion || '-'}</td>
                    <td>{empresa.ciudad || '-'}</td>
                    <td>{empresa.telefono_empresa || '-'}</td>
                    <td>
                      <div className="actions">
                        <Link href={`/empresas/${empresa.id_empresa}`} className="btn btn-outline btn-sm">Editar</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => eliminar(empresa.id_empresa!)}>Eliminar</button>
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
