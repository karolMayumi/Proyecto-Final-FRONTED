'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { documentosApi } from '@/lib/api';

export default function CrearDocumento() {
  const router = useRouter();
  const [form, setForm] = useState({
    id_documento: '', id_modulo: '', nombre_documento: '', url_archivo: '',
    fecha_subida: '', estado_revision: 'pendiente', comentarios_profesor: '', fecha_revision: '',
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre_documento.trim()) {
      setError('El nombre del documento es obligatorio');
      return;
    }
    try {
      setGuardando(true);
      setError('');
      const payload = {
        ...form,
        id_documento: form.id_documento ? Number(form.id_documento) : undefined,
        id_modulo: form.id_modulo ? Number(form.id_modulo) : undefined,
      };
      await documentosApi.crear(payload);
      router.push('/documentos');
    } catch {
      setError('Error al crear el documento');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Nuevo Documento</h1>
        <Link href="/documentos" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_documento">ID Documento</label>
            <input id="id_documento" name="id_documento" type="number" className="form-input" value={form.id_documento} onChange={handleChange} placeholder="ID del documento" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_modulo">Módulo ID</label>
            <input id="id_modulo" name="id_modulo" type="number" className="form-input" value={form.id_modulo} onChange={handleChange} placeholder="ID del módulo" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="nombre_documento">Nombre del Documento</label>
            <input id="nombre_documento" name="nombre_documento" type="text" className="form-input" value={form.nombre_documento} onChange={handleChange} placeholder="Nombre del documento" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="url_archivo">URL Archivo</label>
            <input id="url_archivo" name="url_archivo" type="text" className="form-input" value={form.url_archivo} onChange={handleChange} placeholder="URL del archivo" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_subida">Fecha Subida</label>
            <input id="fecha_subida" name="fecha_subida" type="datetime-local" className="form-input" value={form.fecha_subida} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="estado_revision">Estado Revisión</label>
            <select id="estado_revision" name="estado_revision" className="form-select" value={form.estado_revision} onChange={handleChange}>
              <option value="pendiente">Pendiente</option>
              <option value="aprobado">Aprobado</option>
              <option value="rechazado">Rechazado</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="comentarios_profesor">Comentarios</label>
            <textarea id="comentarios_profesor" name="comentarios_profesor" className="form-textarea" value={form.comentarios_profesor} onChange={handleChange} placeholder="Comentarios del profesor" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_revision">Fecha Revisión</label>
            <input id="fecha_revision" name="fecha_revision" type="datetime-local" className="form-input" value={form.fecha_revision} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/documentos" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
