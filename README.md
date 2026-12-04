# 📺 Maratón · SeriesApp

Aplicación web para descubrir series de la API pública de [TVMaze](https://www.tvmaze.com/api),
consultar su ficha y guardar tus favoritas.

Proyecto final de DWEC + DIW · CFGS DAW 2º.

---

## 1. Cómo abrir y usar la aplicación

1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador (o con la extensión **Live Server** de VS Code).
   No hace falta instalar nada: Bootstrap y las fuentes se cargan desde CDN.
3. Hace falta conexión a internet para cargar las series de la API.

**Catálogo (`index.html`)**
- Escribe en el buscador para filtrar por nombre (a partir de 3 letras).
- Elige un género en el desplegable para ver solo las series de ese género.
- Ordena por nombre (A→Z / Z→A), mejor puntuadas, más recientes o más antiguas.
- Pulsa una tarjeta para abrir el detalle de la serie.
- Pulsa el ♥ de una tarjeta para añadirla o quitarla de favoritas (se pinta en rojo).
- El botón **🕐 ¿Qué veo ahora?** te recomienda una serie según la hora del día.

**Favoritas (`favoritos.html`)**
- Muestra las series que has marcado, cuántas hay, su puntuación media y el género más repetido.
- La ✕ de cada tarjeta la quita de favoritas.
- Si no tienes ninguna, aparece un mensaje con un enlace al catálogo.

En las dos páginas, el botón 🌙 / ☀️ cambia entre modo claro y oscuro, y se recuerda al volver.

---

## 2. Capturas


**Catálogo**
![Catálogo](img/capturas/catalogo.png)

**Detalle de una serie (modal)**
![Modal de detalle](img/capturas/modal.png)

**Favoritas**
![Favoritas](img/capturas/favoritos.png)

**Modo oscuro**
![Modo oscuro](img/capturas/oscuro.png)

**Versión móvil**
![Móvil](img/capturas/movil.png)

---

## 3. Decisiones técnicas

| Bloque | Qué elegí | Por qué | Qué descarté |
|---|---|---|---|
| **Carga de datos** | Una función `traerSeries()` en `api.js` con `fetch`, `async/await`, comprobación de `response.ok` y `try/catch/finally` | Las dos páginas necesitan las series, así no repito el código. El `finally` oculta el "Cargando…" tanto si va bien como si falla | `.then()` encadenados, porque con `await` se lee de arriba abajo |
| **Errores** | Mensaje en un `alert` de Bootstrap que se muestra quitando `d-none` | El usuario ve qué ha pasado en la página, no solo en consola | `alert()` del navegador, porque bloquea la página |
| **Estado y render** | Variables de estado (`generoActivo`, `textoInput`, `ordenActivo`) y una sola función `renderizarSeries()` que vuelve a pintar todo | Cada evento solo cambia el estado y llama al render, así nunca se desincroniza lo que se ve con lo que hay guardado | Modificar las tarjetas una a una desde cada evento |
| **Filtrar y ordenar** | `seriesFiltradas()` trabaja sobre una copia `[...series]` | `sort` es mutable y no quiero cambiar el orden original de la API | Ordenar directamente `series` |
| **Búsqueda** | Evento `input` y búsqueda a partir de 3 letras, sin distinguir mayúsculas | `input` reacciona al momento (también al borrar o pegar); con 1–2 letras salían casi todas | `keydown`, porque se ejecuta antes de que la letra llegue al input y va con una letra de retraso |
| **Género** | Un `<select>` | Ocupa poco y funciona igual en móvil | Botones por género, que en móvil ocupaban demasiado |
| **Favoritos** | Guardar en `localStorage` solo un array de `id` | Es más ligero y sencillo; la serie completa siempre sale de la API | Guardar el objeto entero de cada serie, que duplica datos |
| **Página de favoritas** | Vuelve a pedir la API y filtra con `favoritos.includes(serie.id)` | Reutiliza `traerSeries()` y tengo los datos actualizados | — |
| **Corazón y modal** | Un solo evento `click` en la lista (delegación) con `closest`. Primero miro si se pulsó `.btn-fav`; si no, busco la tarjeta y abro el modal | Las tarjetas se crean desde JS después de cargar, así no tengo que añadir un evento a cada una, y el corazón no abre el modal | Un `addEventListener` por tarjeta |
| **Leer el id** | Atributo `data-id` en la tarjeta y el botón, leído con `dataset.id` y convertido con `Number()` | `dataset` siempre devuelve texto y los `id` de la API son números | Buscar la serie por el nombre |
| **Modal** | Un único modal de Bootstrap cuyo contenido se genera con plantilla al abrirlo | Solo hay un modal en el HTML y sirve para cualquier serie | Un modal por cada serie |
| **Tema claro/oscuro** | `data-bs-theme` del `<html>`, cambiado con `dataset` y guardado en `localStorage` (`tema.js`) | Bootstrap ya cambia todos sus colores con ese atributo | Una clase propia `.oscuro` con todos los colores repetidos |
| **Cambios visuales** | `classList` (`add`, `remove`, `toggle`) con clases de Bootstrap (`d-none`) y propias (`es-favorito`, `abierto`) | El aspecto se queda en el CSS y el JS solo pone o quita clases | Cambiar `style` desde JS |


---

## 4. Métodos de array

| Método | Dónde lo uso | Para qué | ¿Mutable? |
|---|---|---|---|
| `filter` | `seriesFiltradas()`, favoritos, `calcularMedia()`, `calcularGeneroTop()`, botón "¿Qué veo ahora?" | Quedarme con las series del género, las que coinciden con la búsqueda, las favoritas, las que tienen nota… y quitar un `id` de favoritos | Inmutable (devuelve un array nuevo) |
| `includes` | Filtro de género, búsqueda, favoritos | Saber si un género, un texto o un `id` está dentro | Inmutable (solo devuelve `true`/`false`) |
| `sort` | `seriesFiltradas()` | Ordenar por nombre, nota o fecha de estreno | **Mutable**: cambia el propio array. Por eso lo uso a propósito sobre la copia `[...series]` y nunca sobre los datos de la API |
| `forEach` | `renderizarSeries()`, `renderizarFavoritas()`, `calcularGeneroTop()` | Recorrer las series para crear cada tarjeta y juntar/contar géneros | No devuelve nada; no cambia el array |
| `join` | Tarjetas y modal | Convertir `["Drama", "Thriller"]` en `"Drama · Thriller"` | Inmutable (devuelve un texto) |
| `find` | Evento de clic en la tarjeta | Encontrar la serie cuyo `id` coincide con el `data-id` de la tarjeta | Inmutable (devuelve un elemento) |
| `reduce` | `calcularMedia()` | Sumar todas las notas para calcular la media | Inmutable (devuelve un valor) |

Además uso el **spread** (`...`) para copiar arrays y añadir elementos sin modificar el original:
`[...series]`, `[...favoritos, id]` y `[...todosGeneros, ...serie.genres]`.

---

## 5. Diseño

**Estilo:** retro de los años 70, como una sala de televisión antigua, con colores cálidos y
una tipografía redondeada en los títulos.

**Paleta**

| Color | Uso |
|---|---|
| Mostaza `#f2b134` | Insignias de puntuación y bordes en modo oscuro |
| Rojizo `#e4572e` | Títulos, botones y favoritos marcados |
| Turquesa `#2f8f83` | Línea bajo el menú, contador de resultados y foco de los campos |
| Marrón `#2b211a` | Menú y texto |
| Beige `#f3e9d6` | Fondo en modo claro |

**Tipografía:** *Righteous* (Google Fonts) para los títulos y la marca, que tiene un aire
de cartel antiguo, y la fuente de Bootstrap para el texto, para que se lea bien.

**Composición:** menú fijo arriba, filtros juntos en un panel, y las series en una cuadrícula
de pósteres (2 columnas en móvil, 3 en tablet, 5 en escritorio). La página de favoritas usa
tarjetas horizontales con un resumen arriba.

**Qué aporté y por qué encaja:** la aplicación va de ver series, así que el estilo recuerda a la
tele de antes y a las noches de maratón. Está pensada para cualquier persona que busca qué ver:
por eso la interfaz es sencilla, el póster es lo protagonista y todo se usa igual en el móvil.

---

## 6. Cómo cambiar la paleta

Todos los colores están en variables al principio de `styles/style.css`, dentro de `:root`:

```css
:root {
  --mostaza: #f2b134;
  --rojizo: #e4572e;
  --turquesa: #2f8f83;
  --marron: #2b211a;
  ...
}
```

Cambiando el valor de una variable se cambia en toda la aplicación, porque el resto del CSS
solo usa `var(--nombre)`. Los colores del modo oscuro se cambian en el bloque
`[data-bs-theme="dark"]` justo debajo.

---

## 7. Reto personal

**🕐 ¿Qué veo ahora?** — Un botón en el catálogo que recomienda una serie al azar según la hora:

- De 6 a 13 h → comedia
- De 14 a 20 h → acción
- Por la noche → terror

Uso `new Date().getHours()` para saber la hora, `filter` para quedarme con las series de ese
género y `Math.random()` para elegir una. La serie elegida se abre en el mismo modal de detalle.

Además añadí el **modo claro/oscuro** guardado en `localStorage`.


---

## 8. Uso de la inteligencia artificial

He usado Claude (Claude Code, dentro de VS Code) como apoyo durante todo el proyecto,
sobre todo para entender los conceptos antes de aplicarlos.

### Dónde la usé y para qué

**HTML y CSS (estructura y diseño)**
- La IA generó la estructura HTML de las dos pantallas y del modal a partir de los
  requisitos del enunciado.
- Le propuse la idea de un estilo retro de televisión. Probamos un diseño con un
  televisor completo, pero lo descarté por ser demasiado recargado y me quedé con una
  interfaz sencilla que conserva la paleta setentera y la tipografía retro.
- Le pedí reducir el CSS propio al mínimo y aprovechar Bootstrap al máximo.

**JavaScript**
- La lógica la he ido escribiendo yo, con la IA como guía: le pedía pistas, paso a paso
  o sin código, y luego le preguntaba por los errores que me salían.
- En algunas partes me dio el código de ejemplo y lo adapté: la plantilla de las
  tarjetas y la estructura del cálculo de la media.
- La usé para revisar mi código y detectar fallos (por ejemplo, el `map` que devolvía
  `undefined`, la prioridad de `toFixed` en la media o usar el mismo nombre para una
  variable y una función).

**Conceptos que me explicó y que ahora sé aplicar**
- Delegación de eventos con `closest`.
- `dataset`: cómo `data-id` se lee como `dataset.id` y por qué hay que convertirlo
  con `Number`.
- `localStorage` con `JSON.stringify` y `JSON.parse`.
- El operador spread para añadir elementos sin modificar el array original.
- `reduce` para sumar las notas.
- Por qué el código asíncrono hace que una función se ejecute antes de que lleguen
  los datos de la API.

### Decisiones que tomé yo
- Guardar solo los `id` de las favoritas en lugar de la serie entera, porque me
  resultaba más sencillo de entender, aunque así la página de favoritos tiene que
  volver a cargar la API.
- Separar el código común en `api.js` y `tema.js` para no repetirlo en las dos páginas.
- Usar `<select>` para el género en lugar de botones.
- Calcular el género más repetido juntando todos los géneros con spread y contándolos
  con `filter` y `length`, que es lo que hemos trabajado en clase.
- El reto personal de recomendar una serie según la hora.
