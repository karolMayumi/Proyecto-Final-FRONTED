export interface Modulo {
  id_modulo?: number;
  id_estudiante?: number;
  numero_modulo: number;
  nombre_modulo: string;
  nota_final: string;
  fecha_inicio: string;
  fecha_fin: string;
  estado: string;
  creado_en?: string;
}

export interface Empresa {
  id_empresa?: number;
  id_carpeta?: number;
  ruc: string;
  razon_social: string;
  sector_economico: string;
  direccion: string;
  ciudad: string;
  telefono_empresa: string;
  creado_en?: string;
}

export interface Estudiante {
  id_estudiante?: number;
  codigo_estudiante: string;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  dni: string;
  estado: string;
  creado_en?: string;
}

export interface Carpeta {
  id_carpeta?: number;
  id_documento?: number;
  id_supervisor?: number;
  horas_acumuladas: number;
  horas_requeridas: number;
  fecha_inicio_practicas: string;
  fecha_fin_practicas: string;
  estado_general: string;
  creado_en?: string;
}

export interface Supervisor {
  id_supervisor?: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  codigo_docente: string;
  activo: number;
  creado_en?: string;
}

export interface Documento {
  id_documento?: number;
  id_modulo?: number;
  nombre_documento: string;
  url_archivo: string;
  fecha_subida: string;
  estado_revision: string;
  comentarios_profesor: string;
  fecha_revision: string;
}

export interface Encargado {
  id_encargado?: number;
  id_empresa?: number;
  nombres: string;
  apellidos: string;
  cargo: string;
  correo: string;
  telefono: string;
  creado_en?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'administrador' | 'estudiante' | 'supervisor' | 'encargado';
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  try { return localStorage.getItem('auth_token'); } catch { return null; }
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${url}`, { ...options, headers: { ...headers, ...(options?.headers as Record<string, string> | undefined) } });
  if (res.status === 401 && typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    window.location.href = '/login';
    throw new ApiError('Sesión expirada', 401);
  }
  if (!res.ok) {
    const raw = await res.text().catch(() => 'Error de conexión');
    let msg = raw;
    try {
      const parsed = JSON.parse(raw);
      if (parsed.message) msg = parsed.message.length > 120 ? parsed.message.substring(0, 120) + '...' : parsed.message;
    } catch { /* usar raw */ }
    throw new ApiError(msg, res.status);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const authApi = {
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  user: () => request<User>('/api/user'),
  logout: () => request<void>('/api/logout', { method: 'POST' }),
};

export const modulosApi = {
  listar: () => request<Modulo[]>('/api/modulos'),
  obtener: (id_modulo: number) => request<Modulo>(`/api/modulos/${id_modulo}`),
  crear: (data: Partial<Modulo>) => request<Modulo>('/api/modulos', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id_modulo: number, data: Partial<Modulo>) =>
    request<Modulo>(`/api/modulos/${id_modulo}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_modulo: number) => request<void>(`/api/modulos/${id_modulo}`, { method: 'DELETE' }),
};

export const estudiantesApi = {
  listar: () => request<Estudiante[]>('/api/estudiantes'),
  obtener: (id: number) => request<Estudiante>(`/api/estudiantes/${id}`),
  crear: (data: Partial<Estudiante>) => request<Estudiante>('/api/estudiantes', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id: number, data: Partial<Estudiante>) =>
    request<Estudiante>(`/api/estudiantes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_estudiante: number) => request<void>(`/api/estudiantes/${id_estudiante}`, { method: 'DELETE' }),
};

export const carpetasApi = {
  listar: () => request<Carpeta[]>('/api/carpetas'),
  obtener: (id_carpeta: number) => request<Carpeta>(`/api/carpetas/${id_carpeta}`),
  crear: (data: Partial<Carpeta>) => request<Carpeta>('/api/carpetas', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id_carpeta: number, data: Partial<Carpeta>) =>
    request<Carpeta>(`/api/carpetas/${id_carpeta}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_carpeta: number) => request<void>(`/api/carpetas/${id_carpeta}`, { method: 'DELETE' }),
};

export const supervisoresApi = {
  listar: () => request<Supervisor[]>('/api/supervisores'),
  obtener: (id: number) => request<Supervisor>(`/api/supervisores/${id}`),
  crear: (data: Partial<Supervisor>) => request<Supervisor>('/api/supervisores', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id: number, data: Partial<Supervisor>) =>
    request<Supervisor>(`/api/supervisores/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_supervisor: number) => request<void>(`/api/supervisores/${id_supervisor}`, { method: 'DELETE' }),
};

export const documentosApi = {
  listar: () => request<Documento[]>('/api/documentos'),
  obtener: (id_documento: number) => request<Documento>(`/api/documentos/${id_documento}`),
  crear: (data: Partial<Documento>) =>
    request<Documento>('/api/documentos', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id_documento: number, data: Partial<Documento>) =>
    request<Documento>(`/api/documentos/${id_documento}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_documento: number) => request<void>(`/api/documentos/${id_documento}`, { method: 'DELETE' }),
};

export const encargadosApi = {
  listar: () => request<Encargado[]>('/api/encargados'),
  obtener: (id_encargado: number) => request<Encargado>(`/api/encargados/${id_encargado}`),
  crear: (data: Partial<Encargado>) =>
    request<Encargado>('/api/encargados', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id_encargado: number, data: Partial<Encargado>) =>
    request<Encargado>(`/api/encargados/${id_encargado}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_encargado: number) => request<void>(`/api/encargados/${id_encargado}`, { method: 'DELETE' }),
};

export const empresasApi = {
  listar: () => request<Empresa[]>('/api/empresas'),
  obtener: (id_empresa: number) => request<Empresa>(`/api/empresas/${id_empresa}`),
  crear: (data: Partial<Empresa>) => request<Empresa>('/api/empresas', { method: 'POST', body: JSON.stringify(data) }),
  actualizar: (id_empresa: number, data: Partial<Empresa>) =>
    request<Empresa>(`/api/empresas/${id_empresa}`, { method: 'PUT', body: JSON.stringify(data) }),
  eliminar: (id_empresa: number) => request<void>(`/api/empresas/${id_empresa}`, { method: 'DELETE' }),
};
