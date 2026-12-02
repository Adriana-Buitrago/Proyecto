# Entregable Semana 8 – Autenticación completa
## Proyecto: DJ Sonido y Luces

**Rama:** semana-8  
**Actividad:** Implementación del sistema de autenticación en la aplicación móvil.

---

# Sección 1. Objetivo y alcance

## 1.1. Objetivo

Implementar un sistema de autenticación en la aplicación móvil DJ Sonido y Luces, mediante el uso de JWT, almacenamiento seguro de tokens, administración del estado global de autenticación y navegación protegida.

También se incorporó la configuración del flujo de autorización OAuth 2.0 con PKCE mediante Expo AuthSession, como parte de los mecanismos de autenticación contemplados para esta semana.

## 1.2. Alcance

Durante esta semana se trabajó en la integración de los servicios y componentes necesarios para administrar las sesiones de usuario dentro de la aplicación móvil.

La implementación se enfocó en los siguientes componentes:

- Autenticación mediante JWT.
- Inicio de sesión utilizando Axios.
- Almacenamiento seguro de tokens mediante Expo SecureStore.
- Administración del estado de autenticación con Zustand.
- Renovación de tokens mediante interceptores de Axios.
- Restauración y cierre de sesión.
- Navegación condicional entre pantallas públicas y protegidas.
- Formularios de inicio de sesión y registro.
- Configuración de OAuth 2.0 con PKCE mediante Expo AuthSession.

---

# Sección 2. Implementación del sistema de autenticación

## 2.1. Servicio de autenticación

Se desarrolló el servicio `authService.ts`, ubicado en:

`app-movil/src/services/authService.ts`

Este servicio centraliza las operaciones relacionadas con la autenticación y utiliza Axios para comunicarse con el servicio de demostración DummyJSON.

Se implementaron las siguientes operaciones:

- **Inicio de sesión:** envía las credenciales del usuario mediante una solicitud HTTP.
- **Consulta del usuario autenticado:** utiliza el endpoint `/auth/me` para recuperar los datos del usuario.
- **Renovación de tokens:** utiliza el endpoint `/auth/refresh` para solicitar nuevos tokens de autenticación.

La implementación permite obtener y administrar los datos necesarios para mantener una sesión autenticada dentro de la aplicación.

## 2.2. Almacenamiento seguro de tokens

Se integró Expo SecureStore para almacenar los tokens de autenticación de manera segura en dispositivos nativos.

El almacenamiento contempla:

- Token de acceso (`accessToken`).
- Token de actualización (`refreshToken`).

Se implementaron operaciones para guardar, recuperar y eliminar los tokens durante el ciclo de vida de la sesión.

En la versión web se utiliza almacenamiento alternativo para permitir las pruebas desde el navegador, mientras que en dispositivos nativos se utiliza Expo SecureStore.

Los tokens de autenticación no se almacenan en MMKV ni en AsyncStorage en dispositivos nativos.

## 2.3. Administración del estado global con Zustand

Se desarrolló el almacén:

`app-movil/src/store/useAuthStore.ts`

Este archivo centraliza el estado de autenticación y permite compartir la información de la sesión entre los diferentes componentes de la aplicación.

Se incorporaron las siguientes acciones:

- `login`: realiza el inicio de sesión y establece los datos del usuario autenticado.
- `logout`: finaliza la sesión, elimina los tokens y restablece el estado de autenticación.
- `refreshTokens`: solicita nuevos tokens utilizando el token de actualización.
- `restoreSession`: recupera los tokens almacenados y comprueba la sesión al iniciar la aplicación.

El almacén administra información como el usuario autenticado, los tokens, el estado de autenticación y el estado de carga.

## 2.4. Configuración de interceptores con Axios

Se desarrolló el archivo:

`app-movil/src/services/authInterceptor.ts`

Este componente permite centralizar el manejo de las solicitudes y respuestas HTTP relacionadas con la autenticación.

Se incorporaron las siguientes funcionalidades:

- **Interceptor de solicitudes:** agrega el token de acceso en el encabezado de autorización.
- **Interceptor de respuestas:** identifica las respuestas con código HTTP 401.
- **Renovación de tokens:** intenta actualizar la sesión cuando el token de acceso ha expirado.
- **Reintento de solicitudes:** permite volver a ejecutar la solicitud original después de obtener un nuevo token.
- **Control de actualización:** evita ejecutar múltiples procesos de renovación simultáneos.

---

# Sección 3. Integración de funcionalidades en la aplicación móvil

## 3.1. Pantalla de inicio de sesión

Se desarrolló la pantalla `LoginScreen.tsx`, ubicada en:

`app-movil/src/screens/LoginScreen.tsx`

Esta pantalla permite ingresar las credenciales del usuario para iniciar sesión mediante el servicio de autenticación.

Se integró con el almacén global de Zustand para actualizar el estado de autenticación una vez completado el proceso.

También se incorporaron accesos a las opciones de registro y autorización mediante GitHub.

## 3.2. Pantalla de registro

Se desarrolló la pantalla `RegisterScreen.tsx`, ubicada en:

`app-movil/src/screens/RegisterScreen.tsx`

Esta pantalla permite ingresar los datos necesarios para registrar un usuario.

Se utilizaron React Hook Form y Zod para administrar y validar los campos del formulario.

El registro se conecta con el servicio de demostración DummyJSON. Esta operación permite probar el flujo de registro, pero no representa un sistema de persistencia de usuarios propio del proyecto.

## 3.3. Pantalla de perfil

Se incorporó la pantalla `ProfileScreen.tsx`, ubicada en:

`app-movil/src/screens/ProfileScreen.tsx`

Esta pantalla presenta la información del usuario autenticado y permite ejecutar la acción de cierre de sesión.

De esta manera, se integra la información administrada por Zustand con la interfaz de la aplicación.

## 3.4. Navegación protegida

Se modificó el archivo:

`app-movil/src/navigation/AppNavigator.tsx`

Con el propósito de separar las pantallas de autenticación de las pantallas principales de la aplicación.

Se incorporaron dos estructuras de navegación:

- **AuthStack:** contiene las pantallas de inicio de sesión, registro y autorización de GitHub.
- **AppStack:** contiene las pantallas principales protegidas de la aplicación.

La navegación se determina según el estado de autenticación del usuario.

También se incorporó la restauración de sesión al iniciar la aplicación, permitiendo comprobar los tokens almacenados antes de mostrar las pantallas correspondientes.

Se conservaron las funcionalidades y secciones desarrolladas durante las semanas anteriores.

## 3.5. Configuración de OAuth 2.0 con PKCE

Se desarrolló la pantalla:

`app-movil/src/screens/GitHubAuthScreen.tsx`

Esta implementación utiliza Expo AuthSession y Expo WebBrowser para configurar el proceso de autorización de GitHub mediante OAuth 2.0 con PKCE.

Se incorporaron los siguientes elementos:

- Solicitud de autorización mediante GitHub.
- Uso de `ResponseType.Code` para solicitar el código de autorización.
- Generación del código de desafío y verificador mediante PKCE.
- Configuración del método `S256`.
- Apertura del navegador mediante Expo WebBrowser.
- Configuración de la URI de redirección `djsonidoyluces://oauth`.
- Lectura del identificador público de la aplicación mediante la variable `EXPO_PUBLIC_GITHUB_CLIENT_ID`.

El flujo permite iniciar el proceso de autorización y recibir el código de redirección.

El intercambio del código por tokens de GitHub queda pendiente de completar y verificar. Por lo tanto, esta parte de la implementación se considera configurada, pero no finalizada.

**Consideración de seguridad:** el secreto de cliente de GitHub no debe incluirse directamente en la aplicación móvil.

## 3.6. Actualización de archivos de configuración

Se modificaron los archivos necesarios para incorporar las nuevas dependencias y configuraciones:

- `app-movil/package.json`
- `app-movil/package-lock.json`
- `app-movil/pnpm-lock.yaml`
- `app-movil/app.json`

También se configuró el esquema de redirección de la aplicación y los plugins correspondientes para Expo SecureStore y Expo WebBrowser.

---

# Sección 4. Organización y estructura del código

## 4.1. Separación de responsabilidades

Se organizaron las funcionalidades de autenticación mediante carpetas específicas para servicios, almacenes, pantallas y tipos, evitando concentrar toda la lógica dentro de un único componente.

La estructura desarrollada incluye:

**Pantallas**
- `LoginScreen.tsx`
- `RegisterScreen.tsx`
- `ProfileScreen.tsx`
- `GitHubAuthScreen.tsx`

**Servicios**
- `authService.ts`
- `authInterceptor.ts`

**Almacén global**
- `useAuthStore.ts`

**Tipos**
- `auth.ts`

Esta organización facilita el mantenimiento, la reutilización de código y la separación de responsabilidades dentro de la aplicación móvil.

## 4.2. Tipos de autenticación

Se desarrolló el archivo:

`app-movil/src/types/auth.ts`

Este archivo contiene las estructuras y tipos utilizados durante el proceso de autenticación, entre ellos:

- `User`
- `AuthTokens`
- `LoginCredentials`
- `AuthResponse`
- `RefreshResponse`

La definición de estos tipos permite mantener una estructura consistente en los datos intercambiados entre los servicios y los componentes de la aplicación.

## 4.3. Control de versiones

Los cambios realizados durante la Semana 8 fueron registrados en Git mediante la rama correspondiente y enviados al repositorio remoto.

**Rama:** `semana-8`

**Repositorio:** `https://github.com/Adriana-Buitrago/Proyecto.git`

La publicación de los cambios finalizó correctamente. También se actualizó el README principal para documentar los avances de esta semana.

---

# Sección 5. Verificación de la implementación

## 5.1. Verificación de TypeScript

Se ejecutó el siguiente comando para comprobar los tipos y detectar posibles errores en la implementación:

```bash
pnpm exec tsc --noEmit
```

**Resultado:** la verificación de TypeScript finalizó sin errores.

## 5.2. Verificación del inicio de sesión

Se comprobó el flujo de autentic
