'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { carpetasApi } from '@/lib/api';

export default function EditarCarpeta() {
  const router = useRouter();
  const params = useParams();
  const id_carpeta = Number(params.id);

  const [form, setForm] = useState({
    id_carpeta: '', id_documento: '', id_supervisor: '', horas_acumuladas: '', horas_requeridas: '',
    fecha_inicio_practicas: '', fecha_fin_practicas: '', estado_general: 'activo',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await carpetasApi.obtener(id_carpeta);
        setForm({
          id_carpeta: data.id_carpeta?.toString() || '',
          id_documento: data.id_documento?.toString() || '',
          id_supervisor: data.id_supervisor?.toString() || '',
          horas_acumuladas: data.horas_acumuladas?.toString() || '',
          horas_requeridas: data.horas_requeridas?.toString() || '',
          fecha_inicio_practicas: data.fecha_inicio_practicas || '',
          fecha_fin_practicas: data.fecha_fin_practicas || '',
          estado_general: data.estado_general || 'activo',
        });
      } catch {
        setNoEncontrado(true);
      } finally {
        setCargando(false);
      }
    };
    if (id_carpeta) cargar();
  }, [id_carpeta]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.horas_requeridas) {
      setError('Las horas requeridas son obligatorias');
      return;
    }
    try {
      setGuardando(true);
      setError('');
      const payload = {
        ...form,
        id_carpeta: form.id_carpeta ? Number(form.id_carpeta) : undefined,
        id_documento: form.id_documento ? Number(form.id_documento) : undefined,
        id_supervisor: form.id_supervisor ? Number(form.id_supervisor) : undefined,
        horas_acumuladas: Number(form.horas_acumuladas) || 0,
        horas_requeridas: Number(form.horas_requeridas),
      };
      await carpetasApi.actualizar(id_carpeta, payload);
      router.push('/carpetas');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(`Error al actualizar la carpeta: ${msg}`);
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <div className="loading">Cargando carpeta...</div>;
  if (noEncontrado) return <div className="alert alert-error">Carpeta no encontrada.</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Editar Carpeta</h1>
        <Link href="/carpetas" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_carpeta">ID Carpeta</label>
            <input id="id_carpeta" name="id_carpeta" type="number" className="form-input" value={form.id_carpeta} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_documento">Documento ID</label>
            <input id="id_documento" name="id_documento" type="number" className="form-input" value={form.id_documento} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_supervisor">Supervisor ID</label>
            <input id="id_supervisor" name="id_supervisor" type="number" className="form-input" value={form.id_supervisor} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="horas_acumuladas">Horas Acumuladas</label>
            <input id="horas_acumuladas" name="horas_acumuladas" type="number" className="form-input" value={form.horas_acumuladas} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="horas_requeridas">Horas Requeridas</label>
            <input id="horas_requeridas" name="horas_requeridas" type="number" className="form-input" value={form.horas_requeridas} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_inicio_practicas">Fecha Inicio Prácticas</label>
            <input id="fecha_inicio_practicas" name="fecha_inicio_practicas" type="date" className="form-input" value={form.fecha_inicio_practicas} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_fin_practicas">Fecha Fin Prácticas</label>
            <input id="fecha_fin_practicas" name="fecha_fin_practicas" type="date" className="form-input" value={form.fecha_fin_practicas} onChange={handleChange} />
          </div>
          <div className="form-group">
            <div className="form-check">
              <input id="estado_general" name="estado_general" type="checkbox" checked={form.estado_general === 'activo'} onChange={(e) => setForm((prev) => ({ ...prev, estado_general: e.target.checked ? 'activo' : 'inactivo' }))} />
              <label className="form-label" htmlFor="estado_general" style={{ margin: 0 }}>Activo</label>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/carpetas" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
