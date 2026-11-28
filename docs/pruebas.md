# Pruebas funcionales – Zero-Touch AR

## Objetivo

Validar el funcionamiento del prototipo de realidad aumentada, verificando el reconocimiento de tarjetas, la visualización de modelos tridimensionales y la interacción con los productos virtuales.

## Casos de prueba

| ID | Caso de prueba | Resultado esperado |
|---|---|---|
| CP-01 | Acceso a GitHub Pages | La aplicación carga correctamente. |
| CP-02 | Activación de cámara | Se inicia la cámara del dispositivo. |
| CP-03 | Reconocimiento de tarjeta del mouse | Se visualiza el mouse en 3D. |
| CP-04 | Reconocimiento de tarjeta del teclado | Se visualiza el teclado en 3D. |
| CP-05 | Reconocimiento de tarjeta de laptop | Se visualiza la laptop en 3D. |
| CP-06 | Interacción táctil en AR | Se muestra la información del producto seleccionado. |
| CP-07 | Rotación de objetos | El modelo cambia su orientación. |
| CP-08 | Validación de stock bajo | Se muestra una alerta de reposición para el teclado. |
| CP-09 | Vista 3D sin cámara | Se visualizan los productos sin utilizar tarjetas. |
| CP-10 | Navegación entre productos | Se puede cambiar de producto en la vista 3D. |
| CP-11 | Escala de modelos | Los objetos presentan dimensiones adecuadas. |
| CP-12 | Cierre del panel | El usuario puede cerrar la información del producto. |
| CP-13 | Pérdida temporal de tarjeta | El panel abierto permanece visible para su lectura. |

## Incidencias identificadas y solucionadas

### INC-01: Interacción táctil en realidad aumentada

**Problema:** La selección de objetos funcionaba en la vista 3D sin cámara, pero no en el modo de realidad aumentada.

**Solución:** Incorporación de detección táctil mediante THREE.Raycaster para identificar intersecciones entre el toque del usuario y el modelo tridimensional.

## Resultados

El prototipo fue probado durante su desarrollo y se realizaron ajustes relacionados con las escalas, orientaciones e interacciones de los objetos virtuales.

## Conclusión

Las pruebas funcionales permiten validar el cumplimiento de los objetivos del prototipo e identificar oportunidades de mejora para futuras versiones.