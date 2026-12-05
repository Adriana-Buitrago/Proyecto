# BitÃ¡cora de rescate â€” DJ Sonido y Luces

> Escribe al menos 15 palabras por misiÃ³n, con tus palabras y con datos de tu app
> (tu entidad, tus campos, lo que viste). Menciona algo de tu dominio: `equipos`,
> `marca`, `precio` o `tipo`. Las lÃ­neas que empiezan con ">" no cuentan.

## Misión 1

En DJ Sonido y Luces correg? la distribuci?n de las tarjetas de equipos. Cambi? flexDirection de column a row para organizar el avatar, la marca, el precio y la estrella de favoritos en una sola fila horizontal. Verifiqu? tambi?n el espacio disponible y la inicial centrada.
## Misión 2

En DJ Sonido y Luces correg? el buscador del cat?logo de equipos. Agregu? onChangeText para actualizar el estado busqueda mientras escribo. Tambi?n verifiqu? que FlatList utilice el identificador ?nico de cada equipo mediante keyExtractor.
## Misión 3

En DJ Sonido y Luces correg? la navegaci?n desde la lista de equipos hacia el detalle. Unifiqu? el nombre de la ruta Detalle con sus tipos y su registro en el navegador. Tambi?n comprob? que la pesta?a Panel del jugador est? disponible y que TypeScript no presente errores.
## Misión 4

En DJ Sonido y Luces corregi la actualizacion reactiva de los favoritos de los equipos mediante selectores de Zustand. La estrella refleja los cambios inmediatamente y al retirar un favorito se conservan los demas sin modificar directamente el arreglo.
## Misión 5

En DJ Sonido y Luces corregi la consulta de detalle utilizando una queryKey diferente para cada ID de equipo. Tambien verifique la invalidacion de la lista despues de crear registros, el manejo de errores y la carga de dos detalles distintos desde la API.
## Misión 6

En DJ Sonido y Luces corregi la validacion del formulario utilizando Zod y React Hook Form. El campo precio ahora convierte correctamente el texto en numero. Cree desde la aplicacion una Barra de sonido marca JVC, precio 10000, categoria sonido, y la API confirmo su creacion con respuesta 201.
## Misión 7

En DJ Sonido y Luces elimine la limpieza automatica de favoritos que se ejecutaba al iniciar App.tsx. Zustand conserva los identificadores mediante persist y AsyncStorage. Marque dos equipos como favoritos, recargue la aplicacion con F5 y comprob? que ambos continuaron guardados.
## Misión 8

Se corrigi? la renovaci?n de sesi?n guardando los nuevos tokens con saveTokens despu?s de refrescar. Se comprob? que, al caducar el access token, la API respondi? 401, ejecut? POST /auth/refresh con respuesta 200 y reintent? GET /equipos correctamente con respuesta 200, sin cerrar la sesi?n.
## Misión 9

Se fortaleci? la aplicaci?n DJ Sonido y Luces configurando tres reintentos autom?ticos con TanStack Query. Durante el ataque de la API hostil se consultaron equipos, marcas y detalles, se renovaron los tokens y se recuperaron errores 500 autom?ticamente, manteniendo disponible la informaci?n del inventario sin intervenci?n manual.