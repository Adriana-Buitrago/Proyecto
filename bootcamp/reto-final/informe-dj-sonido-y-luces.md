# Informe de rescate — DJ Sonido y Luces

| Dato | Valor |
|---|---|
| Slug | dj-sonido-y-luces |
| Entidad | Equipo (/equipos): marca, precio, tipo |
| Inicio | 4/12/2026, 20:10:42 |
| Generado | 4/12/2026, 22:04:42 |
| XP / nivel | 1040 XP · 🏆 Leyenda de la demo |
| Insignias | 🧱 Maestro Flexbox, 📜 Domador de listas, 🧭 Navegante, 🐻 Oso de Zustand, 📡 Señal clara, 📝 Validador, 💾 Memoria de elefante, 🔐 Guardián de tokens, 👾 Cazajefes, 🎯 Francotirador, ⚡ Relámpago, 📓 Cronista |
| Jefe final | 5.9 min |
| Huella del código | 6b7e41d56a02965a |
| API | 126 peticiones · 1 registros creados · 25 refresh |
| Variantes | 01110121 |

## Misiones

| # | Misión | Superada | Pistas |
|:---:|---|---|:---:|
| 1 | Tarjeta en forma | ✅ 4/12/2026, 20:23:07 (min 12) | 0 |
| 2 | Lista y buscador | ✅ 4/12/2026, 20:26:36 (min 16) | 0 |
| 3 | Rutas perdidas | ✅ 4/12/2026, 20:32:35 (min 22) | 0 |
| 4 | Estrella rebelde | ✅ 4/12/2026, 20:37:26 (min 27) | 0 |
| 5 | Datos frescos | ✅ 4/12/2026, 20:48:26 (min 38) | 0 |
| 6 | Formulario blindado | ✅ 4/12/2026, 21:06:33 (min 56) | 0 |
| 7 | Memoria de favoritos | ✅ 4/12/2026, 21:12:23 (min 62) | 0 |
| 8 | Sesión inmortal | ✅ 4/12/2026, 21:30:36 (min 80) | 1 |
| 👾 | Jefe final: la API hostil | ✅ 4/12/2026, 21:39:51 (min 89) | 0 |

## Bitácora

# Bitácora de rescate — DJ Sonido y Luces

> En cada misión se registran las actividades realizadas, las soluciones implementadas y los resultados obtenidos durante las pruebas de la aplicación.

### Misión 1

En la aplicación DJ Sonido y Luces corregí la distribución de las tarjetas de equipos para mejorar su presentación visual. Cambié la propiedad `flexDirection` de `column` a `row`, logrando organizar horizontalmente el avatar, la marca, el precio y la estrella de favoritos. También verifiqué que los elementos aprovecharan correctamente el espacio disponible y que la inicial del equipo permaneciera centrada.

### Misión 2

Corregí el funcionamiento del buscador del catálogo de equipos, incorporando `onChangeText` para actualizar el estado de búsqueda a medida que escribo. Además, revisé la configuración de `FlatList` y comprobé que cada equipo fuera identificado mediante su identificador único con `keyExtractor`. Con estos ajustes, la búsqueda y la presentación de los registros funcionan correctamente.

### Misión 3

Solucioné los problemas de navegación entre el listado de equipos y la pantalla de detalle. Para ello, unifiqué el nombre de la ruta `Detalle` en los tipos de navegación y en su registro dentro del navegador. También comprobé que la pestaña Panel del jugador estuviera disponible y verifiqué que TypeScript no presentara errores.

### Misión 4

Mejoré la actualización de los equipos favoritos mediante selectores reactivos de Zustand. Ahora, la estrella refleja inmediatamente los cambios realizados al agregar o retirar un equipo de favoritos. También corregí la eliminación para que únicamente se retire el equipo seleccionado, conservando los demás registros sin modificar directamente el arreglo original.

### Misión 5

Corregí la consulta de los detalles de los equipos utilizando una `queryKey` independiente para cada identificador. También verifiqué la actualización de la lista después de crear nuevos registros, el manejo de errores y la consulta de dos equipos diferentes desde la API. Con estos cambios, cada detalle se obtiene de acuerdo con el ID correspondiente y se evita mezclar la información de los equipos.

### Misión 6

Ajusté la validación del formulario de equipos utilizando Zod y React Hook Form. Corregí la conversión del campo precio para que el valor ingresado como texto se procese correctamente como número. Como prueba de funcionamiento, registré una barra de sonido marca JVC, con un precio de 10.000 y categoría sonido. La API confirmó que el registro se creó correctamente mediante una respuesta 201.

### Misión 7

Corregí el comportamiento de los favoritos al iniciar la aplicación, eliminando la limpieza automática que se ejecutaba desde `App.tsx`. Conservé la persistencia de Zustand mediante `persist` y AsyncStorage para mantener guardados los identificadores de los equipos favoritos. Para comprobar su funcionamiento, seleccioné dos equipos, recargué la aplicación con F5 y verifiqué que ambos continuaran almacenados.

### Misión 8

Solucioné el proceso de renovación de sesión para garantizar que los nuevos tokens se guardaran correctamente mediante `saveTokens`. Durante las pruebas comprobé que, al expirar el token de acceso, la API respondía con el código 401, ejecutaba `POST /auth/refresh` con respuesta 200 y posteriormente repetía la solicitud `GET /equipos`, que también finalizaba con respuesta 200. De esta manera, la sesión se mantuvo activa sin necesidad de iniciar sesión nuevamente.

### Misión 9

Fortalecí el funcionamiento de DJ Sonido y Luces frente a los errores de la API, configurando tres reintentos automáticos mediante TanStack Query. Durante las pruebas con la API hostil verifiqué las consultas de equipos, marcas y detalles, la renovación de los tokens y la recuperación ante respuestas de error 500. Gracias a estos ajustes, la aplicación pudo recuperar las solicitudes fallidas y mantener disponible la información del inventario.

Sello: de64933f8ad5f9115debe69ababafdd5
