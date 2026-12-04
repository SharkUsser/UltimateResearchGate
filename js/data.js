"use strict";
window.IG = {};
(() => {
  const interestGroups = {
    "Ciencias biomédicas": ["Inmunología","Genómica","Microbiología","Enfermedades infecciosas","Biomedicina","Salud pública"],
    "Tecnología y analítica": ["Inteligencia Artificial","Bioinformática","Ciencia de Datos","Machine Learning","Ingeniería Biomédica","Imagen médica","Biología de sistemas","Señales fisiológicas","Diversidad genómica"],
    "Ambiente y biodiversidad": ["Ecología","Biodiversidad","Cambio climático","Calidad del aire","Tratamiento de aguas"],
    "Ciencias aplicadas": ["Biotecnología","Química","Electroquímica","Nanotecnología","Paleobotánica"]
  };
  const skillGroups = {
    "IA y ciencia de datos": ["Machine Learning","Estadística","Análisis de datos","Visualización de datos"],
    "Programación": ["Python","R","SQL","JavaScript","Programación"],
    "Bioinformática": ["Bioinformática","Anotación de datos"],
    "Biomedicina y laboratorio": ["PCR","Microscopía","Cultivo celular","Electrónica"],
    "Investigación científica": ["Redacción científica","Inglés científico","Trabajo en equipo","Búsqueda bibliográfica"]
  };
  const labs = [
    ["ia","Inteligencia Artificial","Inteligencia Artificial","Modelos computacionales y evaluación de imágenes para investigación en salud.","layers"],
    ["compbio","Biología Computacional y Ciencia de Datos","Bioinformática","Integración de información biológica y visualización de datos abiertos.","network"],
    ["ibme","Ingeniería Biomédica","Ingeniería Biomédica","Instrumentación y procesamiento de señales para proyectos formativos.","pulse"],
    ["genomica","Genómica Microbiana","Genómica","Lectura e interpretación de colecciones de datos genómicos de ejemplo.","dna"],
    ["micro-mol","Microbiología Molecular","Biomedicina","Lectura de literatura científica y organización de registros de microscopía.","scope"],
    ["inmuno","Inmunología","Inmunología","Revisión de evidencia sobre respuestas inmunitarias en salud pública.","book"],
    ["bacterio","Bacteriología y Biotecnología","Biotecnología","Documentación científica y análisis descriptivo de colecciones biológicas.","flask"],
    ["malaria","Malaria, Parásitos y Vectores","Biomedicina","Cartografía de indicadores agregados y comunicación de resultados.","map"]
  ].map(([id,name,area,description,icon])=>({id,name:"Laboratorio de "+name,area,description,icon}));
  const samples = [
    {id:"p1",labId:"ia",title:"Modelos de IA aplicados a imágenes clínicas anonimizadas",area:"Inteligencia Artificial",line:"Imagen médica",tags:["Ciencia de Datos","Machine Learning"],skills:["Python","Machine Learning","Estadística"],mode:"Híbrida",minHours:8,maxHours:12,onsite:["Martes","Jueves"],virtual:["Viernes"],schedule:"Martes y jueves de 15:00 a 17:00. Viernes de 10:00 a 12:00.",duration:"6 meses",location:"Aula de imagen · sede simulada",objective:"Comparar cómo distintos modelos clasifican un conjunto de imágenes de práctica.",description:"El equipo estudia cómo se interpretan los resultados de clasificación y qué errores se repiten en las imágenes de muestra.",tasks:"Organizar las imágenes de práctica. Comparar métricas de clasificación. Presentar resultados al equipo.",requirements:"Fundamentos de estadística y lectura de gráficos.",pi:"Elena Ríos (personaje demo)",team:"Equipo de imagen y dos tutores de práctica",collaboration:"Nacional · equipo docente de demostración",seats:3,cvRequired:true,offset:30},
    {id:"p2",labId:"compbio",title:"Análisis computacional multi-ómico en enfermedades raras",area:"Bioinformática",line:"Biología de sistemas",tags:["Genómica","Ciencia de Datos"],skills:["Python","R","Análisis de datos"],mode:"Remota",minHours:6,maxHours:10,onsite:[],virtual:["Miércoles"],schedule:"Miércoles de 16:00 a 17:00. Trabajo restante asincrónico.",duration:"4 meses",location:"Reuniones virtuales",objective:"Describir relaciones entre variables de un conjunto de datos de práctica.",description:"Una colección de tablas de ejemplo permite ensayar métodos de integración y comunicar hallazgos de forma reproducible.",tasks:"Revisar tablas. Preparar visualizaciones. Documentar las decisiones de análisis.",requirements:"Lectura de tablas y familiaridad con R o Python.",pi:"Mateo Soto (personaje demo)",team:"Grupo de análisis de datos",collaboration:"",seats:2,cvRequired:false,offset:18},
    {id:"p3",labId:"ibme",title:"Procesamiento de señales e instrumentación biomédica wearable",area:"Ingeniería Biomédica",line:"Señales fisiológicas",tags:["Biomedicina","Ciencia de Datos"],skills:["Programación","Electrónica","Análisis de datos"],mode:"Presencial",minHours:10,maxHours:14,onsite:["Lunes","Viernes"],virtual:[],schedule:"Lunes y viernes de 09:00 a 14:00.",duration:"6 meses",location:"Sala de instrumentación · sede simulada",objective:"Evaluar la calidad de registros de movimiento capturados por sensores de práctica.",description:"El proyecto compara señales de un banco de pruebas y documenta los efectos del movimiento en la lectura de sensores.",tasks:"Comparar registros. Documentar observaciones. Comunicar resultados en un informe.",requirements:"Conocimientos iniciales de circuitos y programación.",pi:"",team:"",collaboration:"",seats:2,cvRequired:true,offset:45},
    {id:"p4",labId:"genomica",title:"Visualización de la diversidad genómica microbiana",area:"Genómica",line:"Diversidad genómica",tags:["Bioinformática","Biodiversidad"],skills:["Bioinformática","Python","R"],mode:"Híbrida",minHours:10,maxHours:12,onsite:[],virtual:["Jueves"],schedule:"Jueves de 14:00 a 15:00 en línea. Sesión presencial por definir.",duration:"6 meses",location:"Sala de análisis · sede simulada",objective:"Representar la diversidad de registros de una colección didáctica.",description:"El equipo organiza metadatos de ejemplo y diseña gráficos que faciliten la lectura de patrones en una colección.",tasks:"Revisar metadatos. Elaborar gráficos. Preparar una ficha de interpretación.",requirements:"Interés en genómica y visualización.",pi:"",team:"Equipo de visualización",collaboration:"",seats:3,cvRequired:false,offset:12}
  ];
  const days = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
  const ranges = {"1–5":3,"6–11":8.5,"12–16":14,"17+":17};
  const active = ["Enviada","En revisión","Entrevista"];
  const terminal = ["Aceptada","Rechazada","Retirada"];
  const reasons = ["No cuento con la disponibilidad","No cumplo una competencia requerida","El proyecto ya no coincide con mis intereses","No puedo asistir a los días presenciales","Prefiero no indicar"];
  IG.data = {interestGroups,skillGroups,labs,samples,days,ranges,active,terminal,reasons,
    areas:["Inteligencia Artificial","Bioinformática","Biomedicina","Biotecnología","Ciencia de Datos","Inmunología","Genómica","Ecología","Ingeniería Biomédica"],modes:["Remota","Híbrida","Presencial"]};
})();
