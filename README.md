# TECSOLMEC

Landing page de fabricación, montaje y mantenimiento industrial, desarrollada en HTML, CSS y JavaScript sin dependencias de compilación.

## Contenido

- Identidad visual basada en el logotipo aprobado de TECSOLMEC.
- Portada con selección manual de fotografías.
- Servicios y portafolio con filtros por actividad.
- Galería ampliable con navegación por botones y teclado.
- Presentación de la empresa y enlaces de contacto por correo y teléfono.
- Diseño adaptable a móviles, navegación por teclado y soporte de movimiento reducido.

## Estructura

```text
dist/
  index.html       Contenido y estructura de la landing
  styles.css       Diseño, adaptación a pantallas y animaciones
  script.js        Menú, portada, filtros y galería
  assets/          Logotipo y fotografías del proyecto
.openai/
  hosting.json     Identificación del sitio y directorio estático en Sites
```

Los archivos de `dist/` son el código fuente editable y los archivos listos para alojamiento; no requieren un proceso de build.

## Abrir localmente

Abrir `dist/index.html` en un navegador, o ejecutar desde la raíz:

```sh
python -m http.server 8080 --directory dist
```

Luego abrir <http://localhost:8080>.

## Editar

- Cambiar textos, contacto y fotografías de los proyectos en `dist/index.html`.
- Ajustar colores, espaciado y tamaños en `dist/styles.css`.
- Las fotografías y textos del selector de portada están en el arreglo `slides` de `dist/script.js`.
- Conservar la correspondencia entre `data-project` y el orden de las tarjetas al modificar la galería.

## Contacto y contenido

El teléfono y el correo actuales provienen del currículum suministrado para el proyecto. Está pendiente confirmar los datos comerciales definitivos. Los botones abren el cliente de correo o el marcador del dispositivo; no existe un backend de recepción de formularios.

Las fotografías y el logotipo fueron suministrados para TECSOLMEC. El contenido evita cifras de antigüedad, certificaciones y relaciones comerciales no confirmadas.

## Publicación

Versión privada de revisión: <https://tecsolmec-industrial.xacq.chatgpt.site>.

El sitio puede alojarse como archivos estáticos usando `dist/` como raíz. La configuración de Sites está en `.openai/hosting.json`. Este repositorio de GitHub no tiene un flujo de despliegue automático configurado.

## Verificación realizada

Se comprobaron la selección de portada, los filtros, la navegación de galería con teclado y Escape, el menú móvil, la carga de imágenes y el movimiento reducido. Se revisó la ausencia de desbordamiento horizontal a 320, 390, 768 y 1440 píxeles de ancho.
