'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { encargadosApi } from '@/lib/api';

export default function CrearEncargado() {
  const router = useRouter();
  const [form, setForm] = useState({
    id_encargado: '', id_empresa: '', nombres: '', apellidos: '', cargo: '', correo: '', telefono: '', creado_en: '',
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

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
      await encargadosApi.crear(payload);
      router.push('/encargados');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(`Error al crear el encargado: ${msg}`);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Nuevo Encargado</h1>
        <Link href="/encargados" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_encargado">ID Encargado</label>
            <input id="id_encargado" name="id_encargado" type="number" className="form-input" value={form.id_encargado} onChange={handleChange} placeholder="ID del encargado" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_empresa">Empresa ID</label>
            <input id="id_empresa" name="id_empresa" type="number" className="form-input" value={form.id_empresa} onChange={handleChange} placeholder="ID de la empresa" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="nombres">Nombres</label>
            <input id="nombres" name="nombres" type="text" className="form-input" value={form.nombres} onChange={handleChange} placeholder="Nombres" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="apellidos">Apellidos</label>
            <input id="apellidos" name="apellidos" type="text" className="form-input" value={form.apellidos} onChange={handleChange} placeholder="Apellidos" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="cargo">Cargo</label>
            <input id="cargo" name="cargo" type="text" className="form-input" value={form.cargo} onChange={handleChange} placeholder="Cargo" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" className="form-input" value={form.correo} onChange={handleChange} placeholder="Correo electrónico" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="text" className="form-input" value={form.telefono} onChange={handleChange} placeholder="Teléfono" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="creado_en">Creado</label>
            <input id="creado_en" name="creado_en" type="datetime-local" className="form-input" value={form.creado_en} onChange={handleChange} />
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
