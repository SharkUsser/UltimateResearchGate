# Arquitectura y referencia visual

## Qué se conservó del HTML de referencia

Se compararon `index(1).html` y el adjunto `index(4).html` antes de implementar los cambios. Ambos tienen 135 267 bytes y el mismo SHA-256, `d79825bd8050bafeb4da783b680d4776b32c5a6844848452c6e93dd6ffeb1b4b`.

| Elemento observado en el original | Aplicación en la entrega |
| --- | --- |
| Acceso institucional en dos columnas. Panel guinda en gradiente y formulario blanco enmarcado. | La portada conserva la composición, el titular con acento dorado y los indicadores. Los números proceden del catálogo demo. Una superficie toroidal ilustrada identifica visualmente la portada y las cabeceras. |
| Guinda #7A1839, oscuro #421421, claro #941F49, dorado #D9A92B, claro #F5D77A, marfil #FAF7F5, borde #EADDE1 y texto secundario #6E5D65. | Los colores compartidos están en `css/tokens.css`. Las insignias de estado añaden color y texto para diferenciar cada resultado. |
| Plus Jakarta Sans, títulos de peso 700/800, tarjetas con radios cercanos a 24 px y sombras en capas. | Tipografía original y alternativas técnicas del sistema, controles con foco visible, tarjetas y marcos reutilizados en los tres roles. |
| Contenedor ancho, portada, indicadores, tarjetas, chips, filtros, directorio, fichas, paneles de seguimiento y cronología. | Ancho máximo de 1280 px, grillas adaptables, detalles expandibles, barras de progreso y un menú contextual por rol. |
| Pantallas de acceso, inicio de estudiante, perfil, ruta, oportunidades, laboratorios, asistente y notificaciones. | Acceso y panel del Aspirante, Mi ruta incorporada en Inicio, perfil desde el avatar, campana y orientador flotante con cuatro tareas. |
| Panel, proyectos, publicación, solicitudes y perfil del investigador. Panel administrativo, usuarios, proyectos, laboratorios y reportes. | Investigador con adscripción y edición de sus convocatorias. Administrador con alta visual de cuentas y auditoría. Directorio, catálogo y reportes siguen disponibles. |

## Archivos y responsabilidades

| Archivos | Responsabilidad |
| --- | --- |
| [index.html](index.html) | Entrada con rutas relativas. Carga ordenada de scripts clásicos con `defer`. |
| [tokens.css](css/tokens.css), [components.css](css/components.css), [layout.css](css/layout.css) | Sistema visual, componentes, layouts y puntos de adaptación. |
| [marca.svg](assets/marca.svg), [superficie.webp](assets/superficie.webp) | Marca y superficie paramétrica generadas para el proyecto. Se cargan desde la carpeta local. |
| [data.js](js/data.js), [state.js](js/state.js) | Catálogos de referencia, fechas civiles, cuenta inicial, búsquedas, cupos y fábrica de estados de sesión. |
| [validation.js](js/validation.js), [accounts.js](js/accounts.js) | Campos, correo único, confirmación, roles, alta pública o administrativa e ingreso en memoria. |
| [profile.js](js/profile.js), [compatibility.js](js/compatibility.js) | Perfil, archivo real, avance y etapas, cálculo puro por factores y recomendaciones. |
| [opportunities.js](js/opportunities.js) | Filtros, fechas de convocatorias y publicación o edición limitada al propio laboratorio. |
| [applications.js](js/applications.js), [notifications.js](js/notifications.js) | Transiciones, historial, instantánea del envío, terminalidad, vacantes y avisos con destinatario. |
| [ui.js](js/ui.js), [main.js](js/main.js) | Elementos, iconos, eventos, navegación, formularios y confirmaciones. |
| [views-access.js](js/views-access.js), [views-catalog.js](js/views-catalog.js) | Acceso, cabecera, Inicio del Aspirante, catálogo, directorio y detalle. |
| [views-profile.js](js/views-profile.js), [tanobot.js](js/tanobot.js) | Editores sincronizados, CV y orientador local. |
| [views-workflow.js](js/views-workflow.js), [views-management.js](js/views-management.js) | Seguimiento, solicitudes, notificaciones, investigador, administración y reportes. |
| [tests.html](tests/tests.html), [tests.js](tests/tests.js), [runner.js](tests/runner.js) | Página ejecutable, casos unitarios, auditoría y coordinación de pruebas por ancho. |
| [interfaz.html](tests/interfaz.html), [recorridos.js](tests/recorridos.js) | Entrada aislada que carga los mismos scripts y estilos de la app y prueba sus controles reales. |

## Cómo fluyen los datos

1. Al abrirse el documento, `createState` crea un administrador, el catálogo demo y colecciones vacías de solicitudes y notificaciones.
2. Los formularios y botones llaman a operaciones de dominio. Cada operación comprueba el actor, sus permisos y los valores antes de modificar los objetos en memoria.
3. Perfil y TanoBot comparten los mismos arrays de intereses y competencias. Marcar opciones actualiza los elementos afectados y respeta la posición del usuario.
4. Una solicitud enlaza persona, convocatoria y laboratorio. Copia los datos del momento del envío y conserva la referencia al `File`. Modificar un proyecto o reemplazar el CV del perfil después del envío mantiene la información histórica de la solicitud.
5. Los estados y los avisos se generan en el mismo cambio. La admisión vuelve a comprobar las plazas disponibles. El lector de notificaciones abre el identificador exacto de la postulación.
6. La aplicación reconstruye vistas a partir del estado común. Un puntero numérico de navegación en la History API permite volver a la ruta y posición anteriores. Las credenciales, los datos académicos y los archivos permanecen en los objetos JavaScript de la pestaña.
7. Al recargar, la aplicación fabrica un estado nuevo. Las pruebas crean sus colecciones y cuentas dentro de cada caso aislado.

## Entorno de ejecución

HTML, CSS, JavaScript clásico, DOM, `File`, `FormData`, `dialog` y direcciones temporales de objeto para descargar CV. El calendario usa días civiles locales y considera incluido el día de cierre. Las fechas de muestra se construyen a partir del día de apertura del prototipo. La fuente original de Google Fonts es el único recurso externo opcional.

El sonido, los servicios de datos y los procesos en segundo plano no intervienen en los recorridos. Los cargos y nombres de ejemplo describen el catálogo ficticio. La adscripción declarada al registrar un investigador organiza los permisos de la demostración y carece de verificación externa.

