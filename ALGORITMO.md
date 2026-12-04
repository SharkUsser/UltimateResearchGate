# Afinidad entre perfil y convocatoria

La afinidad responde a una pregunta concreta. Con los datos declarados en esta sesión, ¿cuánto coincide el perfil con lo que el proyecto describe? El porcentaje orienta la exploración. El investigador toma la decisión de admisión y el laboratorio comprueba sus vacantes.

## Fórmula

La función pura `IG.compatibility(proyecto, aspirante, historial)` vive en [compatibility.js](js/compatibility.js). Devuelve porcentaje, cobertura, factores, contribuciones y competencias coincidentes o pendientes. Ante las mismas entradas, Inicio, Oportunidades, el detalle y TanoBot obtienen el mismo resultado.

Sea E el conjunto de factores evaluables, w su peso en puntos y s su valor entre 0 y 1. El cálculo es

```text
cobertura = suma de los pesos de E
aporte de cada factor = 100 × peso × valor / cobertura
afinidad = redondear(100 × suma(peso × valor) / cobertura)
```

| Factor | Peso | Cómo se obtiene el valor |
| --- | ---: | --- |
| I · Intereses | 35 | El interés principal coincidente con área o línea principal vale 1. Una coincidencia de los intereses seleccionados con etiquetas secundarias vale 0,6. Se toma la coincidencia más alta. Si se declararon intereses y ninguno coincide, vale 0. |
| C · Competencias | 20 | Se divide el número de competencias requeridas que el aspirante declara entre el total de competencias requeridas distintas. Si el proyecto no pide competencias o el aspirante todavía no ha declarado ninguna, el factor queda pendiente. |
| H · Horas | 20 | Se calcula el menor valor entre 1 y el cociente de las horas representativas del rango sobre el mínimo requerido. Falta el factor cuando alguno de los dos datos está sin definir. |
| D · Días | 15 | Una convocatoria totalmente remota vale 1. En modalidad híbrida o presencial se divide el número de días obligatorios coincidentes entre el total de días presenciales requeridos. Deben conocerse los días de ambas partes. |
| T · Historial | 10 | Se dividen las postulaciones previas del aspirante en la misma área o línea entre todas sus postulaciones de esta sesión. Cada envío cuenta una vez, independientemente de su estado. Se usa el área o línea conservada al enviar. Sin historial, se retira temporalmente este peso. |

El primer interés seleccionado pasa a ser principal hasta que el usuario lo cambie. Si se retira ese interés se usa el siguiente disponible. El cotejo normaliza mayúsculas, espacios exteriores y tildes. Las coincidencias parciales de palabras solo se utilizan en el buscador, que cumple otra función.

| Rango semanal | Horas representativas para H |
| --- | ---: |
| 1–5 | 3 |
| 6–11 | 8,5 |
| 12–16 | 14 |
| 17+ | 17 por convención |

La pantalla distingue el rango declarado de la estimación usada. El máximo semanal informado por la convocatoria sirve de contexto. El cálculo usa el mínimo solicitado. Los horarios virtuales se presentan en la ficha y en la confirmación.

## Datos insuficientes y casos extremos

Con cobertura cero, la interfaz devuelve **Perfil insuficiente**. Con cobertura mayor que cero e inferior al 60 %, muestra **Provisional**. El 60 % es un umbral de presentación elegido para el prototipo. La cobertura cuantifica el peso evaluado, sin pretender medir confianza estadística.

Por ejemplo, una persona que aún no completó su perfil puede ver 100 % provisional y 15 % de cobertura para una convocatoria completamente remota. En ese caso solo se evaluó D. Un proyecto híbrido sin días informados deja D pendiente. Si el aspirante sí declaró días y ninguno coincide con los exigidos, D vale 0.

## Tres casos que se pueden repetir

Los tres casos usan **Modelos de IA aplicados a imágenes clínicas anonimizadas**. El proyecto pide Python, Machine Learning y Estadística, un mínimo de 8 h y asistencia los martes y jueves. El aspirante declara Inteligencia Artificial como interés principal y dos competencias, Python y Estadística. En los dos primeros casos dispone de 6–11 h y puede asistir el martes.

| Caso | I | C | H | D | T | Suma ponderada | Cobertura | Afinidad |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sin postulaciones previas · T06 | 1 | 2/3 | 1 | 1/2 | Pendiente | 75,8333 | 90 % | **84 %** |
| Una relacionada de dos anteriores · T07 | 1 | 2/3 | 1 | 1/2 | 1/2 | 80,8333 | 100 % | **81 %** |
| Sin historial, rango ni días · T08 | 1 | 2/3 | Pendiente | Pendiente | Pendiente | 48,3333 | 55 % | **88 % provisional** |

En el primer caso, el cálculo es `redondear(100 × (35 + 20 × 2/3 + 20 + 15 × 1/2) / 90) = 84`. En el segundo entran 5 puntos de historial y el denominador pasa a 100. En el tercero solo se conocen I y C. El 88 % resume menos información que el 84 % del primer caso.

Los casos **T06, T07 y T08** están en [tests.js](tests/tests.js). Abre `tests/tests.html` y despliega **Reglas y casos de borde**. También puedes repetir el primer caso con el paso 4 de la guía de ejecución.

## Recomendaciones y acceso a postular

`IG.recommendations` considera convocatorias abiertas, con vacantes y sin envíos previos del aspirante para la misma convocatoria. Ordena por afinidad, luego por cobertura y por fecha de cierre. Los casos de perfil insuficiente se conservan en el catálogo general. La interfaz presenta hasta tres sugerencias en Inicio y cinco en TanoBot.

La elegibilidad se comprueba de nuevo al confirmar. Un CV expresamente obligatorio, las fechas, las vacantes y un envío anterior son verificables en el prototipo. Las competencias autodeclaradas y una afinidad baja no bloquean la postulación. Después de un retiro se conserva la cronología y se excluye esa convocatoria de todas las recomendaciones de esa persona. Los motivos se agregan en los reportes con fines descriptivos.

Cada solicitud conserva la afinidad calculada **antes de incorporar ese envío al historial**, la ficha y el CV de ese momento. El detalle de la oportunidad muestra la afinidad actual, que puede cambiar con la actividad posterior. Las dos cifras están rotuladas de acuerdo con el momento al que corresponden.

