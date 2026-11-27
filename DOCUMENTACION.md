# Documentación del proyecto "Ideas en marcha"

## 1. Resumen ejecutivo

"Ideas en marcha" es una página web estática orientada a inspirar y motivar al usuario a transformar ideas en proyectos. La interfaz presenta una sección principal, tres tarjetas de inspiración, una sección descriptiva, navegación interna y un reloj analógico con la hora local.

El proyecto no utiliza frameworks ni procesos de compilación: se compone únicamente de HTML, CSS y JavaScript.

## 2. Objetivo del sitio

Dar una experiencia sencilla, visual y accesible en la que el usuario pueda:

- Presentarse con un mensaje claro sobre creatividad y acción.
- Consultar tres enfoques iniciales: observar, explorar y compartir.
- Navegar entre las secciones de la página.
- Cambiar entre tema claro y tema oscuro.
- Consultar la hora local mediante un reloj analógico.
- Utilizar la página en equipos móviles y de escritorio.

## 3. Público objetivo

- Personas interesadas en creatividad, proyectos personales o inspiración.
- Usuarios que navegan desde dispositivos móviles o de escritorio.
- Personas que utilizan lectores de pantalla o prefieren interfaces con movimiento reducido.

## 4. Alcance funcional

### 4.1. Navegación

El encabezado ofrece acceso a:

- **Ideas:** sección con las tarjetas de inspiración.
- **Sobre este sitio:** sección con el mensaje principal.
- **Hablemos:** enlace al pie de página.
- **Volver arriba:** retorno a la sección inicial.
- El pie de página presenta la identidad del sitio, un mensaje breve, el año actual y un enlace de regreso al inicio.

En tamaños menores a 760 px, la navegación se transforma en un menú desplegable controlado por un botón.

### 4.2. Cambio de tema

El usuario puede alternar entre tema claro y oscuro desde el botón ubicado en el encabezado.

El estado visual afecta variables CSS globales, como:

- Colores de texto y fondos.
- Bordes y superficies.
- Colores de tarjetas.
- Botones.
- Reloj analógico.

El tema seleccionado se aplica durante la sesión actual; no se utiliza almacenamiento persistente.

### 4.3. Reloj analógico

La página muestra un reloj fijo en la esquina inferior derecha. Las agujas representan:

- Hora.
- Minutos.
- Segundos.

La hora se obtiene del dispositivo del usuario y se actualiza cada segundo mediante `setInterval()`.

### 4.4. Año actual

El pie de página muestra automáticamente el año actual a través de JavaScript.

## 5. Arquitectura de la solución

```text
MiWeb/
|-- index.html        Estructura y contenido
|-- style.css         Presentacion, temas y responsive
|-- script.js         Interacciones y reloj
`-- DOCUMENTACION.md   Documentacion funcional y tecnica
```

No existen servicios externos propios ni APIs de datos. Los únicos recursos remotos declarados son las fuentes de Google Fonts utilizadas para la tipografía.

## 6. Descripción técnica

### 6.1. index.html

Define la estructura semántica de la aplicación:

- `header` y `nav` para navegación.
- `main` para el contenido principal.
- `section` para las áreas "Inicio", "Ideas" y "Sobre este sitio".
- `footer` para la identidad del sitio, el año y la navegación secundaria.
- `aside` para el reloj local.
- SVG para la representación del reloj.

Se incluyen atributos ARIA para describir controles y el estado del menú.

### 6.2. style.css

El diseño se controla con variables CSS declaradas en `:root`.

La variante oscura modifica dichas variables bajo el selector:

```css
html[data-theme="dark"]
```

Características principales:

- Diseño adaptable con CSS Grid y Flexbox.
- Pie de página destacado con contraste basado en las variables del tema activo y una disposición apilada en móvil.
- Contenido limitado a un ancho máximo de 1120 px.
- Animaciones suaves en enlaces y botones.
- Punto de ruptura principal en 760 px.
- Punto de ruptura adicional en 420 px.
- Desactivación efectiva de transiciones y desplazamiento suave cuando el sistema solicita movimiento reducido.

### 6.3. script.js

Responsabilidades:

- Abrir y cerrar el menú móvil.
- Sincronizar el atributo `aria-expanded`.
- Actualizar las etiquetas accesibles del menú.
- Alternar entre tema claro y oscuro.
- Actualizar el año del pie de página.
- Posicionar las agujas del reloj mediante transformaciones SVG.
- Publicar la hora local en la etiqueta ARIA del reloj.

## 7. Requisitos técnicos

### Requisitos mínimos

- Navegador moderno compatible con HTML5, CSS Grid, Flexbox, variables CSS y JavaScript ES6.
- Conexión opcional para cargar Google Fonts; sin ella, se utilizan fuentes disponibles en el sistema.
- No requiere instalación de paquetes ni servidor de aplicaciones.

### Ejecución local

Abrir `index.html` directamente en el navegador o publicar los archivos en cualquier servidor web estático.

Ejemplo con un servidor local desde la raíz del proyecto:

```powershell
python -m http.server 8000
```

Después, acceder a `http://localhost:8000`.

## 8. Prueba funcional recomendada

| Caso | Acción | Resultado esperado |
|---|---|---|
| Carga inicial | Abrir la página | Se muestran encabezado, hero, ideas, sección descriptiva y pie |
| Navegación interna | Pulsar "Ideas" | Se desplaza hasta la sección correspondiente |
| Tema claro a oscuro | Pulsar el botón de tema | Cambian los colores y el texto pasa a "Claro" |
| Tema oscuro a claro | Pulsar el botón de nuevo | Se restauran los colores claros |
| Menú móvil | Pulsar el botón hamburguesa | El menú se abre y `aria-expanded` cambia a `true` |
| Cierre de menú | Seleccionar un enlace móvil | El menú se cierra y `aria-expanded` cambia a `false` |
| Reloj | Observar las agujas | Las posiciones representan la hora actual |
| Año actual | Revisar el pie | Se muestra el año del sistema |
| Volver arriba | Pulsar "Volver arriba" | La vista retorna al inicio |
| Pie de página | Cambiar entre temas y reducir el ancho | Mantiene contraste y se reorganiza sin desbordarse |
| Redimensionado | Abrir con ancho menor a 760 px | Aparece el menú móvil y las tarjetas pasan a una columna |

## 9. Consideraciones de calidad

### Accesibilidad

- Uso de enlaces con destinos internos.
- Navegación con etiqueta descriptiva.
- Botones con etiquetas ARIA.
- Estado del menú expresado mediante `aria-expanded`.
- Reloj SVG con etiqueta dinámica.
- Compatibilidad con `prefers-reduced-motion`.

### Rendimiento

- El proyecto no utiliza build ni librerías JavaScript externas.
- Las fuentes remotas son los únicos recursos que podrían retrasar el primer renderizado.
- El reloj ejecuta una operación ligera una vez por segundo.

### Seguridad

- No se procesan datos personales ni se realizan envíos a servidores.
- No existen formularios, cookies ni autenticación.
- Las referencias externas se limitan a fuentes de Google Fonts.

## 10. Limitaciones conocidas

- El tema no persiste después de recargar la página.
- El menú móvil solo se valida visualmente para pantallas menores a 760 px.
- "Hablemos" enlaza a una sección de pie de página, no a un canal de contacto real.
- Los enlaces "Leer más" reutilizan secciones existentes y no muestran contenido adicional.
- No hay pruebas automatizadas ni configuración de despliegue incluida.

## 11. Evolución recomendada

Si el proyecto pasa a producción o crece funcionalmente, se recomienda priorizar:

1. Persistir el tema elegido con `localStorage`.
2. Añadir pruebas automatizadas para navegación y cambio de tema.
3. Incorporar un canal de contacto real.
4. Evaluar si Google Fonts puede ser sustituido por recursos locales para mejorar privacidad y disponibilidad.
5. Añadir metadatos sociales y favicon.
6. Ejecutar auditorías de Lighthouse y validación HTML.

## 12. Criterios de aceptación

La versión documentada se considera completa cuando:

- Se muestra correctamente en escritorio y móvil.
- Todos los enlaces internos llevan a una sección existente.
- El cambio de tema actualiza correctamente el documento y el control.
- El menú móvil informa y actualiza su estado accesible.
- El reloj refleja la hora local con precisión.
- El año mostrado corresponde al año del dispositivo.
