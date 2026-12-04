## Uso de la inteligencia artificial

He usado Claude (Claude Code, dentro de VS Code) como apoyo durante todo el proyecto,
sobre todo para entender los conceptos antes de aplicarlos.

### Dónde la usé y para qué

**HTML y CSS (estructura y diseño)**
- La IA generó la estructura HTML de las dos pantallas y del modal a partir de los
  requisitos del enunciado.
- Le propuse la idea de un estilo retro de televisión. Probamos un diseño con un
  televisor completo, pero lo descarté por ser demasiado recargado y me quedé con una
  interfaz sencilla que conserva la paleta setentera y las tipografías retro.
- Le pedí reducir el CSS propio al mínimo y aprovechar Bootstrap al máximo. La IA
  propuso redefinir las variables de Bootstrap en `:root` para aplicar la paleta y
  manejar el modo oscuro.

**JavaScript**
- La lógica la he ido escribiendo yo, con la IA como guía: le pedía pistas, paso a paso
  o sin código, y luego le preguntaba por los errores que me salían.
- En algunas partes me dio el código de ejemplo y lo adapté: la plantilla de las
  tarjetas y la estructura del cálculo de
  la media.
- La usé para revisar mi código y detectar fallos (por ejemplo, el `map` que devolvía
  `undefined`, la prioridad de `toFixed` en la media o usar el mismo nombre para una
  variable y una función).

**Conceptos que me explicó y que ahora sé aplicar**
- Delegación de eventos con `closest`.
- `dataset`: cómo `data-id` se lee como `dataset.id` y por qué hay que convertirlo
  con `Number`.
- `localStorage` con `JSON.stringify` y `JSON.parse`.
- El operador spread para añadir elementos sin modificar el array original.
- Por qué el código asíncrono hace que una función se ejecute antes de que lleguen
  los datos de la API.

### Decisiones que tomé yo
- Guardar solo los `id` de las favoritas en lugar de la serie entera, porque me
  resultaba más sencillo de entender, aunque así la página de favoritos tiene que
  volver a cargar la API.
- Separar el código común en `api.js` y `tema.js` para no repetirlo en las dos páginas.
- Usar `<select>` para el género en lugar de botones.
- Calcular el género más repetido con `filter` y `length`, que es lo que hemos
  trabajado en clase.