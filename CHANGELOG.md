# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Agregado
- **Funcionalidad de Lista de Usuarios**:
  - GetUsersUseCase: Caso de uso para obtener usuarios del backend
  - Método getUsers() en repositorio, servicio y store
  - UsuariosPage actualizado para cargar y mostrar usuarios automáticamente
  - Recarga automática de lista después de crear nuevo usuario

### Corregido
- **Errores de tipo con toFixed()**: 
  - Conversión de valores numéricos a Number antes de usar toFixed()
  - Correcciones en MenusPage, PedidosPage, FacturacionPage y ReportesPage
  - Normalización de datos numéricos en repositorios (MenuRepository, PedidoRepository, FacturaRepository, ReporteRepository)
  - Los valores que vienen como string desde la API ahora se convierten correctamente a número

- **Inicialización de GetUsersUseCase**: 
  - Corregido error donde getUsersUseCase no estaba inicializado en AuthService

## [1.0.0] - 2024-12-XX

### 🎨 UI/UX y Estilos

#### Agregado
- **shadcn/ui**: Sistema de componentes UI completo
  - 11 componentes base instalados y configurados:
    - Button (con múltiples variantes: default, destructive, outline, secondary, ghost, link)
    - Input (campos de entrada estilizados)
    - Label (etiquetas para formularios)
    - Card (con Header, Content, Footer, Description)
    - Table (tablas completas con todas las partes)
    - Alert (alertas con variantes default y destructive)
    - Badge (badges con variantes: default, secondary, destructive, success, warning, outline)
    - Select (selectores dropdown accesibles)
    - Checkbox (checkboxes estilizados)
    - Textarea (áreas de texto)
    - Separator (separadores visuales)

- **Tailwind CSS v3.4.1**: Framework de estilos
  - Configuración completa con variables CSS
  - Soporte para dark mode (configurado pero no activado)
  - Variables de tema personalizadas para shadcn/ui
  - Configuración de PostCSS

- **Lucide React**: Iconos modernos
  - Iconos integrados en toda la aplicación
  - Iconos descriptivos en navegación y componentes

- **Componentes Mejorados**:
  - LoadingSpinner: Ahora usa icono Loader2 con animación
  - ErrorAlert: Usa componente Alert de shadcn con variante destructive
  - DashboardLayout: Sidebar modernizado con iconos Lucide

#### Cambiado
- **Todas las Páginas Actualizadas**:
  - LoginPage: Card con mejor diseño, Inputs estilizados, Button con iconos
  - DashboardPage: Cards con iconos para cada módulo, layout mejorado
  - MenusPage: Formulario en Card, Select para categorías, Badges para estados
  - PedidosPage: Cards anidados, botones con iconos, Separators, mejor visualización
  - ReservasPage: Formulario mejorado, Cards con iconos, Badges para estados
  - FacturacionPage: Select mejorado, iconos de métodos de pago, mejor estructura
  - ReportesPage: Cards individuales, iconos descriptivos, mejor organización
  - UsuariosPage: Table para listar usuarios, formulario completo, Badges para roles

- **Estilos Generales**:
  - Diseño más moderno y consistente
  - Mejor uso del espacio y tipografía
  - Estados visuales claros (hover, focus, disabled)
  - Colores semánticos en Badges

### ⚙️ Configuración

#### Agregado
- **Variables de Entorno**:
  - Archivo `.env` para configuración local
  - Archivo `.env.example` como template
  - Variable `VITE_API_URL` para URL de la API
  - Validación y advertencias en desarrollo

- **TypeScript**:
  - Archivo `src/vite-env.d.ts` con tipos para variables de entorno
  - Tipado completo para `import.meta.env.VITE_API_URL`

- **Configuración de Vite**:
  - Alias `@/` configurado para imports absolutos
  - Paths en tsconfig.app.json

- **Git**:
  - `.gitignore` actualizado para excluir archivos `.env`
  - Exclusión de archivos de entorno sensibles

### 🏗️ Arquitectura

#### Agregado
- **Arquitectura Hexagonal**: Implementación completa en frontend
  - Capa Domain: Entidades e interfaces de repositorios
  - Capa Application: Casos de uso y servicios
  - Capa Infrastructure: Implementaciones HTTP y repositorios
  - Capa Presentation: Componentes React, páginas y stores

- **Gestión de Estado**:
  - Zustand stores para cada módulo:
    - auth.store: Autenticación y usuarios
    - menu.store: Gestión de menús
    - pedido.store: Gestión de pedidos
    - reserva.store: Gestión de reservas
    - factura.store: Gestión de facturas
    - reporte.store: Reportes

- **HTTP Client**:
  - HttpClient personalizado con Fetch API
  - Inyección automática de JWT
  - Manejo centralizado de errores
  - Type-safe con TypeScript

- **Routing**:
  - React Router DOM configurado
  - Rutas protegidas con ProtectedRoute
  - Redirección automática basada en autenticación

### 📦 Dependencias

#### Agregado
- `class-variance-authority`: Para variantes de componentes
- `clsx`: Para combinar clases CSS
- `tailwind-merge`: Para fusionar clases de Tailwind
- `lucide-react`: Iconos modernos
- `@radix-ui/react-*`: Componentes base accesibles (slot, label, alert-dialog, dialog, select, checkbox, separator)
- `tailwindcss@^3.4.1`: Framework de estilos (downgrade de v4 para compatibilidad con shadcn/ui)

#### Cambiado
- `tailwindcss`: Downgrade de v4.1.18 a v3.4.1 para compatibilidad con shadcn/ui

### 📄 Páginas y Componentes

#### Agregado
- **Páginas Completas**:
  - LoginPage: Página de inicio de sesión
  - DashboardPage: Dashboard principal con resumen de módulos
  - MenusPage: Gestión completa de items del menú
  - PedidosPage: Creación y visualización de pedidos
  - ReservasPage: Gestión de reservas
  - FacturacionPage: Gestión de facturas
  - ReportesPage: Visualización de reportes y estadísticas
  - UsuariosPage: Gestión de usuarios (creación, lista pendiente de endpoint backend)

- **Componentes Reutilizables**:
  - DashboardLayout: Layout principal con sidebar
  - ProtectedRoute: Componente para proteger rutas
  - LoadingSpinner: Spinner de carga
  - ErrorAlert: Alerta de errores

### 🐛 Correcciones

#### Corregido
- Error de PostCSS con Tailwind CSS v4: Solucionado haciendo downgrade a v3.4.1
- Configuración de alias `@/` en Vite y TypeScript
- Tipos TypeScript para variables de entorno

---

## [0.1.0] - 2024-12-XX

### 🚀 MVP Inicial

#### Agregado
- Estructura base del proyecto React + Vite
- Configuración inicial de TypeScript
- Configuración de ESLint
- Estructura de carpetas siguiendo arquitectura hexagonal
- Integración básica con backend API
- Stores de Zustand para gestión de estado
- Componentes básicos de UI

---

[Unreleased]: https://github.com/tu-usuario/software_restaurante/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/tu-usuario/software_restaurante/releases/tag/v1.0.0
[0.1.0]: https://github.com/tu-usuario/software_restaurante/releases/tag/v0.1.0
