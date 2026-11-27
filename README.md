# Jugos La Base — carpeta para VS Code, GitHub y Vercel

Web lista para desplegar. Paleta miel y crema con verde oliva cálido.
Pedidos por WhatsApp al **5543628190**, solo para recoger en local, sin entrega a domicilio.
**Los precios son reales (MXN), ya no son de prueba.**

Negocio: Base poza-Honda ruta 58, Río Totolinga 1, Minas el Tecolote, 53697 Naucalpan de Juárez, Méx.
Mapa: https://maps.app.goo.gl/JwADYbsStfsTMq8U6?g_st=aw
Pago al recoger: tarjeta, transferencia y efectivo.

## ⚠️ LEE ESTO PRIMERO: dónde vive el menú

**La página NO lee `menu.json`.** El menú vive en **`js/app.js`**, en los arreglos
`JUICES` (8 jugos), `SALADS` (16 ensaladas y fruta picada) y `SPECIALS` (especiales,
vacío por ahora).

- Para cambiar un precio, un producto o una foto y que se vea en la página,
  **cámbialo en `js/app.js`**.
- Cambia también el mismo dato en `menu.json` para que los dos archivos no se desfasen.
- `menu.json` es solo una copia de consulta y lo que exporta el panel Admin con
  el botón **Descargar menu.json**. Si cambias solo `menu.json`, la página **no** cambia.

## Qué hay en cada archivo

| Archivo / carpeta | Qué es |
|---|---|
| `index.html` | La página. Ábrela y funciona. |
| `css/styles.css` | Todos los estilos (colores, cartas, ventana del producto, vista del pedido). |
| `js/app.js` | Toda la lógica: menú de 8 jugos, 16 ensaladas y fruta picada, especiales, las 6 cartas destacadas que se deslizan con el dedo o el mouse, ventana del producto, carrito, vista completa del pedido, envío por WhatsApp, fondo animado Liquid Metal y panel Admin. **Aquí vive el menú y aquí está la clave del Admin.** |
| `menu.json` | El menú en formato JSON: 8 jugos, 16 ensaladas y fruta picada sin mango, especiales (vacío), adicionales, WhatsApp, dirección y pagos. Solo consulta y exportación (ver el aviso de arriba). |
| `assets/` | Todas las fotos: 8 jugos, 16 ensaladas y fruta picada, y el logo. |
| `assets/logo-la-base.webp` | El logo final, con fondo transparente: L y e doradas, O de JUGOS como rodaja de naranja y corona pequeña arriba. Es el que usa la página. |
| `assets/logo-la-base-original.webp` | El logo original, con fondo crema. |
| `assets/REEMPLAZA-ESTA-FOTO.jpg` | Foto temporal. El código la usa como imagen de reemplazo cuando se exporta un producto cuya foto no es un archivo. Si ves ese nombre en algún producto, ponle su foto real. |
| `jugos-la-base.html` | El archivo exportado original, autocontenido (con las imágenes dentro, 5.3 MB). Es un respaldo; para editar usa `index.html`, `css/styles.css` y `js/app.js`. |

## Cómo abrirlo en VS Code

1. En VS Code: **Archivo → Abrir carpeta** y elige esta carpeta `jugos-la-base`.
2. Abre `index.html`.
3. Para verla en el navegador: clic derecho sobre `index.html` → **Open with Live Server** (extensión Live Server), o simplemente arrastra `index.html` a tu navegador.
4. Necesita internet para las fuentes de Google y para GSAP (la animación de las cartas). Sin internet la página se ve y funciona, pero las cartas destacadas se mueven sin la animación suave.

## Sin hielo ni azúcar

Jose no le pone hielo ni azúcar a sus jugos, así que la ventana del producto
**no tiene** sección de hielo ni de azúcar. Los adicionales son solo para
personalizar y **ninguno viene marcado**: miel de abeja $12, extra jengibre $10,
extra cúrcuma $10, chía $8, linaza $8 y proteína vegetal $15. El cliente toca
solo lo que quiere agregar. La ensalada va así, solo con su presentación.

## Panel Admin (no es privado)

En el pie de la página hay un botón **Admin**. Al tocarlo pide una clave
**antes** de mostrar cualquier control. Si la clave es incorrecta, el panel
no se abre.

El Admin incluye una clave de conveniencia dentro de `js/app.js`, pero la página
es estática y el código se entrega a todo visitante. Por ello, **no es privado ni
seguro para proteger información o acciones sensibles**. Para un Admin realmente
privado se necesita autenticación en servidor o un proveedor de identidad.

### ⚠️ Los cambios del Admin solo viven en ese navegador

La página no tiene servidor ni base de datos, así que lo que cambies en el
Admin se aplica al momento en esa pantalla, pero **se pierde al recargar
la página** si no lo guardas. Para guardarlo:

1. En el Admin, al final, pulsa **Descargar menu.json** o **Copiar código JS**.
2. Guarda ese `menu.json` en esta carpeta (reemplaza el anterior) o pega el
  código JS en `js/app.js`, en los arreglos `JUICES`, `SALADS` y `SPECIALS`.
3. Sube el cambio a GitHub; Vercel lo publica solo.

### Qué se puede hacer en el Admin

- Cambiar precios (500 ml / 1 litro en jugos, precio por orden en ensaladas
  y especiales), nombre, qué lleva, etiqueta y foto de jugos y ensaladas.
- **Marcar un producto como agotado:** sale opaco y con letrero AGOTADO en la
  página, y no se puede tocar ni agregar al pedido. Al quitarle lo agotado
  vuelve a estar disponible.
- **Agregar** otro jugo, otra ensalada o un especial, y **quitar** productos.
- **Especiales / Ofertas:** la sección arranca vacía. Publica ahí tus ofertas
  con nombre, qué llevan, precio y foto; también se pueden marcar como
  agotadas o quitarse.

## Cómo cambiar un precio o un producto (en VS Code)

1. Abre `js/app.js` y busca el arreglo: `JUICES`, `SALADS` o `SPECIALS`.
2. Cambia el precio o el texto y guarda.
3. Haz el mismo cambio en `menu.json` para que no se desfasen.
4. Recarga la página para comprobarlo.

## Cómo reemplazar una foto por una foto propia

1. Pon tu foto en `assets/` con **el mismo nombre** que la foto que quieres cambiar
   (por ejemplo, `jugo-naranja.jpg` o `ensalada-mama-leonila.jpg`).
2. Guarda y recarga la página. Listo, no hay que tocar código.
3. Si tu foto tiene otro nombre, cambia el nombre del archivo en `js/app.js`
   (campo `img` del producto) y en `menu.json` (campo `foto`).

> Las fotos que vienen en `assets/` son fotos de referencia, no son fotos del
> local. Reemplázalas por fotos reales cuando las tengas. Ninguna ensalada
> ni fruta picada lleva mango: Jose ya no tiene mango (ni Ataulfo ni Manila).

## Cómo subirlo a GitHub y desplegarlo en Vercel

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta
   (todo, incluida `assets/`). Puedes subir también `jugos-la-base.html`,
   pero no hace falta para desplegar.
2. En [vercel.com](https://vercel.com): **Add New → Project** e importa el
   repositorio de GitHub.
3. No hay que configurar nada especial: es una página estática. En
   *Framework Preset* deja **Other** y la carpeta raíz como está.
4. Pulsa **Deploy**. Vercel te da la dirección de tu página.
5. Cada vez que cambies algo: edita en VS Code, haz `commit` y `push` a
   GitHub, y Vercel vuelve a desplegar solo con el cambio.

## El logo

El logo final es la propuesta 1: tipografía sans moderna, L y e doradas, resto
verde oliva, O de JUGOS como rodaja de naranja y corona pequeña arriba, guiño
a Leonila Corona sin escribir su nombre. Si lo quieres cambiar, reemplaza
`assets/logo-la-base.webp` por tu nuevo logo con el mismo nombre.
