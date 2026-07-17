'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { supervisoresApi } from '@/lib/api';

export default function EditarSupervisor() {
  const router = useRouter();
  const params = useParams();
  const id_supervisor = Number(params.id);
  const [form, setForm] = useState({
    id_supervisor: '', nombres: '', apellidos: '', correo: '', telefono: '', codigo_docente: '', activo: 1,
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await supervisoresApi.obtener(id_supervisor);
        setForm({
          id_supervisor: data.id_supervisor?.toString() || '',
          nombres: data.nombres,
          apellidos: data.apellidos,
          correo: data.correo || '',
          telefono: data.telefono || '',
          codigo_docente: data.codigo_docente || '',
          activo: data.activo ?? 1,
        });
      } catch {
        setNoEncontrado(true);
      } finally {
        setCargando(false);
      }
    };
    if (id_supervisor) cargar();
  }, [id_supervisor]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked ? 1 : 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombres.trim() || !form.apellidos.trim()) {
      setError('Nombres y apellidos son obligatorios');
      return;
    }
    try {
      setGuardando(true);
      setError('');
      const payload = { ...form, id_supervisor: form.id_supervisor ? Number(form.id_supervisor) : undefined };
      await supervisoresApi.actualizar(id_supervisor, payload);
      router.push('/supervisor');
    } catch {
      setError('Error al actualizar el supervisor');
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <div className="loading">Cargando supervisor...</div>;
  if (noEncontrado) return <div className="alert alert-error">Supervisor no encontrado.</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Editar Supervisor</h1>
        <Link href="/supervisor" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_supervisor">ID Supervisor</label>
            <input id="id_supervisor" name="id_supervisor" type="number" className="form-input" value={form.id_supervisor} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="nombres">Nombres</label>
            <input id="nombres" name="nombres" type="text" className="form-input" value={form.nombres} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="apellidos">Apellidos</label>
            <input id="apellidos" name="apellidos" type="text" className="form-input" value={form.apellidos} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" className="form-input" value={form.correo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="text" className="form-input" value={form.telefono} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="codigo_docente">Código Docente</label>
            <input id="codigo_docente" name="codigo_docente" type="text" className="form-input" value={form.codigo_docente} onChange={handleChange} />
          </div>
          <div className="form-group">
            <div className="form-check">
              <input id="activo" name="activo" type="checkbox" checked={form.activo === 1} onChange={handleChange} />
              <label className="form-label" htmlFor="activo" style={{ margin: 0 }}>Activo</label>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/supervisor" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
