# Zero-Touch AR

## Catálogo interactivo de productos tecnológicos mediante realidad aumentada

Prototipo web desarrollado para la Tarea Académica 5 (TA5) del curso Herramientas de Desarrollo Profesional TIC.

## 1. Descripción del proyecto

Zero-Touch AR es un prototipo de realidad aumentada que permite visualizar productos tecnológicos en tres dimensiones mediante el reconocimiento de tarjetas físicas utilizando la cámara de un dispositivo móvil.

El usuario puede interactuar con los objetos virtuales para consultar información relacionada con el inventario, como el nombre del producto, código, precio, stock disponible y estado de reposición.

La propuesta se encuentra relacionada con el Sistema de Inventario Autónomo Zero-Touch, complementando conceptualmente su módulo de catálogo de productos y control de existencias.

## 2. Objetivo

Demostrar la aplicación de tecnologías de realidad aumentada en la gestión de inventarios mediante un catálogo interactivo que facilite la visualización de productos tecnológicos y la consulta de su disponibilidad.

## 3. Funcionalidades

- Acceso a la cámara mediante el navegador web.
- Reconocimiento de tarjetas físicas mediante seguimiento de imágenes.
- Visualización de modelos tridimensionales.
- Interacción con objetos virtuales.
- Rotación de modelos 3D.
- Consulta de información de productos.
- Visualización del precio y stock disponible.
- Identificación de productos con stock bajo.
- Modo de visualización 3D sin cámara.
- Interfaz adaptable a dispositivos móviles.

## 4. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| MindAR | Reconocimiento y seguimiento de imágenes en realidad aumentada. |
| A-Frame | Visualización e interacción con objetos tridimensionales. |
| HTML5 | Estructura de la aplicación web. |
| CSS3 | Diseño de la interfaz gráfica. |
| JavaScript | Gestión de eventos y lógica del prototipo. |
| GLB | Formato de los modelos tridimensionales. |
| GitHub Pages | Alojamiento y publicación de la aplicación web. |

## 5. Estructura del proyecto

- index.html: estructura principal de la aplicación.
- styles.css: estilos de la interfaz gráfica.
- app.js: lógica de funcionamiento e interacción.
- assets/targets.mind: archivo compilado de imágenes de referencia.
- assets/models/: modelos tridimensionales de los productos.
- assets/markers/: tarjetas utilizadas para el reconocimiento.
- README.md: documentación del proyecto.

## 6. Funcionamiento del prototipo

1. El usuario accede a la aplicación web.
2. Selecciona el modo de realidad aumentada.
3. Autoriza el acceso a la cámara.
4. Apunta hacia una tarjeta del catálogo.
5. MindAR reconoce la imagen de referencia.
6. A-Frame representa el modelo tridimensional correspondiente.
7. El usuario interactúa con el objeto virtual.
8. La aplicación muestra la información de inventario del producto.

## 7. Demostración en línea

Acceder al prototipo mediante el siguiente enlace:

https://naomi0208.github.io/zero-touch-AR/

## 8. Instrucciones de uso

### Realidad aumentada

1. Abrir la aplicación desde un navegador compatible.
2. Seleccionar la opción Iniciar cámara AR.
3. Permitir el acceso a la cámara.
4. Imprimir o mostrar las tarjetas disponibles en assets/markers/.
5. Apuntar la cámara hacia una de las tarjetas.
6. Tocar el modelo tridimensional para consultar su información.

### Visualización 3D sin cámara

Seleccionar la opción Vista 3D sin cámara para explorar los modelos e interactuar con ellos sin utilizar tarjetas físicas.

### Ejecución local

1. Descargar o clonar el repositorio.
2. Abrir el proyecto en Visual Studio Code.
3. Instalar la extensión Live Server.
4. Ejecutar index.html mediante Live Server.

## Tarjetas de realidad aumentada

Para utilizar el prototipo, imprime las siguientes tarjetas o muéstralas desde otro dispositivo.

### Mouse inalámbrico

![Tarjeta Mouse](assets/markers/tarjeta_mouse.png)

### Teclado mecánico

![Tarjeta Teclado](assets/markers/tarjeta_teclado.png)

### Laptop

![Tarjeta Laptop](assets/markers/tarjeta_laptop.png)

## Documentación

- [Pruebas funcionales](docs/pruebas.md)
- [Arquitectura del prototipo](docs/diagrams/arquitectura.png)
- [Flujo de funcionamiento](docs/diagrams/flujo_funcionamiento.png)

## Evidencias del funcionamiento

### Pantalla principal

![Inicio](docs/screenshots/01_pantalla_inicio.png)

### Mouse en realidad aumentada

![Mouse AR](docs/screenshots/02_mouse_ar.png)

### Interacción con el mouse

![Información](docs/screenshots/03_mouse_informacion.png)

### Alerta de stock bajo

![Stock bajo](docs/screenshots/05_teclado_stock_bajo.png)

### Laptop en realidad aumentada

![Laptop AR](docs/screenshots/06_laptop_ar.png)

### Vista 3D sin cámara

![Vista 3D](docs/screenshots/08_vista_3d.png)

## Video de demostración

[![Demostración Zero-Touch AR](docs/screenshots/01_pantalla_inicio.png)](https://youtube.com/shorts/sGZtEMsRMeU)

Haz clic en la imagen para visualizar la demostración del prototipo de realidad aumentada.

## 9. Referencias tecnológicas

- MindAR: https://github.com/hiukim/mind-ar-js
- Documentación MindAR: https://hiukim.github.io/mind-ar-js-doc/
- A-Frame: https://aframe.io/
- GitHub Pages: https://pages.github.com/