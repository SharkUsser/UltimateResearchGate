"use strict";
(() => {
  const U=IG.ui,{h,ic,btn,link,head,facts,box,empty}=U,s=U.s;
  const tips={Enviada:"El laboratorio puede iniciar la revisión de tu solicitud.","En revisión":"El equipo está revisando la información recibida.",Entrevista:"Revisa la campana y coordina los detalles con el laboratorio.",Aceptada:"Se ha asignado una vacante. El proceso de selección ha finalizado.",Rechazada:"La evaluación concluyó. Puedes explorar otras convocatorias.",Retirada:"El retiro quedó registrado y esta convocatoria ya no se recomendará."};
  function appCard(a){
    const u=U.user(),review=u.role==="Investigador",active=IG.active(a),snap=a.snapshot,c=a.candidate,focus=U.r.expanded?.includes(a.id);
    const actions=[];
    if(active && review){
      const next=IG.applications.next[a.status];
      actions.push(btn(({"En revisión":"Iniciar revisión",Entrevista:"Pasar a entrevista",Aceptada:"Aceptar postulación"})[next],"review",{cl:"button primary",attr:{"data-id":a.id,"data-state":next}}));
      actions.push(btn("Rechazar","review",{attr:{"data-id":a.id,"data-state":"Rechazada"}}));
    }else if(active && u.role==="Aspirante")actions.push(btn("Retirar postulación","withdraw",{attr:{"data-id":a.id}}));
    const cv=a.cv?btn("Descargar "+a.cv.name+" · "+U.size(a.cv.size),"download-cv",{cl:"text-btn break",icon:"download",attr:{"data-id":a.id}}):'<span class="muted small">Sin CV adjunto en el envío.</span>';
    return `<details class="application" data-app="${h(a.id)}" ${focus?"open":""}><summary><div class="break"><strong>${h(review?c.name:snap.title)}</strong><small>${h(review?snap.title:snap.labName)} · ${h(IG.formatDate(a.at))}</small></div>${U.state(a.status)}${ic("chev","chev")}</summary>
      <div class="app-body stack"><h3>Datos del envío</h3>${facts([["Proyecto",snap.title],["Modalidad",snap.mode],["Dedicación",IG.catalog.hoursLabel(snap)],["Horario al postular",snap.schedule],["Presencial",snap.mode==="Remota"?"No aplica":IG.catalog.daysLabel(snap.onsite)],["Virtual",snap.mode==="Presencial"?"No aplica":IG.catalog.daysLabel(snap.virtual)],["Afinidad al postular",U.fitLabel(a.fit)+" · cobertura "+a.fit.coverage+" %"]])}
      ${review?`<div class="divider"></div><h3>Perfil recibido</h3>${facts([["Aspirante",c.name],["Correo",c.email],["Carrera y ciclo",[c.career,c.cycle].filter(Boolean).join(" · ")],["País de procedencia",c.country],["Presentación",c.bio],["Intereses",c.interests.join(", ")],["Competencias declaradas",c.skills.join(", ")],["Disponibilidad",[c.hours?c.hours+" h/semana":"",...c.days].filter(Boolean).join(" · ")]])}`:""}
      <div>${cv}</div><div class="divider"></div><h3>Cronología</h3><ol class="timeline">${a.history.map(e=>`<li><span class="node done">${ic("check")}</span><div><b>${h(e.status)}</b><small>${h(IG.formatDate(e.at,true))} · ${h(e.actorName)} · ${h(e.role)}</small>${e.reason?`<small>Motivo: ${h(e.reason)}</small>`:""}</div></li>`).join("")}</ol>
      ${U.notice(tips[a.status])}<div class="actions">${actions.join("")}${link("Ver convocatoria","project",{id:a.projectId,end:"arrow"})}</div></div></details>`;
  }
  function appsPage(){
    const u=U.user(),all=IG.applications.visible(s),active=all.filter(IG.active),final=all.filter(a=>!IG.active(a));
    const selected=U.r.tab||"active",items=selected==="active"?active:final,limit=U.r.limit||10;
    const many=items.slice(0,limit);
    return `<div class="stack">${U.r.fromDetail?U.back():""}${U.pageTitle(u.role==="Aspirante"?"Mis postulaciones":"Solicitudes del laboratorio","Abre una solicitud para ver su cronología y los datos registrados al postular.")}${U.tabs([["active","Activas ("+active.length+")"],["final","Finalizadas / Historial ("+final.length+")"]],selected)}
      ${many.length?`<div class="stack tight">${many.map(appCard).join("")}</div>`:empty("file",selected==="active"?"Sin postulaciones activas":"Sin postulaciones finalizadas",u.role==="Aspirante"?"Aquí podrás consultar las solicitudes que registres durante esta sesión.":"Aquí aparecerán las solicitudes de las convocatorias de tu laboratorio.",u.role==="Aspirante"?link("Explorar oportunidades","catalog",{end:"arrow"}):"")}
      ${items.length>limit?btn("Ver más solicitudes","more"):""}</div>`;
  }
  function notifications(){
    const filter=U.r.tab||"Todas",items=IG.notifications.list(s,filter),unread=IG.notifications.list(s,"No leídas").length;
    return `<div class="stack">${U.pageTitle("Notificaciones","Entrevistas, decisiones de admisión y avisos importantes de esta sesión.")}
      <div class="spread mobile-wrap">${U.tabs(["Todas","No leídas","Importantes"].map(x=>[x,x]),filter)}${btn("Marcar todas como leídas","read-all",{cl:"text-btn",icon:"check",attr:{disabled:!unread}})}</div>
      ${items.length?`<div class="stack tight">${items.map(n=>{const a=s.apps.find(a=>a.id===n.appId);return `<article class="panel stack tight"><div class="spread">${box("bell")}<div class="chips">${n.read?U.tag("Leída"):U.badge("No leída")}${U.tag("Importante")}</div></div><h3>${h(n.title)}</h3><p>${h(n.text)}</p><span class="small muted">${h(IG.formatDate(n.at,true))} · Estado actual: ${h(a?.status||"No informado")}</span><div>${btn("Ver postulación","open-note",{cl:"text-btn",end:"arrow",attr:{"data-id":n.id}})}</div></article>`;}).join("")}</div>`:empty("bell","Sin avisos en esta vista","Los cambios importantes aparecerán aquí cuando se produzcan.")}</div>`;
  }
  function modalContent(kind,id,target){
    const p=kind==="apply"?IG.project(s,id):null,a=kind!=="apply"?IG.applications.getVisible(s,id):null;
    if(p){const block=IG.applications.eligibility(s,U.user(),p);IG.demand(!block,block);}
    const source=p||a.snapshot;
    const titles={apply:"Confirmar postulación",withdraw:"Retirar postulación",review:target==="Rechazada"?"Rechazar postulación":target==="Aceptada"?"Aceptar postulación":"Actualizar postulación"};
    const ok=kind==="apply"?"Confirmar postulación":kind==="withdraw"?"Confirmar retiro":"Confirmar cambio";
    const message=kind==="apply"?"Revisa los datos antes de enviar tu solicitud.":kind==="withdraw"?"El retiro será definitivo para esta convocatoria.":"La cronología registrará esta decisión con tu nombre.";
    return `<form class="dialog-form" data-form="modal" data-kind="${h(kind)}" data-id="${h(id)}" data-state="${h(target||"")}" novalidate><div class="spread"><h2 id="modal-title">${h(titles[kind])}</h2>${btn("","cancel-modal",{cl:"icon-btn",icon:"cross",attr:{"aria-label":"Cerrar confirmación"}})}</div><p>${h(message)}</p><h3>${h(source.title)}</h3>
      ${kind==="apply"?facts([["Modalidad",source.mode],["Dedicación",IG.catalog.hoursLabel(source)],["Presencial",source.mode==="Remota"?"No aplica":IG.catalog.daysLabel(source.onsite)],["Virtual",source.mode==="Presencial"?"No aplica":IG.catalog.daysLabel(source.virtual)],["Horario exigido",source.schedule],["CV de la sesión",U.user().cv?.name||"Sin adjunto"]]):""}
      ${kind==="withdraw"?U.select("Motivo de retiro (opcional)","reason",U.options(IG.data.reasons,"Prefiero no indicar")):""}
      ${kind==="review"?facts([["Aspirante",a.candidate.name],["Estado actual",a.status],["Nuevo estado",target]]):""}
      ${U.errorBox}<div class="actions">${btn("Cancelar","cancel-modal")}<button type="submit" class="button ${kind==="withdraw"||target==="Rechazada"?"danger":"primary"}">${h(ok)}</button></div></form>`;
  }
  U.pages.apps=appsPage;U.pages.notifications=notifications;Object.assign(U,{appCard,modalContent});
})();
