"use strict";
(() => {
  const {demand}=IG;
  const next={Enviada:"En revisión","En revisión":"Entrevista",Entrevista:"Aceptada"};
  function allowed(from,to){return IG.data.active.includes(from) && (to===next[from] || to==="Retirada" || to==="Rechazada");}
  function eligibility(s,u,p){
    if(IG.myApp(s,u.id,p))return "Ya registraste una postulación para esta convocatoria.";
    if(!IG.open(s,p))return IG.free(s,p)===0?"Las vacantes están cubiertas.":"La convocatoria está fuera de su periodo de recepción.";
    if(p.cvRequired && !u.cv)return "Esta convocatoria requiere un CV de prueba. Selecciónalo en Mi perfil.";
    return "";
  }
  function event(status,u,reason=""){return {status,actorId:u.id,actorName:u.name,role:u.role,at:Date.now(),reason};}
  function apply(s,id){
    const u=IG.requireRole(s,"Aspirante"),p=IG.project(s,id);demand(p,"No se encontró la convocatoria.");
    const block=eligibility(s,u,p);demand(!block,block);
    if(u.cv)IG.valid.cv(u.cv);
    const first=event("Enviada",u);
    const a={id:IG.id(s,"a"),userId:u.id,projectId:p.id,callId:p.callId,labId:p.labId,status:first.status,at:first.at,history:[first],
      snapshot:{...p,skills:[...p.skills],tags:[...p.tags],onsite:[...p.onsite],virtual:[...p.virtual],labName:IG.lab(p.labId).name},
      candidate:{name:u.name,email:u.email,career:u.career,cycle:u.cycle,country:u.country,bio:u.bio,interests:[...u.interests],skills:[...u.skills],hours:u.hours,days:[...u.days]},
      fit:IG.compatibility(p,u,s.apps),cv:u.cv};
    s.apps.push(a);return a;
  }
  function transition(s,appId,status,reason=""){
    const a=s.apps.find(x=>x.id===appId);demand(a,"No se encontró la solicitud.");
    const p=IG.project(s,a.projectId),u=IG.current(s);demand(u && p,"No hay sesión o proyecto asociado.");
    if(status==="Retirada"){
      IG.requireRole(s,"Aspirante");demand(a.userId===u.id,"Solo puedes retirar tus propias postulaciones.");
      IG.valid.member(reason||"Prefiero no indicar",IG.data.reasons,"Selecciona un motivo del listado.");
    }else IG.ownLab(s,p);
    demand(allowed(a.status,status),"Esta transición no está permitida desde el estado actual.");
    if(status==="Aceptada")demand(IG.free(s,p)>0,"No quedan vacantes para aceptar otra solicitud.");
    const e=event(status,u,status==="Retirada" && reason!=="Prefiero no indicar"?reason:"");
    a.history.push(e);a.status=status;
    if(["Entrevista","Aceptada","Rechazada"].includes(status))IG.notifications.add(s,a.userId,a,status);
    if(status==="Aceptada" && !IG.free(s,p)){
      for(const reviewer of s.users.filter(x=>x.role==="Investigador" && x.labId===p.labId))IG.notifications.add(s,reviewer.id,a,"Cupo completo");
    }
    return a;
  }
  function visible(s){
    const u=IG.current(s);if(!u)return [];
    return s.apps.filter(a=>u.role==="Administrador" || (u.role==="Aspirante"?a.userId===u.id:a.labId===u.labId)).slice().reverse();
  }
  function getVisible(s,id){const a=visible(s).find(x=>x.id===id);demand(a,"Esta postulación no está disponible para tu cuenta.");return a;}
  IG.applications={next,allowed,eligibility,apply,transition,visible,getVisible};
})();
