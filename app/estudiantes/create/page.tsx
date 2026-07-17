'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { estudiantesApi } from '@/lib/api';

export default function CrearEstudiante() {
  const router = useRouter();
  const [form, setForm] = useState({
    codigo_estudiante: '', nombres: '', apellidos: '', correo: '', telefono: '', dni: '', estado: 'activo', creado_en: '',
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked ? 'activo' : 'inactivo' : value,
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
      await estudiantesApi.crear(form);
      router.push('/estudiantes');
    } catch {
      setError('Error al crear el estudiante');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Nuevo Estudiante</h1>
        <Link href="/estudiantes" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="codigo_estudiante">Código</label>
            <input id="codigo_estudiante" name="codigo_estudiante" type="text" className="form-input" value={form.codigo_estudiante} onChange={handleChange} placeholder="Código del estudiante" required />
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
            <label className="form-label" htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" className="form-input" value={form.correo} onChange={handleChange} placeholder="Correo electrónico" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="text" className="form-input" value={form.telefono} onChange={handleChange} placeholder="Teléfono" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="dni">DNI</label>
            <input id="dni" name="dni" type="text" className="form-input" value={form.dni} onChange={handleChange} placeholder="DNI" />
          </div>
          <div className="form-group">
            <div className="form-check">
              <input id="estado" name="estado" type="checkbox" checked={form.estado === 'activo'} onChange={handleChange} />
              <label className="form-label" htmlFor="estado" style={{ margin: 0 }}>Activo</label>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="creado_en">Creado</label>
            <input id="creado_en" name="creado_en" type="datetime-local" className="form-input" value={form.creado_en} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/estudiantes" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
