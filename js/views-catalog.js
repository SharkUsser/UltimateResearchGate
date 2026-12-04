"use strict";
(() => {
  const U=IG.ui,{h,ic,btn,link,box,badge,tag,head,empty,back,hero,metric,meter,facts}=U;
  const s=U.s;
  function fitLabel(f){return f.score===null?"Perfil insuficiente":f.score+" % de afinidad";}
  function fitMini(f){return `<span class="score-mini" data-score="${f.score??""}">${h(fitLabel(f))}<small>${f.provisional?"Provisional · ":""}Cobertura ${f.coverage} %</small></span>`;}
  function fitFull(f){
    return `<section class="panel stack"><div class="spread">${box("compass",true)}${U.badge("Orientativa")}</div>
      ${head("Afinidad con tu perfil")}<div>${fitMini(f)}</div>
      <p class="small">Cada barra representa los puntos que el factor aporta al total sobre 100. Los datos pendientes se excluyen del cálculo.</p>
      ${f.factors.map(k=>`<div class="factor"><div class="spread"><b>${h(k.label)} · ${k.weight} % base</b><span>${k.value===null?"Pendiente":k.contribution.toLocaleString("es-PE",{maximumFractionDigits:1})+" pts"}</span></div>${meter(k.contribution||0,k.key==="I")}<small>${h(k.detail)}</small></div>`).join("")}
      <div class="divider"></div>${facts([["Competencias coincidentes",f.matched.join(", ")||"Ninguna declarada en común"],["Por declarar o desarrollar",f.missing.join(", ")||"Ninguna pendiente"]])}
      <p class="small">Las competencias son autodeclaradas. La afinidad orienta la búsqueda y la decisión de admisión corresponde al laboratorio.</p>${link("Completar mi perfil","profile",{end:"arrow"})}
    </section>`;
  }
  function metadata(rows){return `<div class="metadata">${rows.map(([i,t])=>`<span>${ic(i)}${h(t)}</span>`).join("")}</div>`;}
  function calendarLabel(p){
    const d=IG.remaining(p);
    if(p.opens>IG.dateKey())return "Abre el "+IG.formatDate(p.opens);
    return d<0?"Convocatoria cerrada":d===0?"Cierra hoy":d===1?"Cierra mañana":"Cierra en "+d+" días";
  }
  function projectCard(p,fit=null){
    const u=U.user(),lab=IG.lab(p.labId),a=u.role==="Aspirante"?IG.myApp(s,u.id,p):null;
    const f=u.role==="Aspirante"?(fit||IG.compatibility(p,u,s.apps)):null;
    return `<article class="project-card" data-project-card="${h(p.id)}"><div class="card-band"></div><div class="card-content"><div class="spread">${box(lab.icon)}${badge("Demo")}</div>
      <div class="small muted">${h(lab.name)}</div><h3>${h(p.title)}</h3><div class="chips">${tag(p.area)}${tag(p.line)}</div>
      ${metadata([["pin",p.mode],["clock",IG.catalog.hoursLabel(p)],["cal",calendarLabel(p)]])}
      ${a?U.state(a.status):u.role==="Aspirante"?'<span class="small muted">Sin postulación</span>':""}</div>
      <div class="card-foot">${f?fitMini(f):`<span class="small muted">${IG.free(s,p)} vacantes libres</span>`}${link("Ver detalle","project",{id:p.id,end:"arrow"})}</div></article>`;
  }
  function homeStudent(){
    const u=U.user(),rec=IG.recommendations(s,u),apps=IG.byUser(s,u.id),profile=IG.profile.completion(u);
    const steps=IG.profile.route(s,u),done=steps.filter(x=>x[1]).length;
    return `<div class="stack">${hero("Ruta de investigación formativa","Hola, "+u.name.split(" ")[0]+".","Explora líneas de investigación y encuentra tu próxima oportunidad.",link("Explorar oportunidades","catalog",{cl:"button gold",end:"arrow"}))}
      <div class="grid-4">${metric("flask",s.projects.filter(p=>IG.open(s,p)).length,"Convocatorias abiertas")}${metric("file",apps.filter(IG.active).length,"Postulaciones activas")}${metric("compass",rec.filter(x=>x.fit.score>=70 && !x.fit.provisional).length,"Afinidades de 70 % o más","Con cobertura de al menos 60 %")}${metric("user",profile.percent+" %","Perfil completo")}</div>
      <section class="stack">${head("Recomendados para ti","Convocatorias abiertas según tus intereses, competencias y disponibilidad.")}<div data-recs="home">${rec.length?`<div class="grid-3">${rec.slice(0,3).map(({project,fit})=>projectCard(project,fit)).join("")}</div>`:empty("compass","Sin recomendaciones por ahora","Completa tu perfil o consulta el catálogo. Las convocatorias a las que ya postulaste aparecen en Mis postulaciones.",link("Mi perfil","profile"))}</div></section>
      <section class="panel stack">${head("Mi ruta","Tus primeros pasos en esta sesión.",badge(done+" de "+steps.length))}${meter(100*done/steps.length,true)}<ol class="route-list">${steps.map(([label,done,desc],i)=>`<li><span class="node ${done?"done":""}">${done?ic("check"):i+1}</span><div><b>${h(label)}</b><small>${done?"Completado":"Pendiente"} · ${h(desc)}</small></div></li>`).join("")}</ol></section></div>`;
  }
  function catalogRows(){
    const r=U.r,f=r.filters||(r.filters={}),items=IG.catalog.filter(s,f),limit=r.limit||9;
    return `<div class="stack"><p class="result-line" role="status">${items.length} ${items.length===1?"convocatoria":"convocatorias"}</p>${items.length?`<div class="grid-3">${items.slice(0,limit).map(p=>projectCard(p)).join("")}</div>`:empty("search","Sin coincidencias","Prueba otra búsqueda o limpia los filtros.",btn("Limpiar filtros","clear-filters"))}${items.length>limit?btn("Ver más convocatorias","more"):""}</div>`;
  }
  function catalogPage(){
    const r=U.r,f=r.filters||(r.filters={}),lines=[...new Set(s.projects.filter(p=>!f.area||p.area===f.area).map(p=>p.line))].sort();
    return `<div class="stack">${U.pageTitle("Oportunidades","Explora el catálogo de convocatorias demostrativas por área y línea de investigación.")}
      <div class="panel filters">${U.field("Buscar oportunidades","query",f.q||"","search",{placeholder:"Proyecto, laboratorio o competencia","data-filter":"q"})}
      ${U.select("Área de investigación","area",U.opt("","Todas las áreas",f.area||"")+U.options([...new Set(s.projects.map(p=>p.area))].sort(),f.area),{"data-filter":"area"})}
      ${U.select("Línea de investigación","line",U.opt("","Todas las líneas",f.line||"")+U.options(lines,f.line),{"data-filter":"line"})}</div><div id="catalog-results">${catalogRows()}</div></div>`;
  }
  function labs(){
    return `<div class="stack">${U.pageTitle("Laboratorios","Directorio de demostración. Consulta las líneas de trabajo y sus convocatorias.")}<div class="grid-3">${IG.data.labs.map(l=>`<article class="lab-card"><div class="card-content"><div class="spread">${box(l.icon,true)}${badge("Demo")}</div><h3>${h(l.name)}</h3><div class="chips">${tag(l.area)}</div><p>${h(l.description)}</p></div><div class="card-foot"><small class="muted">${s.projects.filter(p=>p.labId===l.id).length} convocatorias</small>${link("Ver laboratorio","lab",{id:l.id,end:"arrow"})}</div></article>`).join("")}</div></div>`;
  }
  function labPage(){
    const l=IG.lab(U.r.id);IG.demand(l,"Laboratorio no encontrado.");const list=IG.catalog.filter(s,{labId:l.id});
    return `<div class="stack">${back()}${hero("Laboratorio · Demo",l.name,l.description)}${head("Convocatorias del laboratorio",l.area)}
      ${list.length?`<div class="grid-3">${list.map(p=>projectCard(p)).join("")}</div>`:empty("flask","Sin convocatorias","Este laboratorio todavía no tiene proyectos publicados durante la sesión.")}</div>`;
  }
  function detail(){
    const p=IG.project(s,U.r.id);IG.demand(p,"Convocatoria no encontrada.");const u=U.user(),lab=IG.lab(p.labId),asp=u.role==="Aspirante",a=asp?IG.myApp(s,u.id,p):null;
    const block=asp?IG.applications.eligibility(s,u,p):"";
    const action=asp ? (a?U.state(a.status):btn("Postular","apply",{cl:"button gold",end:"arrow",attr:{"data-id":p.id,disabled:!!block}})) : (u.role==="Investigador" && u.labId===p.labId?link("Editar convocatoria","editor",{id:p.id,cl:"button gold",icon:"edit"}):"");
    const physical=p.mode==="Remota"?"No aplica":IG.catalog.daysLabel(p.onsite),virtual=p.mode==="Presencial"?"No aplica":IG.catalog.daysLabel(p.virtual);
    return `<div class="stack">${back()}${hero("Convocatoria de demostración · "+p.mode,p.title,lab.name,action)}
      <div class="split"><div class="stack"><section class="panel stack">${head("Sobre el proyecto")}${facts([["Área",p.area],["Línea de investigación",p.line],["Investigador principal",p.pi],["Equipo",p.team],["Colaboración nacional o internacional",p.collaboration],["Sede",p.location]])}
      <div class="divider"></div><h3>Objetivo</h3><p>${h(p.objective)}</p><h3>Descripción</h3><p>${h(p.description)}</p><h3>Actividades principales</h3><p>${h(p.tasks||"No informado")}</p><h3>Requisitos y conocimientos</h3><p>${h(p.requirements||"No informado")}</p><div class="chips">${p.skills.map(tag).join("")||tag("Sin competencias solicitadas")}</div>
      <div class="divider"></div><h3>Requisito obligatorio verificable</h3><p>${p.cvRequired?`CV de prueba en PDF o Word.${asp?(u.cv?" Tienes un CV seleccionado.":" Pendiente de seleccionar."):""}`:"Esta convocatoria no exige adjuntar un CV."}</p></section>
      <section class="panel stack">${head("Horarios y convocatoria",calendarLabel(p))}${facts([["Modalidad",p.mode],["Duración",p.duration],["Dedicación",IG.catalog.hoursLabel(p)],["Horario",p.schedule],["Días presenciales",physical],["Días virtuales",virtual],["Apertura",IG.formatDate(p.opens)],["Cierre (inclusive)",IG.formatDate(p.closes)],["Vacantes disponibles",String(IG.free(s,p))+" de "+p.seats]])}
      ${asp?(a?`<div class="actions">${link("Ver mi postulación","apps",{id:a.id,cl:"button secondary"})}${IG.active(a)?btn("Retirar postulación","withdraw",{attr:{"data-id":a.id}}):""}</div>`:block?`${U.notice(block,true)}${p.cvRequired&&!u.cv?link("Seleccionar CV en mi perfil","profile",{end:"arrow"}):""}`:""): ""}</section></div>
      ${asp?fitFull(IG.compatibility(p,u,s.apps)):`<aside class="panel stack">${box(lab.icon,true)}${head("Laboratorio")}<p>${h(lab.description)}</p>${link("Ver laboratorio","lab",{id:lab.id,end:"arrow"})}</aside>`}
      </div></div>`;
  }
  Object.assign(U,{fitLabel,fitMini,fitFull,projectCard,catalogRows,calendarLabel,homeStudent});
  Object.assign(U.pages,{catalog:catalogPage,labs,lab:labPage,project:detail});
})();
