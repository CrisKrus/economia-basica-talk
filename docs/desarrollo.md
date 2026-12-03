# Desarrollo y mantenimiento

La presentación usa [Slidev](https://sli.dev/), con el tema `default` y la misma base que [Notion: From Zero to Hero](https://github.com/CrisKrus/notion-from-zero-to-hero-talk). El contenido de la sesión se conserva sin actualización editorial ni fiscal.

## Ejecutar

Requisitos: Node.js 24 o superior y pnpm 11.5.1 (fijado en `package.json`).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Las flechas permiten avanzar y retroceder. La tabla de la diapositiva 3 enlaza con cada bloque mediante clic, Enter o espacio. `M` vuelve a ese mapa. El índice y el modo presentador son los nativos de Slidev; el guion está en las notas de cada diapositiva.

Los tiempos previstos y el reparto de roles se conservan en el guion. No se han portado los temporizadores de debate: se pueden gestionar externamente, sin componentes personalizados.

## Qué editar

- `slides.md`: las 10 diapositivas y sus notas, en comentarios HTML al final de cada una. La sesión agrupa los temas en seis debates. Usa Markdown para el texto y contenedores HTML mínimos para columnas y preguntas de debate.
- `style.css`: estilos comunes, columnas y ajuste de las diapositivas más densas.
- `public/qr/`: códigos QR estáticos, incluidos en la web sin servicios externos.
- `setup/shortcuts.ts`: únicamente el atajo `M` para volver al mapa.
- `docs/guion.md`: copia generada de las notas, para leer o copiar desde GitHub. No editarla a mano.

El HTML original permanece en la raíz y bajo seguimiento de Git. No hay huellas ni una copia congelada adicional. Las fuentes y recursos se versionan; `node_modules/`, `dist/` y los PDF locales generados no.

## Si cambia el HTML original

1. Incorporar la nueva versión del HTML cuando corresponda, manteniendo su historial en Git.
2. Consultar el diff y trasladar los cambios a las diapositivas y notas correspondientes en `slides.md`. No se regenera la maquetación automáticamente ni se sobrescriben las ediciones manuales.
3. Si cambian las URLs de los recursos, actualizar los enlaces del Markdown y del README, y ejecutar `pnpm qr` para regenerar los QR desde el HTML.
4. Ejecutar `pnpm guion` para actualizar la copia legible de las notas.
5. Ejecutar `pnpm check` y `pnpm build:pages`, y revisar las diapositivas en el navegador.

`pnpm check` compara el texto visible y cada campo del guion con el HTML **actual**, comprueba orden, tabla navegable, créditos, enlaces y QR, y detecta si el guion generado quedó desactualizado. Ignora únicamente espacios y glifos de viñeta. No valida la exactitud financiera ni fiscal del material.

Si cambia la estructura JavaScript del HTML (los bloques `RESOURCES` y `SLIDES`), adaptar `scripts/source.mjs`. Esta utilidad evalúa únicamente el bloque de datos del HTML local de confianza; no debe utilizarse con archivos no revisados de terceros. Si cambia la estructura de la tabla, revisar también su comprobación.

## Compilar y exportar

```bash
pnpm guion        # Actualizar docs/guion.md desde las notas
pnpm qr           # Solo si cambian las URLs del HTML
pnpm check        # Comprobar integridad de contenido
pnpm build        # Web estática en dist/, para servir desde la raíz
pnpm build:pages  # Web para /formacion-economia-basica/, con navegación hash
pnpm export       # PDF opcional, requiere playwright-chromium
```

Para el PDF, instalar el navegador cuando Slidev lo solicite, siguiendo la [guía de exportación](https://sli.dev/guide/exporting). La exportación no forma parte del despliegue. Para imprimir el guion se puede usar el archivo completo o las vistas de notas de Slidev.

El build normal usa rutas de historial: el alojamiento debe devolver `index.html` al abrir directamente una diapositiva. El build de Pages usa rutas hash y no necesita esa configuración.

## Publicar en GitHub Pages

1. En GitHub, seleccionar **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Subir los cambios a `main` o ejecutar manualmente el workflow **Publicar diapositivas en GitHub Pages**.
3. Revisar la URL que devuelve el despliegue y añadirla al README cuando esté publicada y comprobada.

El workflow comprueba el contenido, compila y publica `dist/`. No se guarda la compilación en Git. La ruta base corresponde al nombre del repositorio; si cambia, actualizar `build:pages` en `package.json`.

Las diapositivas **y las notas del presentador** se incluyen en la versión publicada. No incorporar datos privados al guion. Configuración de despliegue basada en la [guía de alojamiento de Slidev](https://sli.dev/guide/hosting).
