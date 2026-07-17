'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { encargadosApi } from '@/lib/api';

export default function EditarEncargado() {
  const router = useRouter();
  const params = useParams();
  const id_encargado = Number(params.id);

  const [form, setForm] = useState({
    id_encargado: '', id_empresa: '', nombres: '', apellidos: '', cargo: '', correo: '', telefono: '',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await encargadosApi.obtener(id_encargado);
        setForm({
          id_encargado: data.id_encargado?.toString() || '',
          id_empresa: data.id_empresa?.toString() || '',
          nombres: data.nombres,
          apellidos: data.apellidos,
          cargo: data.cargo || '',
          correo: data.correo || '',
          telefono: data.telefono || '',
        });
      } catch {
        setNoEncontrado(true);
      } finally {
        setCargando(false);
      }
    };
    if (id_encargado) cargar();
  }, [id_encargado]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
      const payload = {
        ...form,
        id_encargado: form.id_encargado ? Number(form.id_encargado) : undefined,
        id_empresa: form.id_empresa ? Number(form.id_empresa) : undefined,
      };
      await encargadosApi.actualizar(id_encargado, payload);
      router.push('/encargados');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(`Error al actualizar el encargado: ${msg}`);
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <div className="loading">Cargando encargado...</div>;
  if (noEncontrado) return <div className="alert alert-error">Encargado no encontrado.</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Editar Encargado</h1>
        <Link href="/encargados" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_encargado">ID Encargado</label>
            <input id="id_encargado" name="id_encargado" type="number" className="form-input" value={form.id_encargado} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_empresa">Empresa ID</label>
            <input id="id_empresa" name="id_empresa" type="number" className="form-input" value={form.id_empresa} onChange={handleChange} />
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
            <label className="form-label" htmlFor="cargo">Cargo</label>
            <input id="cargo" name="cargo" type="text" className="form-input" value={form.cargo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" className="form-input" value={form.correo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="text" className="form-input" value={form.telefono} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/encargados" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
