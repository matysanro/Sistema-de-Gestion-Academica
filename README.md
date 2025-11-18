# 📘 Sistema de Gestión Académica

Aplicación web construida con Angular para centralizar la administración académica: alumnos, profesores, carreras, materias, inscripciones y asistencias. Incluye dashboard, calendario institucional y modo oscuro.

## ✨ Características principales

- 📊 **Dashboard moderno**: métricas rápidas, calendario con eventos y agenda del día.
- 👥 **Gestión completa**: CRUD de alumnos, profesores, carreras y materias, con formularios dinámicos y validaciones.
- 🎯 **Filtros inteligentes**: búsqueda por nombre/apellido, agrupación alfabética, filtros por carrera/año en alumnos y materias.
- 🕹️ **UX mejorada**: modo claro/oscuro, animaciones suaves, cards responsivas y acciones flotantes (notificaciones + tema).
- 📅 **Inscripciones y asistencias**: paneles dedicados para inscribir alumnos y registrar asistencias con estadísticas.

## 🛠️ Tecnologías

| Stack | Uso |
| --- | --- |
| Angular 18 + Angular Material | SPA y componentes UI |
| RxJS | Flujo de datos simulados |
| SCSS | Estilos personalizados y temas |
| Angular CLI | Build, pruebas y despliegue |

## 📦 Requisitos

- Node.js 18+
- npm (o yarn)

## 🚀 Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npx ng serve --host 0.0.0.0 --port 4300
# Abrir http://localhost:4300

# Build de producción
npx ng build
```

## 🧭 Uso rápido

1. Inicia sesión (auto-login demo incluido).
2. Navega por la barra lateral: Inicio, Alumnos, Profesores, Materias, Carreras, Inscripciones y Asistencia.
3. En cada módulo puedes agregar/editar/eliminar registros. Los filtros/buscadores se actualizan al instante.
4. El dashboard muestra calendario interactivo: selecciona un día y revisa la agenda.
5. Usa los botones flotantes para revisar notificaciones o alternar el modo de color.

## 📁 Estructura destacada

```
src/
 ├─ app/
 │   ├─ app.component.*         # Layout general + sidenav responsive
 │   ├─ components/
 │   │   ├─ inicio/             # Dashboard, calendario, agenda
 │   │   ├─ alumnos/            # Cards agrupadas + filtros
 │   │   ├─ profesores/         # Cards + buscador por nombre
 │   │   ├─ materias/           # Filtros por carrera/año
 │   │   ├─ carreras/
 │   │   ├─ inscripciones/
 │   │   └─ asistencia/
 │   ├─ services/data.service.ts  # Datos mock + métodos CRUD simulados
 │   └─ pipes/dni.pipe.ts
 ├─ assets/                     # Logo e imágenes
 └─ styles.scss                 # Variables de tema global
```

## 🌐 Despliegue en GitHub Pages

1. Ajusta `angular.json` o usa `--base-href` al compilar:
   ```bash
   npx ng build --output-path dist/academic-system --base-href "https://TU-USUARIO.github.io/TU-REPO/"
   ```
2. Publica la carpeta con `angular-cli-ghpages`:
   ```bash
   npx angular-cli-ghpages --dir=dist/academic-system
   ```
3. En GitHub → Settings → Pages: selecciona la rama `gh-pages`.

## 🗺️ Roadmap sugerido

- 🔗 Integrar API REST real (backend) para persistencia.
- 🔒 Autenticación y roles (admin, docente, alumno).
- 🧾 Reportes descargables (PDF/CSV) para cada módulo.
- 📧 Notificaciones en tiempo real mediante WebSockets o Push.

## 📄 Licencia

Proyecto educativo. Puedes adaptarlo y extenderlo según tus necesidades institucionales.
