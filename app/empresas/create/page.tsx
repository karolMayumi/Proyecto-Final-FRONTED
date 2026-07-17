'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { empresasApi } from '@/lib/api';

export default function CrearEmpresa() {
  const router = useRouter();
  const [form, setForm] = useState({
    id_empresa: '', id_carpeta: '', ruc: '', razon_social: '', sector_economico: '',
    direccion: '', ciudad: '', telefono_empresa: '', creado_en: '',
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.razon_social.trim()) {
      setError('La razón social es obligatoria');
      return;
    }
    if (!form.ruc.trim()) {
      setError('El RUC es obligatorio');
      return;
    }
    try {
      setGuardando(true);
      setError('');
      const payload = {
        ...form,
        id_empresa: form.id_empresa ? Number(form.id_empresa) : undefined,
        id_carpeta: form.id_carpeta ? Number(form.id_carpeta) : undefined,
      };
      await empresasApi.crear(payload);
      router.push('/empresas');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setError(`Error al crear la empresa: ${msg}`);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Nueva Empresa</h1>
        <Link href="/empresas" className="btn btn-outline">Volver</Link>
      </div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="id_empresa">ID Empresa</label>
            <input id="id_empresa" name="id_empresa" type="number" className="form-input" value={form.id_empresa} onChange={handleChange} placeholder="ID de la empresa" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="id_carpeta">Carpeta ID</label>
            <input id="id_carpeta" name="id_carpeta" type="number" className="form-input" value={form.id_carpeta} onChange={handleChange} placeholder="ID de la carpeta" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="ruc">RUC</label>
            <input id="ruc" name="ruc" type="text" className="form-input" value={form.ruc} onChange={handleChange} placeholder="Número de RUC" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="razon_social">Razón Social</label>
            <input id="razon_social" name="razon_social" type="text" className="form-input" value={form.razon_social} onChange={handleChange} placeholder="Razón social" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="sector_economico">Sector Económico</label>
            <input id="sector_economico" name="sector_economico" type="text" className="form-input" value={form.sector_economico} onChange={handleChange} placeholder="Sector económico" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="direccion">Dirección</label>
            <textarea id="direccion" name="direccion" className="form-textarea" value={form.direccion} onChange={handleChange} placeholder="Dirección" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="ciudad">Ciudad</label>
            <input id="ciudad" name="ciudad" type="text" className="form-input" value={form.ciudad} onChange={handleChange} placeholder="Ciudad" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefono_empresa">Teléfono</label>
            <input id="telefono_empresa" name="telefono_empresa" type="text" className="form-input" value={form.telefono_empresa} onChange={handleChange} placeholder="Teléfono" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="creado_en">Creado</label>
            <input id="creado_en" name="creado_en" type="datetime-local" className="form-input" value={form.creado_en} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
            <Link href="/empresas" className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
