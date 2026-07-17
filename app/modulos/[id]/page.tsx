'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { modulosApi } from '@/lib/api';

export default function EditarModulo() {
  const router = useRouter();
  const params = useParams();
  const id_modulo = Number(params.id);

  const [form, setForm] = useState({
    id_modulo: '', id_estudiante: '', numero_modulo: '', nombre_modulo: '', nota_final: '',
    fecha_inicio: '', fecha_fin: '', estado: 'activo',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await modulosApi.obtener(id_modulo);
        setForm({
          id_modulo: data.id_modulo?.toString() || '',
          id_estudiante: data.id_estudiante?.toString() || '',
          numero_modulo: data.numero_modulo?.toString() || '',
          nombre_modulo: data.nombre_modulo,
          nota_final: data.nota_final || '',
          fecha_inicio: data.fecha_inicio || '',
          fecha_fin: data.fecha_fin || '',
          estado: data.estado || 'activo',
        });
      } catch {
        setNoEncontrado(true);
      } finally {
        setCargando(false);
      }
    };
    if (id_modulo) cargar();
  }, [id_modulo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked ? 'activo' : 'inactivo' : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre_modulo.trim()) {
      setError('El nombre del módulo es obligatorio');
      return;
    }
    try {
      setGuardando(true);
      setError('');
      const payload = {
        ...form,
        id_modulo: form.id_modulo ? Number(form.id_modulo) : undefined,
        id_estudiante: form.id_estudiante ? Number(form.id_estudiante) : undefined,
        numero_modulo: form.numero_modulo ? Number(form.numero_modulo) : undefined,
      };
      await modulosApi.actualizar(id_modulo, payload);
      router.push('/modulos');
    } catch {
      setError('Error al actualizar el módulo');
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <div className="loading">Cargando módulo...</div>;
  if (noEncontrado) return <div className="alert alert-error">Módulo no encontrado.</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Editar Módulo</h1>
        <Link href="/modulos" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_modulo">ID Módulo</label>
            <input id="id_modulo" name="id_modulo" type="number" className="form-input" value={form.id_modulo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_estudiante">Estudiante ID</label>
            <input id="id_estudiante" name="id_estudiante" type="number" className="form-input" value={form.id_estudiante} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="numero_modulo">N° Módulo</label>
            <input id="numero_modulo" name="numero_modulo" type="number" className="form-input" value={form.numero_modulo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="nombre_modulo">Nombre del Módulo</label>
            <input id="nombre_modulo" name="nombre_modulo" type="text" className="form-input" value={form.nombre_modulo} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="nota_final">Nota Final</label>
            <input id="nota_final" name="nota_final" type="text" className="form-input" value={form.nota_final} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_inicio">Fecha Inicio</label>
            <input id="fecha_inicio" name="fecha_inicio" type="date" className="form-input" value={form.fecha_inicio} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="fecha_fin">Fecha Fin</label>
            <input id="fecha_fin" name="fecha_fin" type="date" className="form-input" value={form.fecha_fin} onChange={handleChange} />
          </div>
          <div className="form-group">
            <div className="form-check">
              <input id="estado" name="estado" type="checkbox" checked={form.estado === 'activo'} onChange={handleChange} />
              <label className="form-label" htmlFor="estado" style={{ margin: 0 }}>Activo</label>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/modulos" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
