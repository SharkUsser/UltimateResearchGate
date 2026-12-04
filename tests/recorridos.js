"use strict";
/* Este documento de prueba acciona los controles de la misma aplicación que index.html.
   Solo intercambia resultados de su propio ensayo con la página que inició el recorrido. */
(() => {
  const nonce=new URLSearchParams(location.search).get("ensayo");if(!nonce || parent===window)return;
  const send=(type,row)=>parent.postMessage({ensayo:nonce,type,row},"*");
  const q=sel=>document.querySelector(sel),all=sel=>[...document.querySelectorAll(sel)];
  const A=IG,U=A.ui,s=U.s;
  const tick=()=>new Promise(resolve=>setTimeout(resolve,18));
  async function until(test,message){const start=performance.now();while(!test()){if(performance.now()-start>4000)throw Error(message);await tick();}}
  const assert=(condition,message)=>{if(!condition)throw Error(message);};
  const eq=(a,b,message)=>assert(a===b,message+" ("+a+" / "+b+")");
  const element=sel=>{const el=q(sel);assert(el,"Falta el control "+sel);return el;};
  const click=sel=>{const el=element(sel);assert(!el.disabled && !el.closest("[hidden]"),"Control inactivo: "+sel);el.click();};
  const act=(name,extra="")=>click('[data-act="'+name+'"]'+extra);
  const top=page=>click('.main-nav [data-page="'+page+'"]');
  const form=name=>element('form[data-form="'+name+'"]');
  const value=(el,val,type="input")=>{el.value=val;el.dispatchEvent(new Event(type,{bubbles:true}));};
  function fill(f,values){for(const [k,v] of Object.entries(values))value(f.elements[k],v,f.elements[k].tagName==="SELECT"?"change":"input");}
  async function submit(f,double=false){const b=f.querySelector('[type="submit"]');b.click();if(double)b.click();await until(()=>!f.isConnected || !f.dataset.busy,"El formulario no terminó de procesar.");}
  const layout=label=>{const width=document.documentElement.clientWidth;assert(document.documentElement.scrollWidth<=width+1,label+": la página mide "+document.documentElement.scrollWidth+" px para un ancho útil de "+width+" px.");};
  const score=(scope,id)=>element(scope+' [data-project-card="'+id+'"] [data-score]').dataset.score;
  function selectChoice(scope,group,item){const wrap=element(scope+' [data-picker="'+group+'"]');wrap.querySelector("details").open=true;const el=wrap.querySelector('input[value="'+item+'"]');assert(el,"Falta la opción "+item);if(!el.checked)el.click();}
  const logout=()=>{act("avatar");act("logout");};
  async function login(email,pwd){const f=form("login");fill(f,{email,password:pwd});await submit(f);assert(U.user(),"El acceso no inició una sesión.");}
  const modal=()=>form("modal");
  async function goBack(page){act("back");await until(()=>U.r.page===page,"Volver no restauró la ruta "+page+".");}
  function appDetail(id){const det=element('details[data-app="'+id+'"]');if(!det.open)det.querySelector("summary").click();return det;}
  async function tests(){
    let ana,rita,app,removed,rank,cv;
    const cases=[
      ["V01 · Acceso limpio y dos roles públicos",async()=>{layout("Acceso");eq(s.users.length,1,"Cuentas iniciales");eq(s.apps.length,0,"Solicitudes iniciales");act("auth-mode",'[data-mode="register"]');eq([...form("register").elements.role.options].map(o=>o.value).join(","),"Aspirante,Investigador","Roles de alta");layout("Registro");}],
      ["V02 · Alta de aspirante y error sin pérdida de datos",async()=>{const f=form("register");fill(f,{name:"Ana Prueba",email:"ana@ensayo.local",password:"clave-demo",confirm:"otra",career:"Biología",cycle:"5"});await submit(f);assert(f.querySelector("[data-error]").textContent.includes("coincidir"),"Falta el error de confirmación.");eq(f.elements.name.value,"Ana Prueba","Nombre conservado");fill(f,{confirm:"clave-demo"});await submit(f);ana=U.user();eq(ana.role,"Aspirante","Rol inicial");layout("Inicio aspirante");}],
      ["V03 · Perfil, disponibilidad y CV con referencia real",async()=>{act("avatar");click('#user-menu [data-page="profile"]');const f=form("profile");fill(f,{country:"Perú",bio:"Visualización de datos."});await submit(f);selectChoice("main","interests","Inteligencia Artificial");selectChoice("main","skills","Python");selectChoice("main","skills","Estadística");value(element('[data-change="hours"]'),"6–11","change");act("day",'[data-value="Martes"]');cv=new File(["CV de práctica"],"perfil.pdf",{type:"application/pdf"});const dt=new DataTransfer();dt.items.add(cv);const input=element('[data-change="cv"]');input.files=dt.files;input.dispatchEvent(new Event("change",{bubbles:true}));eq(ana.cv,cv,"Referencia File");eq(A.profile.completion(ana).percent,100,"Perfil completo");layout("Perfil");}],
      ["V04 · Selección guiada sin perder foco, borrador ni posición",async()=>{const f=form("profile");fill(f,{bio:"Borrador de presentación."});act("bot-toggle");act("bot-mode",'[data-mode="skills"]');const sc=element('.bot-body');const y=Math.min(92,Math.max(0,document.documentElement.scrollHeight-innerHeight));window.scrollTo(0,y);const originalY=scrollY,check=element('#bot-content input[value="R"]');check.focus({preventScroll:true});check.click();eq(scrollY,originalY,"Posición vertical");eq(document.activeElement,check,"Foco del chip");assert(ana.skills.includes("R") && q('main [data-choice="skills"][value="R"]').checked,"No se sincronizó la competencia.");eq(f.elements.bio.value,"Borrador de presentación.","Borrador");act("bot-toggle");act("bot-toggle");eq(U.bot().mode,"skills","Sección guiada");act("bot-toggle");layout("TanoBot");}],
      ["V05 · La misma afinidad en cuatro vistas y regreso al orientador",async()=>{top("home");rank=score('[data-recs="home"]',"p1");act("bot-toggle");act("bot-mode",'[data-mode="recs"]');eq(score('[data-recs="bot"]',"p1"),rank,"Afinidad de TanoBot");click('#bot-content [data-page="project"][data-id="p1"]');eq(element("main [data-score]").dataset.score,rank,"Afinidad del detalle");layout("Detalle");await goBack("home");assert(q(".bot-panel") && U.bot().mode==="recs","No se restauró TanoBot.");act("bot-toggle");top("catalog");eq(score("#catalog-results","p1"),rank,"Afinidad del catálogo");}],
      ["V06 · Búsqueda, área, línea, vacío y retorno al catálogo",async()=>{value(element('[data-filter="q"]'),"imagenes");value(element('[data-filter="area"]'),"Inteligencia Artificial","change");value(element('[data-filter="line"]'),"Imagen médica","change");eq(all('#catalog-results [data-project-card]').length,1,"Resultados");click('#catalog-results [data-page="project"]');await goBack("catalog");eq(element('[data-filter="q"]').value,"imagenes","Búsqueda restaurada");value(element('[data-filter="q"]'),"sin coincidencias");assert(q("#catalog-results .empty"),"Falta estado vacío.");act("clear-filters");eq(all('#catalog-results [data-project-card]').length,4,"Restablecimiento");layout("Catálogo");}],
      ["V07 · Cancelar y confirmar una sola postulación",async()=>{click('#catalog-results [data-page="project"][data-id="p1"]');act("apply");assert(q("dialog[open]").textContent.includes("Jueves"),"Faltan los días del modal.");act("cancel-modal");eq(s.apps.length,0,"Cancelación");act("apply");await submit(modal(),true);eq(s.apps.length,1,"Doble clic");app=s.apps[0];eq(app.cv,cv,"CV asociado");eq(s.notes.length,0,"Avisos rutinarios");}],
      ["V08 · Retiro, historial y exclusión en todas las recomendaciones",async()=>{top("catalog");click('#catalog-results [data-page="project"][data-id="p2"]');act("apply");await submit(modal());removed=s.apps.at(-1);top("apps");appDetail(removed.id);act("withdraw",'[data-id="'+removed.id+'"]');assert(![...modal().elements.reason.options].some(o=>/^otr[oa]s?$/i.test(o.value)),"Motivo no permitido.");act("cancel-modal");eq(removed.status,"Enviada","Retiro cancelado");act("withdraw",'[data-id="'+removed.id+'"]');value(modal().elements.reason,A.data.reasons[0],"change");await submit(modal(),true);eq(removed.status,"Retirada","Retiro");assert(q('details[open]').textContent.includes(A.data.reasons[0]),"Motivo no visible.");layout("Historial");top("home");assert(!q('[data-recs="home"] [data-project-card="p2"]'),"Retirada en Inicio.");act("bot-toggle");act("bot-mode",'[data-mode="recs"]');assert(!q('#bot-content [data-project-card="p2"]'),"Retirada en TanoBot.");act("bot-toggle");top("catalog");assert(element('[data-project-card="p2"]').innerText.includes("Retirada"),"Falta estado en catálogo.");click('[data-project-card="p2"] [data-page="project"]');assert(!q('[data-act="apply"]'),"Permite repostular.");}],
      ["V09 · Registro de investigador y revisión con CV",async()=>{logout();act("auth-mode",'[data-mode="register"]');const f=form("register");fill(f,{role:"Investigador",name:"Rita Prueba",email:"rita@ensayo.local",password:"clave-demo",confirm:"clave-demo",labId:"ia",position:"Coordinadora"});await submit(f);rita=U.user();eq(rita.role,"Investigador","Rol");assert(!q(".bot-fab") && q('.main-nav [data-page="projects"]'),"Navegación de roles.");top("apps");const det=appDetail(app.id);assert(det.innerText.includes("perfil.pdf") && det.innerText.includes("Perú"),"CV o perfil no visibles.");for(const stage of ["En revisión","Entrevista","Aceptada"]){act("review",'[data-state="'+stage+'"]');await submit(modal());eq(app.status,stage,"Transición");}eq(A.free(s,s.projects[0]),2,"Vacantes libres");layout("Gestión de solicitudes");}],
      ["V10 · Publicación y edición desde el laboratorio",async()=>{top("projects");click('[data-page="editor"]');let f=form("project");fill(f,{title:"Proyecto reproducible",line:"Imagen médica",description:"Colección de práctica.",objective:"Describir la variación.",seats:"1",mode:"Remota"});await submit(f);assert(q("h1").textContent==="Proyecto reproducible","No se publicó la ficha.");const p=s.projects.at(-1);eq(p.labId,rita.labId,"Adscripción");click('[data-page="editor"]');f=form("project");fill(f,{title:"Proyecto revisado"});await submit(f);eq(p.title,"Proyecto revisado","Edición");layout("Convocatoria publicada");}],
      ["V11 · Campana, filtros, lectura y destino de cada aviso",async()=>{logout();await login(ana.email,"clave-demo");click(".bell");eq(all('[data-act="open-note"]').length,2,"Avisos de entrevista y aceptación");act("tab",'[data-tab="Importantes"]');eq(all('[data-act="open-note"]').length,2,"Importantes");act("open-note");eq(q('details[open]').dataset.app,app.id,"Postulación del aviso");click(".bell");act("read-all");act("tab",'[data-tab="No leídas"]');assert(q("main .empty"),"Quedan avisos sin leer.");layout("Notificaciones");}],
      ["V12 · Alta administrativa, tabla y auditoría calculada",async()=>{logout();await login("admin@investigate.local","AdminDemo2026!");click('main [data-page="accounts"][data-tab="create"]');const f=form("create-account");eq(f.elements.role.options.length,2,"Roles de alta interna");fill(f,{name:"Luz Prueba",email:"luz@ensayo.local",password:"clave-demo",confirm:"clave-demo"});await submit(f);assert(q("tbody").innerText.includes("luz@ensayo.local"),"La cuenta no apareció en la tabla.");layout("Tabla administrativa");top("home");click('[data-page="checks"]');act("run-tests");await until(()=>q("main .check"),"Sin resultados de auditoría.");eq(all("main .check.fail").length,0,"Auditoría");layout("Comprobaciones");}],
      ["V13 · Reportes, laboratorios, navegación y anchura",async()=>{top("home");click('[data-page="reports"]');assert(q("main").innerText.includes(A.data.reasons[0]),"No hay indicadores de retiro.");top("labs");click('[data-page="lab"][data-id="inmuno"]');assert(q("main .empty"),"Laboratorio vacío.");await goBack("labs");layout("Directorio y reportes");assert(A.tests.audit(s).every(x=>x.ok),"La sesión final quedó inconsistente.");}],
      ["V14 · Cuenta administrativa utilizable y rechazo notificado",async()=>{
        logout();await login("luz@ensayo.local","clave-demo");top("catalog");
        const project=s.projects.find(p=>p.title==="Proyecto revisado");click('#catalog-results [data-page="project"][data-id="'+project.id+'"]');
        act("apply");await submit(modal());const application=s.apps.at(-1);
        logout();await login(rita.email,"clave-demo");top("apps");appDetail(application.id);
        act("review",'[data-id="'+application.id+'"][data-state="Rechazada"]');await submit(modal());
        eq(application.status,"Rechazada","Estado terminal");assert(!q('details[open] [data-act="review"]'),"Acciones tras el rechazo.");
        logout();await login("luz@ensayo.local","clave-demo");click(".bell");act("open-note");
        eq(q("details[open]").dataset.app,application.id,"Destino del rechazo");assert(q("details[open] .state.rejected"),"Etiqueta del rechazo.");
      }]
    ];
    for(const [name,fn] of cases){
      try{await fn();send("result",{name,ok:true,detail:"Recorrido completado."});}
      catch(e){send("result",{name,ok:false,detail:e.message});send("done");return;}
    }
    send("reload");
  }
  let started=false;
  window.addEventListener("message",e=>{
    if(e.source!==parent || e.data?.ensayo!==nonce)return;
    if(e.data.phase==="do-reload"){location.reload();return;}
    if(started)return;started=true;
    if(e.data.phase==="reload"){
      const clean=!s.currentId && s.users.length===1 && !s.apps.length && !s.notes.length && s.projects.length===4 && !!q('form[data-form="login"]');
      send("result",{name:"V15 · Recarga real y estado limpio",ok:clean,detail:clean?"Tras la recarga vuelve el acceso con una única cuenta.":"El estado de prueba sobrevivió a la recarga."});send("done");
    }else tests().catch(e=>{send("result",{name:"Recorrido",ok:false,detail:e.message});send("done");});
  });
  send("ready");
})();
