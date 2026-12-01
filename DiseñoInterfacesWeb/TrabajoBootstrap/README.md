# Trabajo Bootstrap — origen de cada parte

`index.html` mezcla 4 plantillas (carrusel, blog, pricing y checkout) de `bootstrap-5.3.9-examples/` (Bootstrap por CDN, CSS propio en `estilos.css`).

| Parte    | Ejemplo origen        | Dónde está en el origen                                            | Dónde está en `index.html` |
| -------- | --------------------- | ------------------------------------------------------------------ | -------------------------- |
| Carrusel | `carousel/index.html` | `<div id="myCarousel" class="carousel slide">` (líneas 233-361)    | líneas 12-33               |
| Blog     | `blog/index.html`     | tarjeta `row g-0 border rounded overflow-hidden` (líneas ~299-340) | líneas 37-44               |
| Pricing  | `pricing/index.html`  | `row row-cols-1 row-cols-md-3` con `card` (líneas 258-325)         | líneas 47-75               |
| Carrito  | `checkout/index.html` | `h4` "Your cart" + `ul.list-group` (líneas 211-249)                | líneas 77-99               |

## Atributos `data-bs-*` (están en la plantilla `carousel`)

Son atributos que lee el JavaScript de Bootstrap (`bootstrap.bundle.min.js`), sin escribir JS propio:

- `data-bs-ride="carousel"` (origen línea 233): el carrusel avanza solo.
- `data-bs-target="#myCarousel"` (origen líneas 340-355): a qué carrusel afecta el botón (el `id`).
- `data-bs-slide="prev|next"` (origen líneas 340-355): flecha anterior o siguiente.

## Leyenda de clases Bootstrap usadas en `index.html`

### Carrusel

| Clase                                      | Qué hace                                              |
| ------------------------------------------ | ----------------------------------------------------- |
| `carousel`                                 | Contenedor que activa el componente carrusel.         |
| `slide`                                    | Transición deslizante entre diapositivas.             |
| `carousel-inner`                           | Grupo de diapositivas.                                |
| `carousel-item`                            | Una diapositiva.                                      |
| `active`                                   | Diapositiva visible al cargar (la primera).           |
| `carousel-caption`                         | Texto superpuesto sobre la diapositiva.               |
| `carousel-control-prev` / `-next`           | Botones de las flechas.                               |
| `carousel-control-prev-icon` / `-next-icon`| Dibuja cada flecha con CSS de Bootstrap.              |

### Blog

| Clase                            | Qué hace                                                  |
| -------------------------------- | --------------------------------------------------------- |
| `row` / `col`                    | Fila y columna del sistema de rejilla.                    |
| `g-0`                            | Sin espacio (gutter) entre columnas.                      |
| `border` / `rounded`             | Borde y esquinas redondeadas.                             |
| `overflow-hidden`                | Recorta lo que se sale de la tarjeta.                     |
| `shadow-sm`                      | Sombra pequeña.                                           |
| `text-primary-emphasis`          | Texto azul primario intenso (categoría "Mundo").          |
| `text-body-secondary`            | Texto gris secundario (fecha, descripción, precio).       |
| `card-text`                      | Párrafo con estilo de tarjeta.                            |

### Pricing

| Clase                                      | Qué hace                                              |
| ------------------------------------------ | ----------------------------------------------------- |
| `row-cols-1` / `row-cols-md-2`             | 1 columna en móvil; 2 desde `md` (≥768 px).           |
| `card` / `card-header` / `card-body`       | Tarjeta, cabecera y cuerpo.                           |
| `card-title`                               | Título dentro de la tarjeta.                          |
| `rounded-3`                                | Esquinas redondeadas, tamaño 3.                       |
| `border-primary`                           | Borde azul (tarjeta Pro y su cabecera).               |
| `text-bg-primary`                          | Fondo azul con texto legible encima.                  |
| `list-unstyled`                            | Lista sin viñetas ni sangría.                         |
| `btn` / `btn-lg`                           | Botón base y botón grande.                            |
| `btn-outline-primary`                      | Botón azul solo con borde y texto, fondo transparente.|
| `btn-primary`                              | Botón azul relleno.                                   |
| `w-100`                                    | Botón de ancho completo (`width: 100%`).              |

### Carrito

| Clase                                      | Qué hace                                              |
| ------------------------------------------ | ----------------------------------------------------- |
| `d-flex`                                   | Activa `display: flex`.                               |
| `justify-content-between`                  | Separa los hijos a los extremos.                      |
| `align-items-center`                       | Centra los hijos en el eje vertical.                  |
| `badge` / `bg-primary` / `rounded-pill`    | Etiqueta pequeña azul con forma de píldora.           |
| `list-group` / `list-group-item`           | Lista apilada y cada una de sus filas.                |
| `lh-sm`                                    | Interlineado pequeño (`line-height`).                |
| `text-primary`                             | Texto azul.                                           |

### Utilidades de espaciado y texto

| Clase                                      | Qué hace                                              |
| ------------------------------------------ | ----------------------------------------------------- |
| `container`                                | Ancho máximo centrado con márgenes laterales.         |
| `p-4`                                      | Padding 1.5 rem en los 4 lados.                       |
| `py-5` / `py-3`                            | Padding vertical 3 rem / 1 rem.                       |
| `mt-3` / `mb-4` / `mb-3` / `mb-1` / `mb-0` | Margin superior 1 rem; inferior 1.5 / 1 / 0.25 / 0 rem.|
| `my-0`                                     | Margin vertical 0 (arriba y abajo).                   |
| `text-center`                              | Centra el texto.                                      |
| `fw-normal` / `fw-light`                   | Peso de fuente normal (400) / ligero (300).           |

Cómo leerlas:

- `m` = `margin`, `p` = `padding`; el número va del 0 al 5 (0, 0.25, 0.5, 1, 1.5 y 3 rem).
- La letra indica el lado: `t` arriba, `b` abajo, `x` izquierda y derecha, `y` arriba y abajo; sin letra, los 4 lados.
- `md` en `row-cols-md-2` es el punto de ruptura a partir de 768 px.

## CSS propio (`estilos.css`)

- `.carousel-item { height }` → de `carousel/carousel.css`.
- `.slide-1/.slide-2/.slide-3` → colores de fondo propios en lugar de imágenes.
