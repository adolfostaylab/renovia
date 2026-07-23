# renovia — Landing page

El mercado de activos hoteleros. Página de credibilidad para renovia, un brokerage
asistido de mobiliario hotelero (FF&E) en Ciudad de México, construyendo el primer
marketplace de activos hoteleros para LatAm.

Estático, sin frameworks, sin build. HTML + CSS + un archivo de JavaScript.

## Secciones

Hero → **vista previa del marketplace** (búsqueda, filtros e inventario ilustrativo —
conceptual, no funcional) → el problema → cómo funciona hoy (4 pasos + términos:
custodia, comisión, discreción) → **por qué ahora** (caso para socios/inversión) →
para quién (3 audiencias) → fundador → **visión** (escalera con una distancia
deliberada entre "hoy" y la infraestructura final) → CTA final.

La vista previa del marketplace es el corazón de la página: aparece justo debajo del
hero para mostrar el producto antes de explicarlo. Es **conceptual** — la barra de
búsqueda y los filtros no son interactivos, el inventario es ilustrativo, y el origen
se muestra por categoría (nunca por nombre de hotel) para no exponer marcas.

## Cómo correrlo

```sh
python3 renovia/serve.py      # → http://localhost:4871
```

O cualquier servidor estático desde esta carpeta:

```sh
cd renovia && python3 -m http.server 4871
```

## Configuración — ya aplicada

En el objeto `CONFIG`, arriba de [`main.js`](main.js):

- **WhatsApp** — `525534001615` (+52 55 3400 1615, tomado del brief). Alimenta el
  botón "Ver inventario disponible" (HORECA). ⚠️ Una versión anterior usaba
  `525534001651`; confirma cuál es la línea real antes de lanzar.
- **Correo** — `adolfo@renovia.mx`. Alimenta "Hablemos", el formulario final y el footer.
- **Retrato** — `assets/adolfo-hernandez.jpg` (900×1124, ~100 KB, optimizado desde el
  original de 1.5 MB). El original queda respaldado fuera de la carpeta. WebP no se
  generó porque el `sips` de este Mac no lo soporta; a ese tamaño el JPEG basta.

### Lo único pendiente antes de lanzar

**Verifica el LinkedIn** en un navegador normal: `https://www.linkedin.com/in/adolfohernande`
— no se pudo verificar automáticamente porque LinkedIn bloquea bots (HTTP 999); el
handle coincide con el tuyo.

> Nota sobre WhatsApp en México: usamos el formato moderno `52` + 10 dígitos. Si algún
> mensaje no llega, prueba con `521` + 10 dígitos (formato viejo para móviles) en `CONFIG`.

El formulario final no usa backend: arma un `mailto:` con los datos y abre el
cliente de correo. Si prefieres una liga de agenda (Cal.com / Calendly), reemplaza
el `submit` en `main.js` por esa URL.

## Idioma

Español por defecto; toggle `ES / EN` en el header. Todo el copy está en ambos
idiomas vía atributos `data-es` / `data-en` en el HTML; `main.js` los intercambia y
recuerda la elección. "renovia" y "FF&E" no se traducen.

## Diseño — por qué se ve así

- **Concepto "la vía".** El nombre es *renovar + vía* (una ruta, un canal). Es la
  frase del propio fundador: "no faltaban compradores, faltaba un canal". La firma
  visual es una **línea de ruteo**: los activos viajan de una bodega dormida a una
  segunda vida. Aparece en el hero (con un activo que recorre la ruta), en los 4
  pasos de "Cómo funciona hoy" y en la escalera de "Visión".
- **Paleta "hora azul / cobre".** Fondo azul-tinta profundo (`#0A0E14`) — ni negro
  neutro ni crema. Un solo acento cálido en cobre/albaricoque (`#E79457`). Un azul
  acero (`#6E9BC9`) que solo vive dentro de la vía. La ruta cambia de frío a cálido
  para codificar, literal, "valor dormido → valor recuperado".
- **Tipografía en 3 roles.** Fraunces (serif editorial) para titulares y el párrafo
  clave del fundador; Inter para cuerpo/UI; Geist Mono para la etiqueta de estado,
  las etiquetas de ruta, los filtros del marketplace y la escalera de visión — la voz
  de "infraestructura / honestidad".
- **Un solo momento de movimiento.** El activo que recorre la vía del hero. Todo lo
  demás son reveals discretos al hacer scroll. `prefers-reduced-motion` lo detiene.

## Honestidad (requisito del brief)

La etiqueta "En construcción" aparece en el hero, en la vista previa del marketplace
y de nuevo en la sección de proceso. La vista previa lleva su propia nota: "Vista
previa conceptual del marketplace. Inventario ilustrativo." En "Cómo funciona hoy" se
dice explícito: los hoteles **nunca envían inventario** a renovia, renovia **no toma
posesión** y **cobra comisión solo sobre ventas cerradas**. La plataforma se describe
siempre como ruta, nunca como producto existente. No hay mockups de dashboard, ni
nombres de hoteles reales en el inventario, ni estadísticas inventadas.

## Archivos

- `index.html` — marcado semántico, bilingüe (`data-es` / `data-en`)
- `styles.css` — tokens de diseño arriba, mobile-first
- `main.js` — idioma, contactos, formulario, reveals y la animación de la vía
- `favicon.svg` — la marca de la vía (nodo frío → nodo cálido)
- `serve.py` — servidor estático local
- `assets/` — aquí va el retrato del fundador
