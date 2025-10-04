# 📚 Guía de Uso del Dashboard - Código Rosa

## 🏁 Inicio Rápido

### 1. Acceder al Dashboard
1. Abrir el navegador y ir a: `http://localhost:5173/`
2. Hacer clic en "Iniciar Sesión" en la página de autenticación

### 2. Credenciales de Prueba
Usa estas credenciales para probar diferentes niveles de acceso:

```
👩‍💼 ADMINISTRADORA
Email: admin@codigorosa.org
Password: admin123
Acceso: Gestión completa del sistema

👩‍💻 MIEMBRO DEL EQUIPO
Email: team@codigorosa.org
Password: team123
Acceso: Edición de contenido y perfil

👤 USUARIO ESTÁNDAR
Email: user@gmail.com
Password: user123
Acceso: Solo visualización de perfil
```

---

## 🎯 Funcionalidades por Rol

### 🔐 Todos los Usuarios
- **Mi Perfil**: Ver y editar información personal (solo miembros del equipo pueden editar)
- **Navegación**: Acceso a pestañas según permisos de rol
- **Sesión**: Cerrar sesión de forma segura

### 👥 Miembros del Equipo (team@codigorosa.org)
- **Perfil completo**: Editar biografía, habilidades, experiencia, educación
- **Redes sociales**: Agregar enlaces a LinkedIn, GitHub, etc.
- **Información profesional**: Gestionar rol y descripción

### 👩‍💼 Administradoras (admin@codigorosa.org)

#### Gestión de Equipo
- ✏️ **Agregar miembro**: Formulario completo para nuevos integrantes
- 📝 **Editar miembro**: Modificar información existente
- 🗑️ **Eliminar miembro**: Remover con confirmación de seguridad
- 👀 **Ver equipo**: Visualización en tarjetas con información clave

#### Gestión de Proyectos
- 📋 **Crear proyecto**: Formulario detallado con categorías y estados
- 🔄 **Estados**: Planificado, En Progreso, Completado, Pausado, Cancelado
- 🛠️ **Tecnologías**: Gestión de stack tecnológico por proyecto
- 🔗 **Enlaces**: Sitio web, GitHub, documentación
- 📊 **Seguimiento**: Fechas de inicio y finalización

#### Gestión de Habilidades
- 🎯 **Catálogo completo**: Crear y organizar habilidades por categorías
- 📈 **Niveles**: Básico, Intermedio, Avanzado, Experto
- 📚 **Recursos**: Enlaces a cursos y materiales de aprendizaje
- 💼 **Demanda laboral**: Indicadores de mercado laboral
- 🔗 **Prerrequisitos**: Habilidades necesarias previas

---

## 🖥️ Guía de Navegación

### Sidebar Principal
```
👤 Mi Perfil          # Gestión de información personal
👥 Equipo            # Administración de miembros (Solo admins)
📋 Proyectos         # Gestión de proyectos (Solo admins)
⭐ Habilidades       # Catálogo de skills (Solo admins)
```

### Header del Dashboard
- **Logo Código Rosa**: Identificación visual
- **Información del usuario**: Nombre y rol actual
- **Cerrar Sesión**: Logout seguro

---

## 📝 Flujos de Trabajo Comunes

### 🆕 Agregar Nuevo Miembro del Equipo

1. **Acceder como admin** con `admin@codigorosa.org`
2. **Ir a pestaña "Equipo"** en el sidebar
3. **Hacer clic "Agregar Miembro"**
4. **Completar formulario**:
   - Nombre completo (requerido)
   - Rol en la organización (requerido)
   - Biografía (requerido)
   - Habilidades separadas por comas (requerido)
   - Experiencia y educación (opcional)
   - Enlaces sociales (opcional)
5. **Hacer clic "Agregar Miembro"**
6. **Confirmar éxito** con mensaje de confirmación

### 📋 Crear Nuevo Proyecto

1. **Acceder como admin**
2. **Ir a pestaña "Proyectos"**
3. **Hacer clic "Nuevo Proyecto"**
4. **Llenar información**:
   - Título y descripción (requeridos)
   - Categoría y estado (requeridos)
   - Fechas, tecnologías y equipo (opcional)
   - Enlaces del proyecto (opcional)
5. **Enviar formulario**
6. **Verificar en lista de proyectos**

### ⭐ Gestionar Habilidades

1. **Acceder como admin**
2. **Ir a pestaña "Habilidades"**
3. **Ver catálogo organizado por categorías**
4. **Agregar nueva habilidad**:
   - Nombre y categoría (requeridos)
   - Descripción y nivel (requeridos)
   - Recursos y prerrequisitos (opcional)
   - Demanda laboral y carreras (opcional)

---

## 🚨 Resolución de Problemas

### Problemas Comunes

#### "No puedo editar información"
- **Verificar rol**: Solo miembros del equipo y admins pueden editar
- **Intentar logout/login**: Refrescar sesión de usuario
- **Verificar email**: Usar emails con dominios correctos

#### "No veo todas las pestañas"
- **Rol de usuario**: Usuarios estándar solo ven "Mi Perfil"
- **Cambiar cuenta**: Usar credenciales de admin o team

#### "Error al guardar datos"
- **Campos requeridos**: Verificar que todos los campos marcados con * estén llenos
- **Conexión**: Verificar conexión a internet (Firebase)
- **Refrescar página**: Recargar y intentar nuevamente

### Mensajes de Error

| Error | Solución |
|-------|----------|
| "Acceso Denegado" | Iniciar sesión con cuenta de nivel apropiado |
| "Error de conexión" | Verificar internet y estado de Firebase |
| "Campo requerido" | Completar todos los campos marcados con asterisco |
| "Formato de email inválido" | Usar formato correcto: usuario@dominio.com |

---

## 📊 Base de Datos y Persistencia

### Datos Persistentes
- ✅ **Miembros del equipo**: Se guardan automáticamente en Firestore
- ✅ **Proyectos**: Persistencia completa con timestamps
- ✅ **Habilidades**: Catálogo permanente y editable
- ✅ **Perfiles de usuario**: Información personal sincronizada

### Seguridad
- 🔒 **Autenticación requerida**: No hay acceso sin login
- 🔐 **Roles verificados**: Permisos validados en cada acción
- 📱 **Sesiones seguras**: Token management automático

---

## 🎯 Consejos de Uso

### Para Administradoras
1. **Revisar regularmente**: Mantener información del equipo actualizada
2. **Categorizar proyectos**: Usar las categorías predefinidas consistentemente
3. **Documentar habilidades**: Agregar recursos de aprendizaje útiles
4. **Backup regular**: Los datos se sincronizan automáticamente con Firebase

### Para Miembros del Equipo
1. **Mantener perfil actualizado**: Información precisa ayuda al equipo
2. **Habilidades relevantes**: Listar skills técnicas y soft skills
3. **Enlaces profesionales**: Mantener redes sociales profesionales actualizadas

### Para Usuarios
1. **Explorar funcionalidades**: Conocer las capacidades del sistema
2. **Feedback**: Reportar errores o sugerencias a administradoras

---

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

### Dispositivos
- 💻 **Desktop**: Experiencia completa
- 📱 **Móvil**: Responsive design adaptativo
- 📟 **Tablet**: Funcionalidad completa

---

## 🆘 Soporte

**¿Necesitas ayuda?**

1. **Consultar esta documentación** primero
2. **Verificar credenciales de acceso** según tu rol
3. **Probar diferentes navegadores** si hay problemas
4. **Reportar bugs específicos** con pasos para reproducir

---

*Documentación actualizada para ChicasTEC 5 - Unidad 4*
*Sistema Dashboard Código Rosa v1.0*
