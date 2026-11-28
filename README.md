# Zero-Touch AR — TA5
Prototipo estático con MindAR 1.2.5 y A-Frame 1.5.0. Incluye tres modelos GLB originales simplificados y tarjetas PNG de ejemplo; datos ficticios. No requiere npm ni backend.

## Ejecutar
1. Descomprime el ZIP. Abre la carpeta zero-touch-ar en VS Code.
2. Instala Live Server y abre index.html con Open with Live Server (o ejecuta `python -m http.server 8000` y visita http://localhost:8000).
3. Pulsa Vista 3D sin cámara para probar los modelos, selección, giro y panel.
4. Para AR, abre https://hiukim.github.io/mind-ar-js-doc/tools/compile y selecciona las tarjetas de assets/markers en orden: tarjeta_mouse.png, tarjeta_teclado.png, tarjeta_laptop.png. Verifica el orden mostrado, pulsa Start y descarga el resultado como assets/targets.mind. Este archivo binario NO está incluido: debe compilarse con MindAR. No renombres un PNG a .mind.
5. Imprime las tarjetas o muéstralas en otra pantalla. Pulsa Iniciar cámara AR, concede permisos y apunta a una tarjeta. Toca el modelo para ver los datos. Gíralo con el botón.
6. Para celular publica la carpeta completa en GitHub Pages (HTTPS), incluyendo targets.mind. Las bibliotecas se cargan desde CDN y requieren Internet. Recarga para cambiar de modo.

## Personalización
Sustituye los GLB en assets/models manteniendo sus nombres. Ajusta position, rotation y scale en modelo() de app.js si cambias modelos. Modifica productos en app.js para cambiar datos. Si cambias tarjetas, recompila targets.mind. La vista sin cámara es una escena 3D, no una demostración AR.

## Referencias
- https://github.com/hiukim/mind-ar-js
- https://hiukim.github.io/mind-ar-js-doc/examples/basic/
- https://hiukim.github.io/mind-ar-js-doc/examples/interative
- https://aframe.io/

## Verificación pendiente
Comprobar seguimiento, tamaño, orientación y toque en el celular real. No se ha probado la cámara ni compilado las tarjetas en este entorno. Los modelos son geométricos simplificados generados para este proyecto; pueden sustituirse por los de la tarea 3 con licencia adecuada.
