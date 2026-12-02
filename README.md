# DJ / Sonido y Luces

Proyecto desarrollado durante las semanas 1, 2, 3, 4, 5, 6 y 7 del bootcamp. Incluye una aplicaciÃ³n mÃ³vil construida con React Native, Expo y TypeScript, y un backend desarrollado con Node.js, Express y PostgreSQL.

## Dominio

AplicaciÃ³n de gestiÃ³n para un servicio de DJ, sonido e iluminaciÃ³n. El modelo contempla cuatro entidades principales:

- `events`: tipos de eventos y servicios ofrecidos.
- `equipment`: equipos disponibles para eventos.
- `clients`: personas o empresas que contratan el servicio.
- `bookings`: reservas que relacionan cliente, evento, fecha y precio.

## TecnologÃ­as utilizadas

### AplicaciÃ³n mÃ³vil

- React Native.
- Expo.
- TypeScript.
- React Navigation 7.
- Zustand.
- React Hook Form.
- Zod.
- @hookform/resolvers.
- TanStack Query.
- @tanstack/react-query-persist-client.
- @tanstack/query-async-storage-persister.
- @react-native-async-storage/async-storage.
- react-native-mmkv.
- expo-secure-store.
- pnpm.

### Backend e infraestructura

- Node.js.
- Express.
- PostgreSQL.
- Docker y Docker Compose.
- Render PostgreSQL.
- Render Web Service para el despliegue pÃºblico de la API.
- SHA-256 para verificar la integridad de los datos.

---

# Desarrollo por semanas

## Semana 1 â€” Componentes bÃ¡sicos

Muestra tarjetas de eventos utilizando:

- `View`
- `Text`
- `Image`
- `ScrollView`
- `Pressable`
- Flexbox.

## Semana 2 â€” CatÃ¡logo y bÃºsqueda

Implementa un catÃ¡logo de equipos con:

- `FlatList` para mostrar los equipos.
- `TextInput` para realizar bÃºsquedas en tiempo real.
- `useMemo` y `useCallback`.
- Estado vacÃ­o cuando no hay resultados.
- `KeyboardAvoidingView` para mejorar la experiencia de bÃºsqueda.

## Semana 3 â€” NavegaciÃ³n con React Navigation

Implementa la navegaciÃ³n entre las secciones de Eventos y Equipos, con pantallas de listado y detalle.

- **NavegaciÃ³n por pestaÃ±as (Bottom Tabs):** permite cambiar entre las secciones de Eventos y Equipos.
- **NavegaciÃ³n Stack:** permite acceder al detalle de un evento o equipo seleccionado.
- **Listado de eventos:** muestra informaciÃ³n como nombre, fecha, ubicaciÃ³n y descripciÃ³n.
- **CatÃ¡logo de equipos:** presenta los equipos disponibles, su categorÃ­a, precio por dÃ­a y descripciÃ³n.
- **Paso de parÃ¡metros:** permite identificar el evento o equipo seleccionado y mostrar su informaciÃ³n.
- **Datos de prueba:** utiliza datos locales almacenados en `src/data/mockData.ts`.
- **TypeScript:** organiza los tipos y parÃ¡metros de navegaciÃ³n en `src/types/navigation.ts`.
- **Safe Area:** adapta las pantallas para respetar las Ã¡reas seguras del dispositivo.

## Semana 4 â€” Estado global con Zustand

Implementa Zustand para administrar el estado global de los equipos guardados, permitiendo compartir informaciÃ³n entre diferentes pantallas sin necesidad de pasar propiedades manualmente.

### Funcionalidades implementadas

- **Estado global:** creaciÃ³n del almacÃ©n `savedStore.ts` utilizando Zustand.
- **Guardar equipos:** permite agregar equipos seleccionados a la lista de guardados.
- **Evitar duplicados:** comprueba si un equipo ya estÃ¡ guardado antes de agregarlo.
- **Eliminar equipos:** permite quitar equipos de la lista de guardados.
- **Consultar estado:** utiliza `isItemSaved` para comprobar si un equipo estÃ¡ guardado.
- **Pantalla de guardados:** muestra los equipos almacenados y permite eliminarlos.
- **Contador dinÃ¡mico:** muestra en la pestaÃ±a Guardados la cantidad de equipos almacenados y se actualiza automÃ¡ticamente.
- **Estado vacÃ­o:** presenta un mensaje cuando no existen equipos guardados.
- **NavegaciÃ³n:** incorpora las pestaÃ±as Eventos, Equipos y Guardados, manteniendo las pantallas de detalle.

### Estructura de archivos principales

```text
src/
â”œâ”€â”€ data/
â”‚   â””â”€â”€ mockData.ts
â”œâ”€â”€ navigation/
â”‚   â””â”€â”€ AppNavigator.tsx
â”œâ”€â”€ screens/
â”‚   â”œâ”€â”€ EquipmentDetailScreen.tsx
â”‚   â”œâ”€â”€ EquipmentScreen.tsx
â”‚   â”œâ”€â”€ EventDetailScreen.tsx
â”‚   â”œâ”€â”€ EventsScreen.tsx
â”‚   â””â”€â”€ SavedScreen.tsx
â”œâ”€â”€ store/
â”‚   â””â”€â”€ savedStore.ts
â””â”€â”€ types/
    â””â”€â”€ navigation.ts
```

### GestiÃ³n del estado global

El archivo `src/store/savedStore.ts` contiene:

- `savedItems`: almacena los equipos guardados.
- `addItem`: agrega un equipo a la lista.
- `removeItem`: elimina un equipo mediante su identificador.
- `isItemSaved`: comprueba si un equipo ya se encuentra guardado.

La informaciÃ³n de los equipos guardados se administra mediante Zustand en memoria.

## Semana 5 â€” Backend, Docker y migraciÃ³n a Render

Durante esta semana se implementÃ³ una infraestructura backend para complementar el proyecto.

### Backend

Se desarrollÃ³ una API utilizando Node.js y Express, conectada a PostgreSQL.

Funcionalidades implementadas:

- Consulta de eventos.
- Consulta de equipos.
- VerificaciÃ³n de disponibilidad de la API.
- ComprobaciÃ³n de conexiÃ³n con PostgreSQL.
- Consulta de informaciÃ³n almacenada en Render.

### Despliegue pÃºblico de la API

La API se encuentra desplegada en Render:

[https://dj-sonido-luces-api.onrender.com](https://dj-sonido-luces-api.onrender.com/)

La aplicaciÃ³n mÃ³vil utiliza esta direcciÃ³n para consultar los eventos y equipos.

### Endpoints disponibles

| **MÃ©todo** | **Endpoint** | **DescripciÃ³n** |
|---|---|---|
| GET | `/` | Verifica la respuesta general de la API |
| GET | `/api/health` | Comprueba la conexiÃ³n con PostgreSQL principal |
| GET | `/api/events` | Consulta los eventos |
| GET | `/api/equipment` | Consulta los equipos |
| GET | `/api/cloud/events` | Consulta los eventos en Render |
| GET | `/api/cloud/equipment` | Consulta los equipos en Render |

### ConfiguraciÃ³n con Docker

Se configuraron dos servicios mediante `backend/deploy/compose.prod.yaml`:

**PostgreSQL**

- Imagen `postgres:17-alpine`.
- Volumen persistente para los datos.
- Healthcheck mediante `pg_isready`.
- PolÃ­tica de reinicio `unless-stopped`.

**API**

- ConstrucciÃ³n mediante Dockerfile.
- Puerto 3000.
- Dependencia de PostgreSQL con condiciÃ³n `service_healthy`.
- Healthcheck mediante `/api/health`.
- PolÃ­tica de reinicio `unless-stopped`.

### Healthchecks y rotaciÃ³n de logs

Se configuraron comprobaciones de salud para los servicios:

- PostgreSQL utiliza `pg_isready`.
- La API consulta `/api/health`.

TambiÃ©n se configurÃ³ la rotaciÃ³n de logs mediante el controlador `json-file`:

- TamaÃ±o mÃ¡ximo por archivo: 10 MB.
- Cantidad mÃ¡xima de archivos: 3.

### Variables de entorno

El archivo `backend/.env.example` contiene las variables necesarias para configurar el entorno:

- `NODE_ENV`
- `PORT`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `DATABASE_URL`
- `CLOUD_DATABASE_URL`

Las credenciales reales se mantienen en el archivo `.env`, excluido del control de versiones mediante `.gitignore`.

### InstalaciÃ³n y ejecuciÃ³n del backend

Ingresar a la carpeta del backend:

```bash
cd backend
```

Instalar dependencias:

```bash
pnpm install
```

Crear el archivo `.env` a partir de `.env.example` y configurar las credenciales correspondientes.

Iniciar los servicios:

```bash
docker compose --env-file .env -f deploy/compose.prod.yaml up -d --build
```

Consultar el estado de los contenedores:

```bash
docker compose --env-file .env -f deploy/compose.prod.yaml ps
```

Detener los servicios:

```bash
docker compose --env-file .env -f deploy/compose.prod.yaml down
```

### Pruebas automatizadas

Para ejecutar las pruebas:

```bash
pnpm test
```

Se verificaron los siguientes aspectos:

1. La API responde correctamente.
2. La API devuelve los 4 eventos.
3. La API devuelve los 12 equipos.
4. El endpoint de salud confirma la conexiÃ³n con PostgreSQL.

**Resultado: 4 pruebas aprobadas y 0 fallidas.**

### Smoke test

Para ejecutar las pruebas de disponibilidad:

```bash
sh scripts/smoke-test.sh
```

Resultados obtenidos:

- API y PostgreSQL disponibles.
- 4 eventos consultados.
- 12 equipos consultados.

**Resultado general: smoke test aprobado.**

### IntegraciÃ³n de la aplicaciÃ³n mÃ³vil con la API

Se creÃ³ el servicio `src/services/api.ts`, encargado de consultar la API y adaptar los nombres de los campos recibidos desde PostgreSQL a los tipos utilizados por TypeScript.

Las pantallas `EventsScreen.tsx` y `EquipmentScreen.tsx` consultan los siguientes endpoints:

- `/api/events`: carga los eventos desde el backend.
- `/api/equipment`: carga los equipos desde el backend.

Se conservaron el diseÃ±o de las pantallas, el buscador del catÃ¡logo, los estados de carga y error, y la navegaciÃ³n existente.

La integraciÃ³n fue comprobada mediante la ejecuciÃ³n de TypeScript con `pnpm exec tsc --noEmit`, sin errores.

### MigraciÃ³n de datos a Render

Se realizÃ³ la migraciÃ³n de los datos iniciales desde PostgreSQL local hacia una base de datos PostgreSQL administrada en Render.

| **Tabla** | **Registros en origen** | **Registros en destino** |
|---|---:|---:|
| `events` | 4 | 4 |
| `equipment` | 12 | 12 |
| **Total** | **16** | **16** |

La migraciÃ³n se ejecutÃ³ mediante:

```text
scripts/migrate-to-render.js
```

Posteriormente, se verificÃ³ la integridad de los datos mediante comparaciÃ³n de hashes SHA-256 utilizando:

```text
scripts/verify-migration.js
```

Los hashes de origen y destino coincidieron en ambas tablas.

### Pruebas posteriores a la migraciÃ³n

Se realizaron consultas desde la API hacia PostgreSQL en Render:

| **Endpoint** | **Resultado** |
|---|---|
| `/api/cloud/events` | HTTP 200; 4 eventos recibidos |
| `/api/cloud/equipment` | HTTP 200; 12 equipos recibidos |

Las dos consultas finalizaron correctamente.

La evidencia detallada de la migraciÃ³n se encuentra en:

```text
backend/evidence/migration-verification.txt
```

El documento de entrega de la Semana 5 se encuentra en:

```text
entregable-s05-configuracion-y-verificacion.md
```

### Diferencias entre los entornos

| **CaracterÃ­stica** | **Origen local** | **Destino** |
|---|---|---|
| Motor | PostgreSQL | PostgreSQL |
| VersiÃ³n | 17 | 18 |
| Infraestructura | Docker local | Render |
| AdministraciÃ³n | Local | Servicio administrado |

La migraciÃ³n de las tablas y sus registros se completÃ³ correctamente, y los hashes SHA-256 confirmaron la coincidencia de los datos.

### Estrategia de reversiÃ³n

Se conservÃ³ la base de datos local original despuÃ©s de la migraciÃ³n.

En caso de presentarse problemas con la base de datos en Render, se contempla:

1. Mantener disponible la base de datos local.
2. Restaurar la conexiÃ³n principal mediante `DATABASE_URL`.
3. Reiniciar el servicio de la API.
4. Comprobar `/api/health`.
5. Ejecutar nuevamente las pruebas funcionales y el smoke test.

Esta estrategia estÃ¡ documentada como procedimiento previsto; no se ha registrado una ejecuciÃ³n de rollback.

## Semana 6 â€” Formularios y validaciones con React Hook Form y Zod

Durante esta semana se mejorÃ³ la gestiÃ³n de equipos de la aplicaciÃ³n mÃ³vil mediante formularios reutilizables, validaciones de datos y conexiÃ³n con los servicios del backend.

### Formularios reutilizables

Se implementÃ³ un sistema de formularios compartidos para registrar y editar equipos.

Funcionalidades implementadas:

- **React Hook Form:** administraciÃ³n del estado de los formularios y control de los campos.
- **Zod:** definiciÃ³n de esquemas para validar los datos ingresados.
- **@hookform/resolvers:** integraciÃ³n entre React Hook Form y Zod.
- **EquipmentForm.tsx:** componente reutilizable para crear y editar equipos.
- **FormField.tsx:** componente para representar campos de entrada con sus respectivos mensajes de validaciÃ³n.
- **equipmentSchema.ts:** esquema de validaciÃ³n para los datos de los equipos.

### Validaciones implementadas

Se establecieron reglas para garantizar que la informaciÃ³n ingresada sea correcta:

- El nombre del equipo es obligatorio y tiene un lÃ­mite de caracteres.
- La categorÃ­a debe estar seleccionada.
- La marca es obligatoria.
- La cantidad debe ser un nÃºmero entero igual o superior a cero.
- El estado del equipo es obligatorio.
- El precio por dÃ­a debe ser un nÃºmero entero igual o superior a cero.
- La descripciÃ³n es obligatoria y tiene un lÃ­mite de caracteres.

Los campos incorrectos muestran mensajes de error en espaÃ±ol y resaltan visualmente el campo que requiere correcciÃ³n.

### CreaciÃ³n y ediciÃ³n de equipos

Se ampliaron las funcionalidades del catÃ¡logo para permitir administrar los equipos desde la aplicaciÃ³n mÃ³vil.

- **Crear equipos:** permite registrar nuevos equipos mediante un formulario validado y enviar la informaciÃ³n al backend.
- **Editar equipos:** permite recuperar los datos de un equipo existente, precargar el formulario y actualizar su informaciÃ³n.
- **Detalle del equipo:** se mantiene la consulta de informaciÃ³n y se incorpora el acceso a la ediciÃ³n.
- **Estados de carga:** se bloquean las acciones durante el envÃ­o de informaciÃ³n para evitar operaciones repetidas.
- **Manejo de errores:** se muestran mensajes cuando ocurre algÃºn problema durante la creaciÃ³n o actualizaciÃ³n.

### NavegaciÃ³n

Se actualizÃ³ `AppNavigator.tsx` para incorporar la pantalla `EquipmentEditScreen.tsx` y sus parÃ¡metros de navegaciÃ³n en `navigation.ts`.

### Dependencias incorporadas

| **Dependencia** | **FunciÃ³n** |
|---|---|
| `react-hook-form` | AdministraciÃ³n de formularios |
| `zod` | ValidaciÃ³n y transformaciÃ³n de datos |
| `@hookform/resolvers` | IntegraciÃ³n de Zod con React Hook Form |

### Archivos principales incorporados o modificados

```text
src/
â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ EquipmentForm.tsx
â”‚   â””â”€â”€ FormField.tsx
â”œâ”€â”€ schemas/
â”‚   â””â”€â”€ equipmentSchema.ts
â”œâ”€â”€ screens/
â”‚   â”œâ”€â”€ EquipmentScreen.tsx
â”‚   â”œâ”€â”€ EquipmentDetailScreen.tsx
â”‚   â””â”€â”€ EquipmentEditScreen.tsx
â”œâ”€â”€ services/
â”‚   â””â”€â”€ api.ts
â”œâ”€â”€ navigation/
â”‚   â””â”€â”€ AppNavigator.tsx
â””â”€â”€ types/
    â””â”€â”€ navigation.ts
```

### Pruebas y verificaciÃ³n

Se realizaron pruebas funcionales en los siguientes entornos:

- Navegador web.
- Dispositivo Android mediante Expo Go.

Se verificaron las siguientes operaciones:

1. Consulta del catÃ¡logo de equipos.
2. CreaciÃ³n de equipos.
3. EdiciÃ³n de equipos existentes.
4. ValidaciÃ³n de campos obligatorios.
5. Rechazo de cantidades y precios negativos.
6. Rechazo de valores decimales en campos enteros.
7. VisualizaciÃ³n de mensajes de validaciÃ³n.
8. NavegaciÃ³n entre el listado, el detalle y la ediciÃ³n.

TambiÃ©n se ejecutÃ³ el siguiente comando para verificar los tipos de TypeScript:

```bash
pnpm exec tsc --noEmit
```

**Resultado:** las pruebas funcionales se completaron correctamente en navegador y dispositivo mÃ³vil. La verificaciÃ³n de TypeScript finalizÃ³ sin errores.

### Resultado de la Semana 6

La aplicaciÃ³n cuenta con formularios reutilizables, validaciones centralizadas mediante Zod y funcionalidades de creaciÃ³n y ediciÃ³n de equipos conectadas con el backend. Las pruebas se realizaron satisfactoriamente en navegador y dispositivo mÃ³vil.

## Semana 7 â€” Persistencia local

Durante esta semana se implementaron mecanismos de almacenamiento local en la aplicaciÃ³n mÃ³vil DJ Sonido y Luces, utilizando AsyncStorage, MMKV y Expo SecureStore. TambiÃ©n se incorporÃ³ TanStack Query para administrar las consultas y conservar informaciÃ³n en cachÃ©.

### Persistencia de consultas con AsyncStorage y TanStack Query

Se implementÃ³ un sistema de persistencia de la cachÃ© de consultas mediante TanStack Query y AsyncStorage.

Funcionalidades implementadas:

- **TanStack Query:** administraciÃ³n de las consultas y estados de carga de eventos y equipos.
- **PersistQueryClientProvider:** integraciÃ³n del proveedor encargado de recuperar y conservar la cachÃ© de consultas.
- **AsyncStorage:** almacenamiento persistente de la informaciÃ³n de la cachÃ© en el dispositivo.
- **Persistencia de eventos:** conserva la informaciÃ³n consultada desde el backend para facilitar su disponibilidad posterior.
- **Persistencia de equipos:** permite recuperar la informaciÃ³n previamente consultada desde el almacenamiento local.
- **ConfiguraciÃ³n de cachÃ©:** se establecieron tiempos de conservaciÃ³n y actualizaciÃ³n de la informaciÃ³n.

Las pantallas `EventsScreen.tsx` y `EquipmentScreen.tsx` utilizan `useQuery` para consultar los datos y administrar los estados de carga y error.

La configuraciÃ³n principal se encuentra en:

- `src/services/queryClient.ts`
- `src/services/queryPersistence.ts`
- `App.tsx`

### Preferencias de usuario con MMKV

Se incorporÃ³ MMKV como mecanismo de almacenamiento local sÃ­ncrono para guardar las preferencias de la aplicaciÃ³n.

Funcionalidades implementadas:

- **Almacenamiento sÃ­ncrono:** configuraciÃ³n de MMKV mediante `createMMKV`.
- **Preferencia de tema:** permite seleccionar entre tema claro y oscuro.
- **Preferencias de notificaciones:** permite activar o desactivar las notificaciones.
- **Persistencia de preferencias:** los valores se almacenan localmente para conservar la configuraciÃ³n del usuario.
- **Hook personalizado:** se creÃ³ `usePreferences.ts` para centralizar la lectura y actualizaciÃ³n de las preferencias.

La configuraciÃ³n del almacenamiento se encuentra en `src/services/storage.ts`.

### Almacenamiento seguro con Expo SecureStore

Se implementÃ³ Expo SecureStore para almacenar informaciÃ³n sensible de manera protegida en el dispositivo.

Funcionalidades implementadas:

- **Guardar informaciÃ³n segura:** permite almacenar una clave de acceso del administrador.
- **Recuperar informaciÃ³n:** permite consultar la informaciÃ³n previamente guardada.
- **Eliminar informaciÃ³n:** permite eliminar los datos almacenados de forma segura.
- **Hook personalizado:** se creÃ³ `useSecureStorage.ts` para administrar las operaciones de almacenamiento seguro.
- **Servicio de almacenamiento:** se implementÃ³ `secureStorage.ts` para centralizar las operaciones de SecureStore.

### Pantalla de configuraciÃ³n

Se incorporÃ³ una nueva pantalla denominada `SettingsScreen.tsx`, integrada a la navegaciÃ³n principal de la aplicaciÃ³n.

La pantalla permite:

- Cambiar la preferencia de tema.
- Activar y desactivar las notificaciones.
- Guardar una clave de acceso del administrador.
- Consultar si existe una clave almacenada.
- Eliminar la clave guardada.

Se agregÃ³ una cuarta pestaÃ±a denominada **ConfiguraciÃ³n**, manteniendo las secciones existentes de Eventos, Equipos y Guardados.

### Dependencias incorporadas

| **Dependencia** | **FunciÃ³n** |
|---|---|
| `@react-native-async-storage/async-storage` | Almacenamiento persistente asÃ­ncrono |
| `react-native-mmkv` | Almacenamiento local sÃ­ncrono de preferencias |
| `expo-secure-store` | Almacenamiento seguro de informaciÃ³n sensible |
| `@tanstack/react-query` | AdministraciÃ³n de consultas y cachÃ© |
| `@tanstack/react-query-persist-client` | Persistencia de la cachÃ© de consultas |
| `@tanstack/query-async-storage-persister` | Adaptador de persistencia con AsyncStorage |

### Archivos principales incorporados o modificados

```text
app-movil/
â”œâ”€â”€ App.tsx
â””â”€â”€ src/
    â”œâ”€â”€ hooks/
    â”‚   â”œâ”€â”€ usePreferences.ts
    â”‚   â””â”€â”€ useSecureStorage.ts
    â”œâ”€â”€ navigation/
    â”‚   â””â”€â”€ AppNavigator.tsx
    â”œâ”€â”€ screens/
    â”‚   â”œâ”€â”€ EventsScreen.tsx
    â”‚   â”œâ”€â”€ EquipmentScreen.tsx
    â”‚   â””â”€â”€ SettingsScreen.tsx
    â””â”€â”€ services/
        â”œâ”€â”€ queryClient.ts
        â”œâ”€â”€ queryPersistence.ts
        â”œâ”€â”€ secureStorage.ts
        â””â”€â”€ storage.ts
```

### ConfiguraciÃ³n y ejecuciÃ³n en Android

Se generÃ³ el proyecto nativo de Android mediante Expo Prebuild para incorporar las dependencias que requieren cÃ³digo nativo, especialmente MMKV.

Para preparar el entorno se requiere:

- Android Studio.
- Android SDK y Android SDK Platform-Tools.
- Java Development Kit.
- Un emulador Android o dispositivo fÃ­sico compatible.

Comandos principales de ejecuciÃ³n:

```bash
cd app-movil
pnpm install
pnpm exec expo prebuild --platform android
pnpm exec expo run:android
```

**Nota:** MMKV requiere una compilaciÃ³n nativa. Por esta razÃ³n, la aplicaciÃ³n debe ejecutarse mediante un desarrollo nativo y no Ãºnicamente desde Expo Go.

### Pruebas y verificaciÃ³n

Se ejecutÃ³ la comprobaciÃ³n de TypeScript mediante:

```bash
pnpm exec tsc --noEmit
```

**Resultado:** la verificaciÃ³n de TypeScript finalizÃ³ sin errores.

### Resultado de la Semana 7

La aplicaciÃ³n incorpora tres mecanismos de almacenamiento local con propÃ³sitos diferentes: AsyncStorage para conservar la cachÃ© de consultas, MMKV para las preferencias de usuario y Expo SecureStore para informaciÃ³n sensible.

AdemÃ¡s, se integrÃ³ TanStack Query en las pantallas de eventos y equipos, y se agregÃ³ una pantalla de configuraciÃ³n para administrar las preferencias y la informaciÃ³n segura del usuario.

---

# Estructura general del proyecto

```text
Proyecto/
â”œâ”€â”€ app-movil/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ data/
â”‚   â”‚   â”œâ”€â”€ hooks/
â”‚   â”‚   â”œâ”€â”€ navigation/
â”‚   â”‚   â”œâ”€â”€ schemas/
â”‚   â”‚   â”œâ”€â”€ screens/
â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ store/
â”‚   â”‚   â””â”€â”€ types/
â”‚   â”œâ”€â”€ android/
â”‚   â”œâ”€â”€ package.json
â”‚   â”œâ”€â”€ pnpm-lock.yaml
â”‚   â””â”€â”€ README.md
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ database/
â”‚   â”œâ”€â”€ deploy/
â”‚   â”œâ”€â”€ evidence/
â”‚   â”œâ”€â”€ scripts/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â””â”€â”€ server.js
â”‚   â”œâ”€â”€ tests/
â”‚   â”œâ”€â”€ .env.example
â”‚   â”œâ”€â”€ Dockerfile
â”‚   â””â”€â”€ package.json
â”œâ”€â”€ .gitignore
â”œâ”€â”€ README.md
â”œâ”€â”€ entregable-s05-configuracion-y-verificacion.md
â””â”€â”€ entregable-s07-persistencia-local.md
```

# Decisiones de diseÃ±o

- Se utiliza una identidad visual oscura con acentos violetas y cian, inspirada en escenarios y luces de DJ.
- `mockData.ts` conserva los tipos de datos utilizados por la aplicaciÃ³n y los datos de prueba originales.
- Las pantallas de eventos y equipos consultan la API pÃºblica desplegada en Render.
- El servicio `src/services/api.ts` adapta los datos recibidos del backend a los tipos de TypeScript.
- Los IDs son Ãºnicos y estables para que `FlatList` utilice `keyExtractor` correctamente.
- Se mantiene una organizaciÃ³n modular mediante carpetas para datos, navegaciÃ³n, pantallas, almacenamiento global, hooks, esquemas de validaciÃ³n, componentes y tipos.
- Los formularios de equipos utilizan React Hook Form para administrar los campos y Zod para validar la informaciÃ³n.
- Se reutilizan componentes para mantener una estructura consistente en los formularios de creaciÃ³n y ediciÃ³n.
- Se conserva una identidad visual uniforme entre las pantallas de listado, detalle y ediciÃ³n de equipos.
- Se utiliza TanStack Query para administrar las consultas y la cachÃ© de datos.
- AsyncStorage conserva la cachÃ© de consultas para facilitar la disponibilidad de los datos.
- MMKV almacena las preferencias de usuario mediante operaciones sÃ­ncronas.
- Expo SecureStore protege la informaciÃ³n sensible almacenada en el dispositivo.

# Estado actual del proyecto

El proyecto cuenta con ocho semanas de desarrollo:

- **Semanas 1 a 4:** aplicaciÃ³n mÃ³vil con componentes, catÃ¡logo, navegaciÃ³n y gestiÃ³n de estado global mediante Zustand.
- **Semana 5:** backend con Node.js y Express, PostgreSQL, Docker, pruebas funcionales y migraciÃ³n de datos verificada en Render.
- **Semana 6:** formularios reutilizables, validaciones con React Hook Form y Zod, creaciÃ³n y ediciÃ³n de equipos conectadas con el backend.
- **Semana 7:** persistencia local mediante AsyncStorage, MMKV y Expo SecureStore, integraciÃ³n de TanStack Query y pantalla de configuraciÃ³n.

La migraciÃ³n de datos estÃ¡ completada y verificada. La API estÃ¡ desplegada pÃºblicamente en Render y las pantallas de eventos y equipos de la aplicaciÃ³n mÃ³vil estÃ¡n integradas con ella.

La aplicaciÃ³n permite consultar, crear y editar equipos, gestionar equipos guardados, validar formularios y conservar informaciÃ³n mediante mecanismos de almacenamiento local.

El proyecto mantiene una arquitectura modular, con separaciÃ³n entre la aplicaciÃ³n mÃ³vil, los servicios de backend, los componentes de interfaz, la navegaciÃ³n, los hooks y los mecanismos de almacenamiento.
---

## Semana 8 — Autenticación completa

Durante esta semana se incorporó un sistema de autenticación para proteger el acceso a las secciones de la aplicación móvil DJ Sonido y Luces.

### Autenticación mediante JWT

Se implementó el inicio de sesión utilizando la API de prueba DummyJSON y autenticación mediante JSON Web Tokens (JWT).

Funcionalidades implementadas:

- **Inicio de sesión:** envío de credenciales al endpoint `/auth/login` de DummyJSON.
- **Access Token:** recepción y almacenamiento del token de acceso.
- **Refresh Token:** recepción y almacenamiento del token de renovación.
- **Consulta del usuario autenticado:** utilización del endpoint `/auth/me` para recuperar la información del usuario.
- **Cierre de sesión:** eliminación de los tokens almacenados y limpieza del estado de autenticación.
- **Restauración de sesión:** recuperación de los tokens almacenados al iniciar la aplicación.

### Almacenamiento de tokens

Se incorporó Expo SecureStore para almacenar los tokens de autenticación de forma segura en dispositivos Android e iOS.

En la plataforma web se utiliza AsyncStorage como alternativa de almacenamiento, debido a las diferencias de soporte entre plataformas.

Los tokens de autenticación no se almacenan en MMKV.

### Gestión del estado global con Zustand

Se creó el almacén `useAuthStore.ts` para centralizar el estado de autenticación.

Acciones implementadas:

- `login`: autentica al usuario y guarda los tokens recibidos.
- `logout`: cierra la sesión y limpia los datos de autenticación.
- `refreshTokens`: solicita nuevos tokens utilizando el refresh token.
- `restoreSession`: recupera y valida la sesión almacenada.

El estado también administra la información del usuario, los tokens, el estado de autenticación y la carga inicial.

### Interceptor de Axios

Se implementó `authInterceptor.ts` para centralizar las solicitudes autenticadas.

Funcionalidades:

- Incorporación automática del access token en las solicitudes.
- Detección de respuestas HTTP 401.
- Solicitud de renovación de tokens cuando corresponde.
- Reintento de la solicitud original después de una renovación exitosa.
- Control de solicitudes simultáneas de renovación para reutilizar el mismo proceso.

### Navegación protegida

Se actualizó `AppNavigator.tsx` para separar las pantallas de autenticación de las secciones principales de la aplicación.

- **Auth Stack:** contiene las pantallas de Login y Register, además del acceso a la configuración de GitHub.
- **App Stack:** permite acceder a las secciones principales cuando existe una sesión autenticada.
- **Restauración inicial:** comprueba la sesión antes de mostrar la navegación correspondiente.
- **Perfil:** presenta la información del usuario autenticado y permite cerrar sesión.

Se conservaron las secciones existentes de Eventos, Equipos, Guardados y Configuración.

### Formularios de autenticación

Se incorporaron las pantallas:

- `LoginScreen.tsx`: formulario de inicio de sesión.
- `RegisterScreen.tsx`: formulario de registro con React Hook Form y Zod.
- `ProfileScreen.tsx`: información del usuario autenticado y cierre de sesión.

El registro utiliza el endpoint de prueba `/users/add` de DummyJSON. Este servicio simula la creación de usuarios y no representa un registro persistente en una base de datos.

### Configuración de OAuth PKCE con GitHub

Se incorporó `GitHubAuthScreen.tsx` utilizando Expo AuthSession y Expo WebBrowser.

Configuración implementada:

- Solicitud de autorización de GitHub.
- Uso del flujo Authorization Code con PKCE.
- Generación de un código de desafío mediante el método S256.
- Configuración de los permisos `read:user` y `user:email`.
- Configuración del esquema de redirección de la aplicación.
- Recepción de la respuesta de autorización.

**Nota:** la solicitud PKCE y la redirección están configuradas. El intercambio del código de autorización por tokens y la finalización de la autenticación con GitHub todavía requieren implementación y validación adicionales. No se almacena un secreto de cliente en la aplicación móvil.

Para probar la integración nativa se requiere una compilación de desarrollo compatible con el esquema personalizado de la aplicación. Expo Go no es suficiente para validar este flujo.

### Dependencias incorporadas

| Dependencia | Función |
|---|---|
| `axios` | Comunicación HTTP y solicitudes autenticadas |
| `zustand` | Gestión global del estado de autenticación |
| `expo-secure-store` | Almacenamiento seguro de tokens en Android e iOS |
| `react-hook-form` | Administración de formularios |
| `zod` | Validación de datos |
| `@hookform/resolvers` | Integración de Zod con React Hook Form |
| `expo-auth-session` | Configuración del flujo OAuth PKCE |
| `expo-web-browser` | Autorización mediante navegador |
| `expo-crypto` | Funcionalidades criptográficas utilizadas por Expo |

### Archivos principales incorporados o modificados

```text
app-movil/
├── app.json
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── screens/
│   │   ├── GitHubAuthScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── RegisterScreen.tsx
│   ├── services/
│   │   ├── authInterceptor.ts
│   │   └── authService.ts
│   ├── store/
│   │   └── useAuthStore.ts
│   └── types/
│       └── auth.ts
├── package.json
└── pnpm-lock.yaml
```

### Configuración de variables de entorno

Se utiliza un archivo `.env` para configurar el Client ID público de GitHub:

```env
EXPO_PUBLIC_GITHUB_CLIENT_ID=tu_client_id
```

El archivo `.env` se mantiene excluido del control de versiones para evitar publicar configuraciones locales. No se debe incluir un Client Secret en la aplicación móvil.

### Pruebas y verificación

Se ejecutó el siguiente comando para comprobar los tipos de TypeScript:

```bash
pnpm exec tsc --noEmit
```

**Resultado:** la comprobación finalizó sin errores.

También se comprobó la configuración de Git y se confirmó que el archivo `.env` está excluido del repositorio.

La ejecución nativa en Android y la validación integral del flujo OAuth PKCE quedan pendientes de comprobación.

### Resultado de la Semana 8

La aplicación incorpora una estructura de autenticación con JWT, administración de sesión mediante Zustand, almacenamiento de tokens, renovación mediante interceptor Axios y navegación protegida.

También se incorporaron las pantallas de inicio de sesión, registro y perfil, junto con la configuración inicial de OAuth PKCE para GitHub.

Se conserva la funcionalidad desarrollada durante las semanas anteriores y se integra la autenticación a la estructura existente del proyecto.
