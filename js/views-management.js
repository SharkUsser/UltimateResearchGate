"use strict";
(() => {
  const U=IG.ui,{h,ic,btn,link,hero,metric,head,box,empty,field,select,opt,options,areaField}=U,s=U.s;
  function counts(items){return [...IG.data.active,...IG.data.terminal].map(k=>[k,items.filter(a=>a.status===k).length]);}
  function bars(rows,total){
    return `<div class="stack tight">${rows.map(([k,n])=>`<div class="factor"><div class="spread"><span>${h(k)}</span><b>${n}</b></div>${U.meter(total?100*n/total:0,true)}</div>`).join("")}</div>`;
  }
  function homeResearch(){
    const u=U.user(),projects=s.projects.filter(p=>p.labId===u.labId),apps=IG.applications.visible(s);
    return `<div class="stack">${hero("Investigador · Panel del laboratorio",IG.lab(u.labId).name,"Gestiona tus convocatorias y revisa las solicitudes recibidas.",link("Publicar convocatoria","editor",{cl:"button gold",icon:"plus"}))}
      <div class="grid-4">${metric("flask",projects.length,"Convocatorias del laboratorio")}${metric("file",apps.filter(IG.active).length,"Solicitudes activas")}${metric("users",apps.filter(a=>a.status==="Aceptada").length,"Admisiones")}${metric("layers",projects.reduce((n,p)=>n+IG.free(s,p),0),"Vacantes libres")}</div>
      <section class="panel stack">${head("Solicitudes recientes","Últimas solicitudes recibidas por tu laboratorio.",link("Ver solicitudes","apps",{end:"arrow"}))}
      ${apps.length?apps.slice(0,4).map(a=>`<div class="spread mobile-wrap"><div><b class="break">${h(a.candidate.name)}</b><p class="small">${h(a.snapshot.title)}</p></div>${link("Abrir "+a.status,"apps",{id:a.id,end:"arrow"})}</div>`).join(""):empty("file","Aún no hay solicitudes","Un aspirante puede postular a una convocatoria de este laboratorio desde esta misma pestaña.")}</section></div>`;
  }
  function homeAdmin(){
    const asp=s.users.filter(u=>u.role==="Aspirante").length,inv=s.users.filter(u=>u.role==="Investigador").length,active=s.apps.filter(IG.active).length;
    return `<div class="stack">${hero("Administración interna","Panel institucional","Consulta las cuentas y los movimientos registrados en esta sesión.",link("Crear cuenta","accounts",{tab:"create",cl:"button gold",icon:"plus"}))}
      <div class="grid-4">${metric("user",asp,"Aspirantes")}${metric("users",inv,"Investigadores")}${metric("flask",s.projects.length,"Oportunidades")}${metric("file",active,"Postulaciones activas")}</div>
      <div class="split"><section class="panel stack">${head("Postulaciones por estado",s.apps.length+" en total · "+(s.apps.length-active)+" finalizadas")}${bars(counts(s.apps),s.apps.length)}${link("Ver reportes","reports",{end:"arrow"})}</section>
      <aside class="panel stack">${box("shield",true)}${head("Comprobaciones internas")}<p>Verifica cuentas, estados, vacantes y cálculos de afinidad con los datos actuales de la pestaña.</p>${link("Abrir comprobaciones","checks",{cl:"button secondary",end:"arrow"})}</aside></div></div>`;
  }
  function accounts(){
    const tab=U.r.tab||"list";
    const cols=["Nombre","Correo","Rol","Laboratorio","Fecha de creación"];
    const rows=[...s.users].reverse().slice(0,U.r.limit||20);
    return `<div class="stack">${U.pageTitle("Administración de cuentas","Las cuentas creadas se pueden usar hasta que se recargue esta pestaña.")}${U.tabs([["list","Cuentas registradas ("+s.users.length+")"],["create","Crear cuenta"]],tab)}
      ${tab==="create"?`<section class="panel stack" style="max-width:680px">${head("Crear cuenta interna","Para un investigador, selecciona su laboratorio de adscripción.")}${U.accountForm(true)}</section>`:`<section class="panel stack">${head("Cuentas registradas")}<div class="table-wrap"><table><thead><tr>${cols.map(x=>`<th scope="col">${h(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(u=>`<tr>${[u.name,u.email,u.role,IG.lab(u.labId)?.name||"No aplica",IG.formatDate(u.created,true)].map((v,i)=>`<td data-label="${h(cols[i])}">${h(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${s.users.length>rows.length?btn("Ver más cuentas","more"):""}</section>`}</div>`;
  }
  function reports(){
    const withdrawals=s.apps.filter(a=>a.status==="Retirada");
    const reasons=IG.data.reasons.map(k=>[k,withdrawals.filter(a=>(a.history.at(-1).reason||"Prefiero no indicar")===k).length]);
    const areas=IG.data.areas.map(k=>[k,s.projects.filter(p=>p.area===k).length]).filter(x=>x[1]);
    return `<div class="stack">${U.back()}${U.pageTitle("Reportes de la sesión","Recuentos de convocatorias, resultados de selección y retiros.")}<div class="grid-2"><section class="panel stack">${head("Resultados de postulaciones",s.apps.length+" solicitudes registradas")}${bars(counts(s.apps),s.apps.length)}</section><section class="panel stack">${head("Motivos de retiro",withdrawals.length+" retiros registrados")}${bars(reasons,withdrawals.length)}</section><section class="panel stack">${head("Convocatorias por área")}${bars(areas,s.projects.length)}</section></div></div>`;
  }
  function projects(){
    const u=U.user(),items=s.projects.filter(p=>p.labId===u.labId);
    return `<div class="stack"><div class="spread mobile-wrap">${U.pageTitle("Mis convocatorias",IG.lab(u.labId).name)}${link("Publicar convocatoria","editor",{cl:"button primary",icon:"plus"})}</div>
      ${items.length?`<div class="grid-3">${items.map(p=>U.projectCard(p)).join("")}</div>`:empty("flask","Aún no hay convocatorias","Publica la primera oportunidad de tu laboratorio para recibir solicitudes.")}</div>`;
  }
  function multi(label,name,items,selected=[]){return `<details class="picker"><summary>${h(label)}${ic("chev")}</summary><div class="picker-body option-scroll">${items.map(v=>`<label class="choice"><input type="checkbox" name="${name}" value="${h(v)}" ${selected.includes(v)?"checked":""}>${h(v)}</label>`).join("")}</div></details>`;}
  function editor(){
    const u=U.user(),id=U.r.id,prev=id?IG.project(s,id):null;if(id)IG.ownLab(s,prev);
    const p=prev||{area:IG.lab(u.labId).area,opens:IG.dateKey(),closes:IG.offsetDate(new Date(),30),mode:"Híbrida",seats:1};
    return `<div class="stack">${U.back()}${U.pageTitle(id?"Editar convocatoria":"Publicar convocatoria",IG.lab(u.labId).name)}
      <form class="panel stack" data-form="project" data-id="${h(id||"")}" novalidate>
      ${head("Proyecto")}${field("Título del proyecto","title",p.title,"text",{required:true})}<div class="form-grid">${select("Área","area",options(IG.data.areas,p.area))}${field("Línea de investigación","line",p.line,"text",{required:true,list:"known-lines"})}<datalist id="known-lines">${options(Object.values(IG.data.interestGroups).flat(),"")}</datalist></div>
      ${areaField("Objetivo","objective",p.objective)}${areaField("Descripción detallada","description",p.description)}${areaField("Actividades principales","tasks",p.tasks)}${areaField("Requisitos y conocimientos","requirements",p.requirements)}
      <div class="form-grid">${multi("Competencias solicitadas","skills",Object.values(IG.data.skillGroups).flat(),p.skills)}${multi("Etiquetas secundarias","tags",Object.values(IG.data.interestGroups).flat(),p.tags)}</div>
      <label class="choice"><input type="checkbox" name="cvRequired" ${p.cvRequired?"checked":""}>Exigir CV de prueba para postular</label><div class="divider"></div>${head("Equipo y colaboración")}
      <div class="form-grid">${field("Investigador principal","pi",p.pi??u.name)}${field("Equipo","team",p.team)}${field("Colaboración nacional o internacional","collaboration",p.collaboration)}${field("Sede","location",p.location)}</div>
      <div class="divider"></div>${head("Horario y vacantes","Los campos de horario pendientes se mostrarán como no informados.")}<div class="form-grid">${select("Modalidad","mode",options(IG.data.modes,p.mode),{"data-change":"project-mode"})}${field("Duración","duration",p.duration,"text",{placeholder:"Ej. 4 meses"})}
      ${field("Horas mínimas por semana","minHours",p.minHours,"number",{min:0.5,max:168,step:"any"})}${field("Horas máximas por semana","maxHours",p.maxHours,"number",{min:0.5,max:168,step:"any"})}
      <div data-mode-part="onsite" ${p.mode==="Remota"?"hidden":""}>${multi("Días presenciales obligatorios","onsite",IG.data.days,p.onsite)}</div><div data-mode-part="virtual" ${p.mode==="Presencial"?"hidden":""}>${multi("Días virtuales","virtual",IG.data.days,p.virtual)}</div>${field("Horario de sesiones","schedule",p.schedule)}${field("Número de vacantes","seats",p.seats,"number",{min:1,required:true})}${field("Fecha de apertura","opens",p.opens,"date")}${field("Fecha de cierre","closes",p.closes,"date")}</div>
      ${U.errorBox}<div class="actions">${U.submit(id?"Guardar convocatoria":"Publicar convocatoria")}${U.btn("Cancelar","back")}</div></form></div>`;
  }
  function checks(){
    const results=U.checks?[...IG.tests.audit(s),...U.checks]:null;
    return `<div class="stack">${U.back()}${U.pageTitle("Comprobaciones internas","Las reglas se verifican sobre la sesión actual y los casos de prueba se ejecutan en estados aislados.")}
      <section class="panel stack"><div class="spread mobile-wrap">${head("Verificación del prototipo")}${btn("Ejecutar comprobaciones","run-tests",{cl:"button primary",icon:"shield"})}</div>
      ${results?`<div role="status">${U.badge(results.filter(x=>x.ok).length+" de "+results.length+" correctas")}</div><div>${results.map(r=>`<div class="check ${r.ok?"":"fail"}">${ic(r.ok?"check":"cross")}<div><b>${h(r.name)}</b><small>${h(r.detail)}</small></div></div>`).join("")}</div>`:empty("shield","Pendiente de ejecución","Ejecuta las comprobaciones para obtener los resultados de esta sesión.")}</section></div>`;
  }
  U.pages.home=()=>U.user().role==="Administrador"?homeAdmin():U.user().role==="Investigador"?homeResearch():U.homeStudent();
  Object.assign(U.pages,{accounts,reports,projects,editor,checks});
})();
