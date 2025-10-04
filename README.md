# 🌸 Código Rosa Dashboard - Proyecto U4

## 📋 Descripción del Proyecto

Dashboard administrativo completo para la organización **Código Rosa** desarrollado como parte de la Unidad 4 del programa ChicasTEC. Este sistema implementa un **panel de gestión online** con **Firebase** como backend, **autenticación segura**, **operaciones CRUD completas** y **control de acceso basado en roles**.

---

## 🎯 Objetivos de la Unidad 4

- ✅ **Firebase Integration**: Implementación completa de Firebase para backend
- ✅ **Authentication System**: Sistema de autenticación con múltiples proveedores
- ✅ **CRUD Operations**: Operaciones completas de creación, lectura, actualización y eliminación
- ✅ **Role-based Access Control**: Control de acceso basado en roles (admin/team/user)
- ✅ **Real-time Database**: Base de datos en tiempo real con Firestore
- ✅ **Responsive UI**: Interfaz responsiva con Tailwind CSS

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 19.1.1** - Framework principal
- **Tailwind CSS 4.1.13** - Framework de estilos
- **React Router DOM 7.8.2** - Navegación y rutas protegidas
- **Vite 7.1.2** - Build tool y desarrollo

### Backend
- **Firebase 11.1.0** - Plataforma backend completa
  - **Firestore** - Base de datos NoSQL
  - **Authentication** - Sistema de autenticación
  - **Hosting** - (Opcional para deployment)

---

## 🚀 Instrucciones de Desarrollo

### Instalación
```bash
# Navegar al directorio del proyecto
cd "d:\CTC\+ChicasTEC 5\projects\u4\codigo-rosa-dashboard"

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Comandos Disponibles
```bash
npm run dev      # Servidor de desarrollo (http://localhost:5173)
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Análisis de código con ESLint
```

---

## 🔐 Sistema de Autenticación

### Credenciales de Demo
```javascript
// Administradora
Email: admin@codigorosa.org
Password: admin123

// Miembro del Equipo
Email: team@codigorosa.org
Password: team123

// Usuario estándar
Email: user@gmail.com
Password: user123
```

### Roles y Permisos

| Rol | Descripción | Permisos |
|-----|-------------|----------|
| **Admin** | Administradora del sistema | ✅ Gestión completa de equipos, proyectos y habilidades |
| **Team** | Miembro del equipo | ✅ Editar contenido, gestionar su perfil |
| **User** | Usuario estándar | ✅ Solo ver su perfil |

---

## 🎨 Funcionalidades del Dashboard

### 1. **Perfil de Usuario**
- Gestión de información personal
- Actualización de habilidades y experiencia
- Enlaces a redes sociales

### 2. **Gestión de Equipo** (Solo Admins)
- CRUD completo de miembros del equipo
- Formularios dinámicos para información detallada
- Visualización en tarjetas con información clave

### 3. **Gestión de Proyectos** (Solo Admins)
- CRUD completo de proyectos organizacionales
- Estados de proyecto (planificado, en progreso, completado, etc.)
- Gestión de tecnologías y equipos de trabajo

### 4. **Gestión de Habilidades** (Solo Admins)
- Catálogo completo de habilidades tecnológicas
- Clasificación por categorías y niveles
- Recursos de aprendizaje y prerrequisitos

---

## � Características de la Interfaz

- **Design System**: Gradientes rosa-púrpura consistentes con la marca
- **Responsive Design**: Adaptable a móvil, tablet y desktop
- **Loading States**: Indicadores de carga en operaciones async
- **Error Handling**: Manejo de errores user-friendly
- **Success Feedback**: Notificaciones de éxito en operaciones

---

## 🎓 Objetivos Pedagógicos Cumplidos

### Competencias Técnicas
- ✅ Integración de servicios backend (Firebase)
- ✅ Gestión de estado complejo (React Context)
- ✅ Autenticación y autorización
- ✅ Operaciones CRUD en tiempo real
- ✅ Diseño responsive y accesible

### Competencias Transversales
- ✅ Planificación y arquitectura de software
- ✅ Gestión de dependencias y configuración
- ✅ Documentación técnica completa
- ✅ Testing y validación de funcionalidades

---

## 🌟 Estado del Proyecto

**✅ COMPLETADO** - Todos los componentes implementados y funcionando correctamente.

El dashboard está corriendo en: `http://localhost:5173/`

---

## 👩‍💻 Desarrollo

**Proyecto desarrollado para ChicasTEC 5 - Unidad 4**
**Empoderando a las mujeres en tecnología** 🌸
