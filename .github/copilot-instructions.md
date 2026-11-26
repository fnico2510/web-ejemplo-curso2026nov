# Instrucciones para GitHub Copilot

## Contexto del proyecto

- Este proyecto es una pagina web estatica llamada "Ideas en marcha".
- La implementacion usa HTML, CSS y JavaScript vanilla.
- No hay framework frontend, empaquetador, gestor de paquetes, backend ni API propia.
- Los archivos principales son `index.html`, `style.css`, `script.js` y `DOCUMENTACION.md`.
- Los recursos externos declarados son unicamente las fuentes de Google Fonts.

## Objetivo de los cambios

- Mantener una pagina sencilla, visual y accesible.
- Realizar cambios precisos y mantener el comportamiento existente.
- No introducir dependencias ni configuraciones de compilacion salvo que el usuario lo solicite.
- Actualizar `DOCUMENTACION.md` cuando se anadan capacidades o cambie el comportamiento funcional.

## Convenciones HTML

- Mantener HTML5 semantico: `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`.
- Conservar los enlaces internos y sus destinos `#inicio`, `#ideas`, `#sobre-mi` y `#contacto`.
- Los controles interactivos deben incluir nombres accesibles mediante texto visible o atributos ARIA.
- Mantener atributos como `aria-expanded`, `aria-controls`, `aria-pressed` y `aria-label` sincronizados con el estado.
- Conservar el atributo `lang="es"` y los metadatos principales.
- Los elementos decorativos deben usar `aria-hidden="true"` cuando no aporten informacion.

## Convenciones CSS

- Respetar el sistema de variables CSS definido en `:root`.
- Mantener el tema claro como predeterminado y el tema oscuro en `html[data-theme="dark"]`.
- Utilizar nombres de clase existentes y modificar las variables antes de duplicar selectores.
- Mantener la disposicion responsiva basada en Flexbox y CSS Grid.
- Conservar los puntos de ruptura principales:
  - Menos de 760 px: navegacion movil y tarjetas en una columna.
  - Menos de 420 px: ajustes compactos para encabezado y reloj.
- Evitar anchuras fijas innecesarias y conservar el contenido limitado a los anchos actuales del diseno.
- Respetar `prefers-reduced-motion` y no introducir animaciones que impidan navegar con comodidad.
- Mantener contraste adecuado entre texto, superficies y controles.

## Convenciones JavaScript

- Usar JavaScript vanilla y APIs compatibles con navegadores modernos.
- Mantener las consultas DOM en `script.js`.
- No agregar frameworks, librerias ni paquetes para comportamientos sencillos.
- Inicializar cada funcionalidad de forma defensiva y mantener compatibilidad con la estructura existente.
- Los eventos de enlaces y controles deben cerrar o actualizar el estado visible y accesible.
- Mantener el reloj actualizado una vez por segundo y expresar la hora en el atributo ARIA del SVG.
- El ano del pie de pagina debe obtenerse con `new Date().getFullYear()`.
- Evitar almacenamiento persistente salvo que se solicite expresamente.
- No anadir llamadas a API, seguimiento, cookies o datos personales sin una instruccion clara.

## Funcionalidades existentes

Conservar estos comportamientos al realizar cambios:

1. El encabezado permite navegar a las secciones principales.
2. El menu movil abre y cierra mediante `.menu-toggle` y actualiza `aria-expanded`.
3. El boton `#theme-toggle` alterna `data-theme` entre `light` y `dark`.
4. Las variables CSS cambian los colores de superficies, texto, tarjetas y reloj segun el tema.
5. El reloj analogo muestra hora, minutos y segundos mediante las lineas SVG.
6. El pie de pagina muestra el ano actual.
7. Los enlaces internos deben desplazarse suavemente y respetar el movimiento reducido.

## Accesibilidad

- Todo elemento interactivo debe ser utilizable desde teclado.
- No eliminar estados de foco visibles.
- Asociar iconos decorativos o texto abreviado con una etiqueta accesible.
- Mantener un orden de lectura coherente con el recorrido visual.
- No basar un cambio de estado solo en color.
- Mantener textos alternativos y etiquetas ARIA significativos.

## Responsividad

- Probar escritorio, tableta y movil.
- En movil, comprobar que no exista desbordamiento horizontal.
- El menu movil debe estar oculto por defecto y desplegarse de forma clara al activarse.
- Las tres tarjetas deben pasar de tres columnas a una columna en el punto de ruptura principal.
- El reloj fijo no debe tapar contenido clave ni desbordar pantallas pequenas.

## Validacion

Antes de finalizar un cambio:

- Revisar que `index.html` siga cargando con `style.css` y `script.js`.
- Comprobar los enlaces internos y el desplazamiento.
- Comprobar el cambio entre tema claro y oscuro.
- Abrir y cerrar el menu con el punto de ruptura movil.
- Verificar el reloj y el ano actual.
- Redimensionar la pagina para detectar desbordamientos.
- Reducir o desactivar el movimiento en el navegador y confirmar que no se producen animaciones molestas.
- Si existe un navegador disponible, revisar visualmente el resultado.

## Formato y estilo

- HTML: sangria de dos espacios y atributos colocados de forma consistente.
- CSS: mantener las variables, propiedades y media queries ordenadas por componente.
- JavaScript: usar nombres descriptivos, comillas dobles y punto y coma segun el codigo existente.
- Evitar comentarios innecesarios; documentar solo logica no evidente.
- Mantener nombres y textos en espanol.

## Ejecucion local

Abrir `index.html` directamente o publicar el proyecto con un servidor web estatico. Para una comprobacion local rapida:

```powershell
python -m http.server 8000
```

Después, abrir `http://localhost:8000`.