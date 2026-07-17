# Frontend EFSRT

Sistema de gestión web construido con Next.js 14.

---

## Requisitos

- Node.js >= 18
- npm

## Instalación

```bash
npm install
```

## Entorno

La API se proxy automáticamente a `http://127.0.0.1:8000` mediante rewrites de Next.js.

Para cambiar la URL de la API, edita `next.config.mjs`:

```js
destination: `${process.env.API_URL || 'http://127.0.0.1:8000'}/api/:path*`
```

## Ejecutar

```bash
npm run dev       # Desarrollo (http://localhost:3000)
npm run build     # Build producción
npm start         # Servir build
npm run lint      # Linter
npm test          # Tests unitarios (Jest)
```

## Estructura

```
app/
├── carpetas/         # CRUD carpetas
├── documentos/       # CRUD documentos
├── empresas/         # CRUD empresas
├── encargados/       # CRUD encargados
├── estudiantes/      # CRUD estudiantes
├── login/            # Página de inicio de sesión
├── modulos/          # CRUD módulos
├── supervisor/       # CRUD supervisores
├── client-layout.tsx # Layout cliente con navbar y AuthProvider
├── globals.css       # Estilos globales (tema azul)
├── layout.tsx        # Layout raíz (server component)
└── page.tsx          # Página principal con tarjetas por rol

lib/
├── api.ts            # Interfaces, request helper, APIs de cada módulo
└── auth.tsx          # AuthProvider y hook useAuth

__tests__/
└── auth.test.tsx     # 10 tests unitarios de autenticación
```

## Roles y accesos

| Rol | Módulos disponibles |
|---|---|
| Administrador | Módulos, Empresas, Estudiantes, Carpetas, Supervisor, Encargados, Documentos |
| Supervisor | Empresas, Estudiantes, Carpetas, Encargados, Documentos |
| Encargado | Empresas, Estudiantes, Carpetas, Documentos |
| Estudiante | Empresas, Carpetas, Encargados, Documentos |

## Login (sin backend)

Usuarios hardcodeados en `lib/auth.tsx`:

| Correo | Rol |
|---|---|
| admin@test.com | administrador |
| estudiante@test.com | estudiante |
| supervisor@test.com | supervisor |
| encargado@test.com | encargado |

Cualquier contraseña funciona.

## API

Cada entidad tiene un API client en `lib/api.ts` con métodos `listar`, `obtener`, `crear`, `actualizar`, `eliminar`.

### authApi

```ts
authApi.login(email, password)   // POST /api/login
authApi.user()                   // GET /api/user
authApi.logout()                 // POST /api/logout
```

### Módulos

```ts
modulosApi.listar()              // GET    /api/modulos
modulosApi.obtener(id)           // GET    /api/modulos/:id
modulosApi.crear(data)           // POST   /api/modulos
modulosApi.actualizar(id, data)  // PUT    /api/modulos/:id
modulosApi.eliminar(id)          // DELETE /api/modulos/:id
```

### Empresas

```ts
empresasApi.listar()              // GET    /api/empresas
empresasApi.obtener(id)           // GET    /api/empresas/:id
empresasApi.crear(data)           // POST   /api/empresas
empresasApi.actualizar(id, data)  // PUT    /api/empresas/:id
empresasApi.eliminar(id)          // DELETE /api/empresas/:id
```

### Estudiantes, Carpetas, Supervisores, Documentos, Encargados

Misma estructura: `listar`, `obtener`, `crear`, `actualizar`, `eliminar`.

---

## Testing

```bash
npm test
```

10 pruebas unitarias de autenticación (login, logout, roles, persistencia localStorage).
