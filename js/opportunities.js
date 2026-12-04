"use strict";
(() => {
  const {demand,valid:v}=IG;
  function filter(s,{q="",area="",line="",labId=""}={}){
    const text=IG.norm(q);
    return s.projects.filter(p=>(!area || p.area===area) && (!line || p.line===line) && (!labId || p.labId===labId) &&
      (!text || IG.norm([p.title,p.description,p.area,p.line,IG.lab(p.labId)?.name,...p.tags,...p.skills].join(" ")).includes(text)));
  }
  function save(s,input,id=null){
    const u=IG.requireRole(s,"Investigador"),prev=id?IG.project(s,id):null;
    if(id)IG.ownLab(s,prev);
    const clean=v.clean, title=clean(input.title), objective=clean(input.objective),description=clean(input.description),line=clean(input.line);
    demand(title && objective && description && line,"Completa título, línea, objetivo y descripción.");
    const mode=v.member(input.mode,IG.data.modes,"Selecciona una modalidad válida.");
    const area=v.member(input.area,IG.data.areas,"Selecciona un área válida.");
    const numeric=(x)=>clean(x)===""?null:Number(x),minHours=numeric(input.minHours),maxHours=numeric(input.maxHours);
    demand((minHours===null || (Number.isFinite(minHours) && minHours>0 && minHours<=168)) && (maxHours===null || (Number.isFinite(maxHours) && minHours!==null && maxHours>=minHours && maxHours<=168)),"Revisa el rango de horas (mínimo positivo y máximo entre el mínimo y 168).");
    const seats=Number(input.seats);demand(Number.isInteger(seats) && seats>0,"Las vacantes deben ser un número entero mayor que cero.");
    demand(!prev || seats>=IG.accepted(s,prev),"Las vacantes no pueden ser menores que las plazas ya asignadas.");
    demand(v.isoDate(input.opens) && v.isoDate(input.closes) && input.opens<=input.closes,"Revisa las fechas de apertura y cierre.");
    const unique=(items,allowed)=>[...new Set(items||[])].map(x=>v.member(x,allowed,"Una selección no pertenece al catálogo."));
    const onsite=mode==="Remota"?[]:unique(input.onsite,IG.data.days),virtual=mode==="Presencial"?[]:unique(input.virtual,IG.data.days);
    const skills=unique(input.skills,Object.values(IG.data.skillGroups).flat()),tags=unique(input.tags,Object.values(IG.data.interestGroups).flat());
    const fields={title,objective,description,area,line,mode,minHours,maxHours,seats,skills,tags,onsite,virtual,cvRequired:input.cvRequired===true,opens:input.opens,closes:input.closes};
    for(const key of ["tasks","requirements","duration","schedule","location","pi","team","collaboration"])fields[key]=clean(input[key]);
    if(prev){Object.assign(prev,fields);return prev;}
    const p={...fields,id:IG.id(s,"p"),callId:IG.id(s,"conv"),labId:u.labId,demo:true};
    s.projects.push(p);return p;
  }
  function hoursLabel(p){return p.minHours ? (p.maxHours && p.maxHours!==p.minHours ? p.minHours+"–"+p.maxHours : p.minHours+" mín.")+" h/semana" : "Horas no informadas";}
  function daysLabel(days){return days?.length?days.join(", "):"No informado";}
  IG.catalog={filter,save,hoursLabel,daysLabel};
})();
