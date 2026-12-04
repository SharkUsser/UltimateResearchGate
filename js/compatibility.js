"use strict";
(() => {
  const weights={I:35,C:20,H:20,D:15,T:10};
  const labels={I:"Intereses",C:"Competencias",H:"Horas semanales",D:"Días presenciales",T:"Historial de preferencias"};
  function compatibility(p,u,history=[]) {
    const factors=[];
    const add=(key,value,detail)=>factors.push({key,label:labels[key],weight:weights[key],value,detail});
    const interests=new Set((u.interests||[]).map(IG.norm)), primary=IG.norm(u.primary||u.interests?.[0]);
    const main=[p.area,p.line].filter(Boolean).map(IG.norm);
    const tags=(p.tags||[]).map(IG.norm);
    if(!primary || (!main.length && !tags.length)) add("I",null,primary?"El proyecto no informa su área o línea.":"Selecciona tu interés principal.");
    else if(main.includes(primary)) add("I",1,"Tu interés principal coincide con el área o la línea principal.");
    else if(tags.some(t=>interests.has(t))) add("I",.6,"Un interés seleccionado coincide con una etiqueta secundaria.");
    else add("I",0,"Tus intereses declarados no coinciden con el área principal ni con las etiquetas secundarias.");
    const required=[...new Map((p.skills||[]).map(s=>[IG.norm(s),s])).values()];
    const declared=new Set((u.skills||[]).map(IG.norm));
    const matched=required.filter(s=>declared.has(IG.norm(s))),missing=required.filter(s=>!declared.has(IG.norm(s)));
    if(!required.length || !declared.size) add("C",null,required.length?"Falta declarar competencias.":"El proyecto no solicita competencias.");
    else add("C",matched.length/required.length,`${matched.length} de ${required.length} competencias autodeclaradas coinciden.`);
    const midpoint=IG.data.ranges[u.hours];
    if(!(p.minHours>0) || !midpoint) add("H",null,p.minHours>0?"Tu disponibilidad semanal está sin definir.":"El proyecto no informa horas mínimas.");
    else add("H",Math.min(1,midpoint/p.minHours),`${String(midpoint).replace(".",",")} h estimadas de tu rango para un mínimo de ${p.minHours} h.`);
    const days=[...new Set(p.onsite||[])],available=new Set(u.days||[]),sameDays=days.filter(d=>available.has(d));
    if(p.mode==="Remota") add("D",1,"La convocatoria es remota y no exige asistencia presencial.");
    else if(!days.length || !available.size) add("D",null,days.length?"Falta indicar tus días disponibles.":"Sin horario presencial informado.");
    else add("D",sameDays.length/days.length,`${sameDays.length} de ${days.length} días presenciales coinciden${sameDays.length ? " ("+sameDays.join(", ")+")" : ""}.`);
    const own=history.filter(a=>a.userId===u.id);
    if(!own.length) add("T",null,"Todavía no hay postulaciones en esta sesión.");
    else if(!main.length) add("T",null,"El proyecto no informa un área o una línea para comparar el historial.");
    else {
      const related=own.filter(a=>(p.area && IG.norm(a.snapshot?.area)===IG.norm(p.area)) || (p.line && IG.norm(a.snapshot?.line)===IG.norm(p.line))).length;
      add("T",related/own.length,`${related} de ${own.length} postulaciones corresponden a esta área o línea.`);
    }
    const items=factors.filter(f=>f.value!==null),coverage=items.reduce((n,f)=>n+f.weight,0);
    const weighted=items.reduce((n,f)=>n+f.weight*f.value,0);
    for(const f of factors)f.contribution=f.value===null?null:(100*f.weight*f.value)/coverage;
    return {score:coverage?Math.round(100*weighted/coverage):null,coverage,provisional:coverage>0 && coverage<60,factors,matched,missing};
  }
  function recommendations(s,u){
    return s.projects.filter(p=>IG.open(s,p) && !IG.myApp(s,u.id,p))
      .map(p=>({project:p,fit:compatibility(p,u,s.apps)}))
      .filter(row=>row.fit.score!==null)
      .sort((a,b)=>b.fit.score-a.fit.score || b.fit.coverage-a.fit.coverage || a.project.closes.localeCompare(b.project.closes));
  }
  Object.assign(IG,{compatibility,recommendations,weights});
})();
