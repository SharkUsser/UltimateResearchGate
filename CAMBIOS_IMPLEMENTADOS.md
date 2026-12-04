# Matriz de cumplimiento

Los 103 identificadores aprobados conservan su numeración. Los enunciados resumen las observaciones del User Test. El alcance aplicado corresponde al prompt maestro, incluida la adaptación del punto 118 al estado temporal.

Cada fila relaciona **requisito aprobado → ubicación en código → prueba realizada**. Los nombres JavaScript sin carpeta corresponden a `js/`, salvo los archivos de la carpeta `tests/` indicados expresamente.

| Clave | Qué se verificó |
| --- | --- |
| T01–T24 | Casos ejecutables de estado, permisos, algoritmo, archivos, vacantes e integridad en `tests/tests.js`. |
| V01–V15 | Recorridos de los controles reales ejecutados en Chromium a 1440, 1024, 768 y 390 px, con una sesión nueva por ancho. |
| S01 | Comparación del HTML de referencia, paleta, familia, sombras, radios y composición. Revisión visual de la portada. |
| S02 | Inspección de recursos y scripts. Comprobación de rutas relativas, ausencia de escritura persistente y recurso tipográfico opcional. |
| S04 | Revisión del código de controles, selectores, rótulos, foco, estados, acciones, paginación y avisos. No equivale a una auditoría completa con lector de pantalla. |

Se obtuvieron **24/24 casos de reglas y 15/15 recorridos en cada ancho**. Una prueba de recorrido comprueba varias condiciones y puede respaldar más de una fila. En los requisitos visuales o de contenido, el recorrido identifica la pantalla que se abrió. S01 y S04 identifican las revisiones de estilo o de código que complementan ese recorrido.

## Prioridad crítica

| ID | Requisito aprobado | Ubicación en código | Prueba realizada |
| ---: | --- | --- | --- |
| 1 | Alta pública restringida a dos roles | accounts.js · createAccount, views-access.js · accountForm | T03, V01 |
| 2 | Administrador único al arrancar, usuarios y solicitudes vacíos | state.js · createState | T01, V01, V15 |
| 5 | Permisos internos de aspirante, investigador y administrador | state.js · requireRole y ownLab, main.js · allow | T03, T17, V09, V12 |
| 7 | Regreso al origen desde los detalles de proyecto | main.js · capture, go, restoreRoute | V05, V06 |
| 8 | Selecciones de intereses y competencias sin salto al inicio | views-profile.js · syncWidgets, main.js · profileChanged | V03, V04 |
| 9 | Un envío como máximo por aspirante y convocatoria | applications.js · eligibility y apply | T12, T13, V07 |
| 10 | Confirmación previa al envío | views-workflow.js · modalContent, main.js · handleForm | V07 |
| 11 | Confirmación previa al retiro | views-workflow.js · modalContent, applications.js · transition | V08 |
| 12 | Secuencia de estados válida y alternativas de rechazo o retiro | applications.js · allowed y transition | T14, T15, V09, V14 |
| 13 | Inmutabilidad de solicitudes finalizadas | applications.js · allowed, views-workflow.js · appCard | T13–T16, V08, V14 |
| 14 | Vacantes comprobadas antes de aceptar o reducir el cupo | state.js · free, applications.js · transition, opportunities.js · save | T16, T19, V09 |
| 15 | CV accesible como archivo de sesión asociado al envío | profile.js · setCV, applications.js · apply, main.js · download | T05, T12, T23, V03, V09 |
| 16 | Recomendaciones calculadas con el perfil vigente | compatibility.js · recommendations, main.js · profileChanged | T04, T19, V04, V05 |
| 19 | Continuidad del recorrido desde el alta hasta la respuesta final | main.js · go y handleForm, views-workflow.js | V02, V05–V11, V14 |

## Prioridad alta

| ID | Requisito aprobado | Ubicación en código | Prueba realizada |
| ---: | --- | --- | --- |
| 20 | Recuperación del diseño de la primera versión | css/tokens.css, css/components.css, css/layout.css | S01, V01, V13 |
| 21 | Paleta guinda, dorado y marfil | css/tokens.css · variables de color | S01 |
| 22 | Plus Jakarta Sans como única familia de diseño | css/tokens.css, main.js · carga opcional de fuente | S01, S02 |
| 23 | Tarjetas con marcos, radios y sombras suaves | css/components.css · panel, project-card y lab-card | S01, V06, V13 |
| 24 | Distribución y espacios de los formularios y paneles | css/layout.css · access, split, filters y form-grid | V01, V03, V06, V12 |
| 25 | Jerarquía de títulos, acciones y datos secundarios | ui.js · hero, head y metric, css/tokens.css | S01, V01, V03 |
| 26 | Composición institucional con portada, métricas y contenido desarrollado | views-access.js · access, views-catalog.js · homeStudent | S01, V01, V02 |
| 27 | Componentes visuales comunes a los tres roles | ui.js, views-management.js, css/components.css | V02, V09, V12 |
| 28 | Navegación superior contextual reducida | ui.js · navs, views-access.js · navbar | V01, V09, V12 |
| 29 | Mi perfil en el menú del avatar | views-access.js · navbar, main.js · activate | V03 |
| 30 | Mi ruta dentro de Inicio | profile.js · route, views-catalog.js · homeStudent | T20, V02, V08 |
| 31 | Campana junto al avatar con no leídas | views-access.js · navbar, notifications.js · list | V11 |
| 32 | TanoBot flotante para aspirantes | tanobot.js · renderBot, css/layout.css · bot-fab | V04, V05, V09 |
| 33 | Accesos sin duplicación en la barra principal | ui.js · navs, views-access.js · navbar | S01, V03, V09 |
| 34 | Mis postulaciones en la navegación principal del aspirante | ui.js · navs | V07, V08 |
| 35 | Iconos de línea y etiquetas comprensibles | ui.js · ic, views-access.js · navbar | S01, S04, V03, V11 |
| 36 | Estados de foco, acción, selección y procesamiento | css/tokens.css, css/components.css, main.js · eventos | S04, V04, V07 |
| 37 | Afinidad con cinco factores y peso de competencias del 20 % | compatibility.js · weights y compatibility | T06–T10 |
| 38 | Distinción entre afinidad y requisitos obligatorios | compatibility.js · compatibility, applications.js · eligibility | T11, V05, V07 |
| 39 | Intereses y líneas principales o secundarias | compatibility.js · factor I, profile.js · primary | T04, T06, T10, T24 |
| 40 | Competencias coincidentes sobre las solicitadas | compatibility.js · factor C | T06, T09, T10 |
| 41 | Compatibilidad de disponibilidad semanal por rango | data.js · ranges, compatibility.js · factor H | T06, T08–T10 |
| 42 | Compatibilidad de días presenciales | compatibility.js · factor D | T06, T08–T10, V07 |
| 43 | Historial personal de postulaciones en la misma área o línea | compatibility.js · factor T, applications.js · snapshot | T07, T12 |
| 44 | Renormalización cuando el aspirante carece de historial | compatibility.js · suma de pesos evaluables | T06, T09 |
| 45 | Desglose por factor, aportes, cobertura y pendientes | views-catalog.js · fitFull y fitMini | T06–T10, V05 |
| 46 | Explicación de requisitos cumplidos o pendientes y datos faltantes | views-catalog.js · detail y fitFull | T05, T10, T11, V03, V07 |
| 47 | Las competencias declaradas orientan la afinidad sin certificarla | views-profile.js · profile, views-catalog.js · fitFull, applications.js · eligibility | T11, V03, V09 |
| 48 | Posibilidad de postular con afinidad parcial o incluso nula | applications.js · eligibility y apply | T11 |
| 49 | Líneas de investigación en filtros, fichas y convocatorias | data.js, opportunities.js · filter y save, views-catalog.js | T18, V06, V10 |
| 50 | Días presenciales y virtuales con ausencias explícitas | views-catalog.js · detail, views-workflow.js · modalContent | T10, V07, V09 |
| 51 | Modalidad, duración, dedicación y calendario visibles | opportunities.js · hoursLabel, views-catalog.js · detail | V05, V07, V10 |
| 52 | Exclusión de convocatorias ya postuladas en las sugerencias | compatibility.js · recommendations | T13, V07, V08 |
| 53 | Retirada visible en el catálogo y excluida del siguiente envío | applications.js · eligibility, views-catalog.js · projectCard y detail | T13, V08 |
| 54 | Regreso entre páginas conservando contexto, filtros y orientador | main.js · capture, go y restoreRoute | V05, V06, V13 |

## Prioridad media

| ID | Requisito aprobado | Ubicación en código | Prueba realizada |
| ---: | --- | --- | --- |
| 59 | Competencias agrupadas por categoría de conocimiento | data.js · skillGroups, views-profile.js · picker | T04, V03, V04 |
| 60 | Buscadores y selectores múltiples de intereses y competencias | views-profile.js · picker y searchPicker | S04, V03, V04 |
| 61 | Catálogos amplios sin una pared de opciones | views-profile.js · picker, css/components.css · option-scroll | T22, V03, V04 |
| 62 | País de procedencia en el perfil recibido | profile.js · save, views-profile.js, views-workflow.js · appCard | T04, V03, V09 |
| 64 | Disponibilidad expresada en rangos | data.js · ranges, profile.js · hours | T04, T10, V03 |
| 65 | Días disponibles seleccionables | profile.js · day, views-profile.js · profile | T04, T10, V03 |
| 66 | Disponibilidad inicial sin valor supuesto | accounts.js · createAccount, compatibility.js · factor H | T04, T08, T09 |
| 67 | Confirmación visual de las modificaciones | ui.js · toast, main.js · profileChanged y handleForm | V03, V07, V08, S04 |
| 69 | Perfil y TanoBot comparten intereses y competencias | profile.js · setSelection, views-profile.js · syncWidgets | T04, V04 |
| 70 | Cuatro tareas guiadas de TanoBot | tanobot.js · choices y botContent | S04, V04, V05 |
| 73 | Continuidad de selección al abrir, cerrar y navegar | tanobot.js · renderBot, main.js · capture y restoreRoute | V04, V05 |
| 74 | Selección estable sin redibujar el panel de chips completo | views-profile.js · syncWidgets, main.js · profileChanged | V04 |
| 75 | Selección manual disponible desde Mi perfil | views-profile.js · profile y picker | V03 |
| 76 | Actividades principales de la convocatoria | data.js, views-catalog.js · detail, views-management.js · editor | V05, V10 |
| 77 | Investigador principal en el detalle | data.js, views-catalog.js · detail | V05, V10 |
| 78 | Integrantes del equipo y rótulo cuando faltan | data.js, views-catalog.js · detail, ui.js · facts | V05, V10 |
| 79 | Colaboración nacional o internacional informada o pendiente | data.js, views-catalog.js · detail | V05, V10 |
| 80 | Filtro de oportunidades por área de investigación | opportunities.js · filter, main.js · change | T18, T22, V06 |
| 81 | Días restantes según fecha civil y cierre inclusivo | state.js · remaining y open, views-catalog.js · calendarLabel | T18 |
| 82 | Retirar desde Mis postulaciones | views-workflow.js · appCard, applications.js · transition | T13, V08 |
| 83 | Retirar desde el detalle cuando hay una solicitud activa | views-catalog.js · detail, views-workflow.js · modalContent | S04, T13 |
| 85 | Motivo de retiro opcional | data.js · reasons, applications.js · transition | T13, T20, V08 |
| 86 | Motivos predefinidos sin categoría Otros | data.js · reasons, views-workflow.js · modalContent | T13, V08 |
| 87 | Historial con actor, rol y fecha | applications.js · event y transition | T12–T15, V08, V09 |
| 88 | Paneles desplegables para el seguimiento | views-workflow.js · appCard y appsPage | V08–V11 |
| 90 | Activas y finalizadas con contadores | views-workflow.js · appsPage | T20, V08, V09, V14 |
| 91 | Colores y rótulos diferenciados de los estados | ui.js · state, css/components.css · state | S04, V07, V14 |
| 92 | Fechas y movimientos conservados en cada solicitud | applications.js · apply y event, views-workflow.js · appCard | T12, T14, V08, V09 |
| 93 | Aviso prioritario de entrevista | applications.js · transition, notifications.js · add | T14, V09, V11 |
| 94 | Avisos de aceptación y rechazo | notifications.js · add, views-workflow.js · notifications | T14–T16, V11, V14 |
| 95 | Confirmaciones efímeras para envío, retiro y revisión rutinaria | applications.js · transition, main.js · handleForm | T12–T14, V07 |
| 96 | Filtros de notificaciones y marcado global por cuenta | notifications.js · list y readAll, views-workflow.js · notifications | T14, V11 |
| 97 | Avisos más recientes primero, no leídas y destino correcto | notifications.js · add y read, main.js · open-note | T14, V11, V14 |
| 98 | Progreso real en Mi ruta | profile.js · route, main.js · consulta y apertura de cronología | T20, V03, V08, V11 |
| 99 | Resumen de etapas con el detalle en la vista correspondiente | views-catalog.js · homeStudent, views-workflow.js · appCard | T20, V08, V09 |
| 100 | Indicadores de motivos de retiro y resultados | views-management.js · reports, counts y bars | T13, V12, V13 |

## Prioridad baja

| ID | Requisito aprobado | Ubicación en código | Prueba realizada |
| ---: | --- | --- | --- |
| 101 | Errores precisos y localizados | validation.js, main.js · showError mediante ui.js | T02, T05, T16, V02 |
| 102 | Indicador breve durante procesamiento y bloqueo de doble clic | main.js · submit y run-tests, css/components.css · spinner | S04, V07, V12 |
| 103 | Confirmación visual al completar operaciones | ui.js · toast, main.js · handleForm | S04, V03, V07, V12 |
| 104 | Consistencia en márgenes, controles, alturas y alineación | css/components.css, css/layout.css | S01, V01, V03, V12 |
| 105 | Textos legibles, ajuste de línea y detalle expandible | css/tokens.css, css/components.css, views-workflow.js | S01, S04, V05, V08, V12 |
| 106 | Etiquetas, navegación con teclado, foco y anuncios accesibles | index.html, views-access.js, main.js, css/tokens.css | S04, V04 |
| 107 | Estados vacíos con contexto y acciones pertinentes | ui.js · empty, views-catalog.js, views-workflow.js | V06, V11, V13 |
| 108 | Controles con acciones enlazadas | main.js · activate y handleForm | S04, V02–V14 |
| 109 | Buscadores y filtros combinables | opportunities.js · filter, views-profile.js · searchPicker | T18, T22, V06 |
| 110 | Tarjetas y grillas adaptables a un catálogo amplio | views-catalog.js · catalogRows, css/layout.css | T22, V06, V13 |
| 111 | Listas de solicitudes con paneles y carga por tramos | views-workflow.js · appsPage, main.js · more | S04, V08, V09 |
| 112 | Pruebas con perfiles incompletos | tests/tests.js · T08–T11 y T24 | T08–T11, T24 |
| 113 | Comparación de afinidades y transición por investigador | tests/tests.js, tests/recorridos.js, applications.js | T06–T10, T14–T16, V09, V14 |
| 114 | Coherencia entre notificaciones, destinatario y estado | notifications.js, tests/tests.js · audit | T14–T17, V11, V14 |
| 115 | Los errores conservan los valores de formularios | main.js · submit, validation.js | T02, T05, V02 |
| 116 | Identidad institucional en cuatro anchos | css/layout.css, tests/runner.js y recorridos.js | V01–V15 a 1440, 1024, 768 y 390 px |
| 117 | Auditoría ejecutable accesible al administrador | tests/tests.js · audit y run, views-management.js · checks | T21, V12 |
| 118 | Reinicio limpio al recargar, con el catálogo demo restablecido | state.js · createState, main.js · reset, tests/recorridos.js | T01, V15, S02 |

El punto 22 mantiene Plus Jakarta Sans y sus alternativas técnicas del sistema. El punto 118 restablece una única cuenta inicial y las convocatorias de demostración al recargar. Las cuentas, CV, solicitudes y avisos creados durante el uso se descartan.

