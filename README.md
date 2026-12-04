# InvestíGate UPCH

Prototipo de investigación formativa para explorar laboratorios, postular y seguir una evaluación de principio a fin. Las cuentas, las convocatorias editadas, las solicitudes y los CV existen en la memoria de una sola pestaña. Los ocho laboratorios y las cuatro convocatorias iniciales son ejemplos ficticios.

## Abrir en Windows

1. Descarga `InvestiGate_UPCH.zip`.
2. Haz clic derecho en el ZIP, selecciona **Extraer todo** y abre la carpeta extraída `InvestiGate_UPCH`.
3. Haz doble clic en **index.html**. También puedes arrastrar ese archivo a un navegador de escritorio moderno. Mantén las carpetas `assets`, `css`, `js` y `tests` junto al HTML.
4. Para cambiar de rol durante una demostración, usa **menú del avatar → Cerrar sesión** e ingresa con la otra cuenta en la misma pestaña. Recargar, cerrar o abrir una pestaña independiente inicia otra demostración.

El proyecto funciona con scripts y estilos locales, sin instalación ni compilación. Plus Jakarta Sans se solicita a Google Fonts cuando se abre la aplicación. Si está instalada en el equipo puede usarse localmente. Sin acceso a la fuente, el navegador utiliza su tipografía de sistema.

## Cuenta inicial

| Rol | Correo | Contraseña de prueba |
| --- | --- | --- |
| Administrador | `admin@investigate.local` | `AdminDemo2026!` |

El navegador realiza la validación de acceso. Usa identidades, contraseñas y documentos de práctica. El código del cliente es inspeccionable y este mecanismo carece de garantías de autenticación de producción.

## Demostración guiada en una sola pestaña

| Paso | Qué hacer | Qué comprobar |
| --- | --- | --- |
| 1 | Ingresa con la cuenta inicial. Abre **Cuentas**. | Solo figura el administrador. Inicio muestra cero aspirantes, investigadores y solicitudes. |
| 2 | En **Cuentas → Crear cuenta**, crea un **Investigador** y elige **Laboratorio de Inteligencia Artificial**. Puedes usar `investigador@prueba.local` y una contraseña de prueba de seis o más caracteres. | La cuenta aparece en la tabla con su adscripción y fecha. El administrador sigue en su panel. |
| 3 | Cierra sesión. En **Crear cuenta**, regístrate como **Aspirante** con nombre, correo de prueba y carrera. Intenta confirmar una contraseña diferente y después corrígela. | El formulario conserva los campos al mostrar el error. Al crearse la cuenta se abre Inicio del aspirante. |
| 4 | En **avatar → Mi perfil**, completa ciclo, país y presentación. Marca **Inteligencia Artificial** como interés principal, **Python** y **Estadística** como competencias. Selecciona **6–11 horas** y **Martes**. Elige un PDF o Word de prueba de hasta 10 MB. | El CV muestra nombre, formato y tamaño. Los cambios de selección son inmediatos. Los campos de texto se aplican con **Guardar datos**. |
| 5 | Busca **Modelos de IA aplicados a imágenes clínicas anonimizadas** en Inicio, TanoBot y Oportunidades. Abre su detalle. | Antes de la primera postulación aparece **84 % de afinidad con 90 % de cobertura**. El desglose muestra un día presencial compatible de dos. |
| 6 | Pulsa **Postular**, revisa el horario y cancela. Repite y confirma. | Solo la confirmación crea la solicitud. En **Mis postulaciones → Activas** se conserva el archivo elegido al enviar. |
| 7 | Cierra sesión e ingresa como el investigador del paso 2. En **Solicitudes**, expande el envío, revisa el perfil y descarga el CV. Avanza por **En revisión**, **Entrevista** y **Aceptada**. | La cronología identifica al responsable. Se ocupa una de tres vacantes. La entrevista y la aceptación generan dos avisos para el aspirante. |
| 8 | Vuelve al aspirante. Abre una notificación desde la campana. Luego postula a la convocatoria remota de análisis multi-ómico y retírala desde **Mis postulaciones**. | El aviso abre la solicitud correcta. El retiro queda en **Finalizadas / Historial**, con su motivo. Inicio y TanoBot dejan de recomendarla y el catálogo muestra **Retirada**. |
| 9 | Con el administrador, abre **Ver reportes** y **Abrir comprobaciones → Ejecutar comprobaciones**. | Los conteos y motivos reflejan los pasos anteriores. Los casos aislados de prueba no agregan cuentas al panel. |
| 10 | Recarga la página y vuelve a entrar con el administrador inicial. | Las cuentas creadas, proyectos publicados, CV, solicitudes y avisos desaparecen. Se restablece el catálogo demo. |

Un investigador también puede usar **Crear cuenta** en la pantalla de acceso. El registro solicita laboratorio de adscripción y permite indicar cargo. En **Mis convocatorias** puede publicar, y desde el detalle de su propia convocatoria puede editar. Los campos de equipo, colaboración u horario pendientes se muestran como **No informado** cuando corresponda.

## Ejecutar las pruebas automáticas

1. En la carpeta extraída abre **tests/tests.html**.
2. La página comprueba las reglas del modelo al abrir. Pulsa **Ejecutar todas las pruebas** y deja la pestaña en primer plano.
3. Espera el mensaje **Finalizado**. Despliega cualquier grupo para revisar cada resultado. La ejecución usa documentos de prueba aislados y vuelve a cargar la página de prueba para comprobar el reinicio.
4. Para auditar una demostración que ya tiene datos, usa el panel **Comprobaciones internas** de su administrador. Esa vista combina 11 comprobaciones sobre la sesión abierta con los 24 casos de reglas aislados.

**Verificación de esta entrega.** En Chromium pasaron 24 casos de reglas y 15 recorridos de interfaz en cada ancho de 1440, 1024, 768 y 390 px. En total se obtuvieron **84 de 84 comprobaciones correctas**. La verificación visual se hizo en una vista previa estática privada. El navegador administrado bloqueó la apertura directa de direcciones `file://`, por lo que ese modo quedó revisado en el código y en las rutas del paquete. Los navegadores de otros fabricantes y los lectores de pantalla no formaron parte de la ejecución.

## Documentos

- [ALGORITMO.md](ALGORITMO.md) explica los pesos, los datos pendientes y los tres ejemplos reproducibles.
- [CAMBIOS_IMPLEMENTADOS.md](CAMBIOS_IMPLEMENTADOS.md) relaciona los 103 identificadores aprobados con archivos y pruebas.
- [TECNOLOGIAS.md](TECNOLOGIAS.md) recoge el inventario del HTML original, la arquitectura y la distribución de archivos.

