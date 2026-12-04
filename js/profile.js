"use strict";
(() => {
  const {demand,valid:v}=IG;
  function save(s,input){
    const u=IG.current(s);demand(u,"Inicia sesión para editar tu perfil.");
    const name=v.clean(input.name),email=v.email(input.email);demand(name,"Escribe tu nombre completo.");v.uniqueEmail(s,email,u.id);
    if(u.role==="Administrador")demand(email===u.email,"El correo del administrador de demostración está predefinido.");
    const change={name,email};
    if(u.role==="Aspirante")Object.assign(change,{country:v.clean(input.country),career:v.clean(input.career),cycle:v.cycle(input.cycle),bio:v.clean(input.bio)});
    if(u.role==="Investigador")change.position=v.clean(input.position);
    Object.assign(u,change);
  }
  function setSelection(s,group,item,on){
    const u=IG.requireRole(s,"Aspirante");
    const options=group==="interests"?IG.data.interestGroups:group==="skills"?IG.data.skillGroups:null;
    demand(options && Object.values(options).flat().includes(item),"La opción no existe en el catálogo.");
    const selected=new Set(u[group]);if(on)selected.add(item);else selected.delete(item);
    u[group]=[...selected];
    if(group==="interests" && !selected.has(u.primary))u.primary=u.interests[0]||"";
  }
  function primary(s,value){const u=IG.requireRole(s,"Aspirante");v.member(value,u.interests,"Elige uno de tus intereses.");u.primary=value;}
  function hours(s,value){const u=IG.requireRole(s,"Aspirante");v.member(value,["",...Object.keys(IG.data.ranges)],"Selecciona un rango semanal válido.");u.hours=value;}
  function day(s,value){const u=IG.requireRole(s,"Aspirante");v.member(value,IG.data.days,"Día desconocido.");u.days=IG.data.days.filter(d=>d===value?!u.days.includes(d):u.days.includes(d));}
  function setCV(s,file){const u=IG.requireRole(s,"Aspirante");u.cv=file===null?null:v.cv(file);}
  function completion(u){
    const fields=[["Nombre",u.name],["Correo",u.email],["Carrera",u.career],["Ciclo",u.cycle],["País",u.country],["Presentación",u.bio],["Intereses",u.interests?.length],["Competencias",u.skills?.length],["Rango semanal",u.hours],["Días",u.days?.length],["CV",u.cv]];
    return {percent:Math.round(100*fields.filter(([,v])=>v).length/fields.length),missing:fields.filter(([,v])=>!v).map(([k])=>k)};
  }
  function route(s,u){
    const apps=IG.byUser(s,u.id),n=apps.filter(IG.active).length;
    return [["Crear cuenta",true,"Cuenta de aspirante creada."],["Completar perfil",!!(u.career && u.cycle && u.country && u.bio),"Carrera, ciclo, país y presentación."],["Registrar intereses, competencias y CV",!!(u.interests.length && u.skills.length && u.cv),"Datos para conocer tu perfil."],["Consultar oportunidades",u.visited,"Explorar el catálogo o una ficha."],["Postular",apps.length>0,apps.length?`${n} activas · ${apps.length-n} finalizadas.`:"Confirmar al menos una solicitud."],["Dar seguimiento",u.tracked && !!apps.length,"Abrir la cronología de una solicitud."]];
  }
  IG.profile={save,setSelection,primary,hours,day,setCV,completion,route};
})();
