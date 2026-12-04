"use strict";
(() => {
  const U=IG.ui,s=U.s,$=q=>document.querySelector(q),modal=$("#modal");
  const restricted={accounts:"Administrador",checks:"Administrador",reports:"Administrador",projects:"Investigador",editor:"Investigador"};
  const allow=page=>U.user() && Object.hasOwn(U.pages,page) && (!restricted[page] || U.user().role===restricted[page]) && !(page==="apps" && U.user().role==="Administrador");
  function capture(){
    const r=U.r;r.y=window.scrollY;
    if(U.user()?.role==="Aspirante"){
      const b=U.bot();r.botOpen=b.open;r.botMode=b.mode;r.botScroll=$(".bot-body")?.scrollTop??b.scroll;
    }
    const form=$('main form[data-form="profile"],main form[data-form="project"]');
    if(form){
      r.draft={};for(const el of form.elements){
        if(!el.name || el.type==="file")continue;
        if(el.type==="checkbox"){(r.draft[el.name]??=[]);if(el.checked)r.draft[el.name].push(el.value);}
        else r.draft[el.name]=el.value;
      }
    }
  }
  function restoreDraft(){
    const draft=U.r.draft,form=$('main form[data-form="profile"],main form[data-form="project"]');if(!draft||!form)return;
    for(const el of form.elements){if(!Object.hasOwn(draft,el.name))continue;
      if(el.type==="checkbox")el.checked=draft[el.name].includes(el.value);else el.value=draft[el.name];
    }
    if(form.dataset.form==="project")setProjectMode(form);
  }
  function render(){
    const el=$("#shell");
    if(!U.user()){el.innerHTML=U.access();U.renderBot();return;}
    if(!allow(U.r.page))U.r.page="home";
    let content;
    try{content=U.pages[U.r.page]();}catch(e){content=U.empty("info","Vista no disponible",e.message,U.back());}
    el.innerHTML=U.navbar()+`<main id="main" class="main-wrap" tabindex="-1">${content}</main><footer class="foot"><div class="foot-inner"><b>InvestíGate UPCH</b><span>Prototipo interno · Datos temporales de demostración</span></div></footer>`;
    restoreDraft();U.renderBot();
  }
  function writeHistory(method,at){
    if(!U.nativeHistory)return;
    try{history[method]({ig:U.epoch,at},"");}catch{U.nativeHistory=false;}
  }
  function reset(){
    if(modal.open)modal.close();
    U.epoch=String(Date.now())+"-"+Math.random().toString(36).slice(2);
    U.r={page:U.user()?"home":"access"};U.stack=[U.r];U.index=0;
    U.nativeHistory=true;writeHistory("replaceState",0);render();window.scrollTo(0,0);
  }
  function go(page,{id="",tab=""}={}){
    IG.demand(allow(page),"Esta sección no está disponible para tu rol.");
    if(page==="project")IG.demand(IG.project(s,id),"No se encontró la oportunidad.");
    if(page==="lab")IG.demand(IG.lab(id),"No se encontró el laboratorio.");
    if(page===U.r.page && !id && !tab){closeMenu();return;}
    capture();const prev=U.r,b=U.user().role==="Aspirante"?U.bot():null;
    const r={page,id,tab,y:0,fromDetail:!!b?.open || ["project","notifications","lab"].includes(prev.page)};
    if(page==="apps" && id){
      const a=IG.applications.getVisible(s,id),all=IG.applications.visible(s).filter(x=>IG.active(x)===IG.active(a));
      r.tab=IG.active(a)?"active":"final";r.expanded=[id];r.limit=Math.max(10,all.findIndex(x=>x.id===id)+1);
      if(U.user().role==="Aspirante")U.user().tracked=true;
    }
    if((page==="catalog"||page==="project") && b)U.user().visited=true;
    if(b)b.open=false;
    U.stack.splice(U.index+1);U.stack.push(r);U.index=U.stack.length-1;U.r=r;
    writeHistory("pushState",U.index);render();window.scrollTo(0,0);$("#main")?.focus({preventScroll:true});
    if(page==="apps" && id)document.querySelector("[data-app][open]")?.scrollIntoView({block:"nearest"});
  }
  function back(){
    if(U.index===0){if(U.r.page!=="home")go("home");return;}
    if(U.nativeHistory)history.back();else restoreRoute(U.index-1);
  }
  function restoreRoute(index){
    if(modal.open)modal.close();
    capture();U.index=index;U.r=U.stack[index];
    if(U.user()?.role==="Aspirante"){const b=U.bot();b.open=!!U.r.botOpen;b.mode=U.r.botMode??b.mode;b.scroll=U.r.botScroll||0;}
    render();window.scrollTo(0,U.r.y||0);
    (U.user()?.role==="Aspirante" && U.bot().open?$(".bot-head button"):$("#main"))?.focus({preventScroll:true});
  }
  window.addEventListener("popstate",event=>{
    const v=event.state;
    if(!v || v.ig!==U.epoch || !U.stack[v.at]){reset();return;}
    restoreRoute(v.at);
  });
  function closeMenu(){const menu=$("#user-menu");if(menu){menu.hidden=true;$('[data-act="avatar"]').setAttribute("aria-expanded","false");}}
  function refreshMain(){
    const y=window.scrollY;const el=$("#main");if(el && U.pages[U.r.page])el.innerHTML=U.pages[U.r.page]();window.scrollTo(0,y);
  }
  function profileChanged(message){
    U.syncWidgets();
    if(U.r.page!=="profile" && !["editor","accounts"].includes(U.r.page))refreshMain();
    const b=U.bot(),content=$("#bot-content");
    if(content && ["analysis","recs"].includes(b.mode))content.innerHTML=U.botContent(b.mode);
    if(message)U.toast(message);
  }
  function setProjectMode(form){const mode=form.elements.mode.value;form.querySelector('[data-mode-part="onsite"]').hidden=mode==="Remota";form.querySelector('[data-mode-part="virtual"]').hidden=mode==="Presencial";}
  function setTab(tab){
    U.r.tab=tab;U.r.limit=undefined;U.r.expanded=[];delete U.r.draft;render();
    document.querySelector('[data-act="tab"][aria-pressed="true"]')?.focus({preventScroll:true});
  }
  function openModal(kind,id,target,source){
    modal.innerHTML=U.modalContent(kind,id,target);U.modalOpener=source;modal.showModal();
    modal.querySelector('[data-act="cancel-modal"]')?.focus();
  }
  modal.addEventListener("close",()=>{if(U.modalOpener?.isConnected)U.modalOpener.focus({preventScroll:true});U.modalOpener=null;});
  function download(id){
    const a=IG.applications.getVisible(s,id);IG.demand(a.cv,"La solicitud no tiene un CV adjunto.");
    const url=URL.createObjectURL(a.cv),el=document.createElement("a");el.href=url;el.download=a.cv.name;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function activate(el){
    const {act,page,id,tab,mode,value,group,state}=el.dataset;
    switch(act){
      case "go":go(page,{id,tab});break;
      case "back":back();break;
      case "auth-mode":if(U.authMode!==mode){U.authMode=mode;render();}break;
      case "password":{
        const input=el.previousElementSibling,shown=input.type==="password";input.type=shown?"text":"password";el.setAttribute("aria-pressed",String(shown));el.setAttribute("aria-label",(shown?"Ocultar ":"Mostrar ")+document.querySelector('label[for="'+input.id+'"]').textContent.toLowerCase());el.innerHTML=U.ic(shown?"hide":"eye");break;}
      case "avatar":{const menu=$("#user-menu");menu.hidden=!menu.hidden;el.setAttribute("aria-expanded",String(!menu.hidden));break;}
      case "logout":{if(U.user().role==="Aspirante")U.bot().open=false;IG.accounts.logout(s);U.authMode="login";U.checks=null;reset();U.toast("Sesión cerrada. Puedes ingresar con otra cuenta de esta pestaña.");break;}
      case "tab":setTab(tab);break;
      case "day":IG.profile.day(s,value);profileChanged("Disponibilidad actualizada.");break;
      case "remove-choice":{const root=el.closest("[data-picker]");IG.profile.setSelection(s,group,value,false);profileChanged("Selección actualizada.");root?.querySelector("summary")?.focus({preventScroll:true});break;}
      case "remove-cv":IG.profile.setCV(s,null);$('[data-change="cv"]').value="";profileChanged("CV retirado del perfil.");break;
      case "bot-toggle":{const b=U.bot();b.scroll=$(".bot-body")?.scrollTop??b.scroll;b.open=!b.open;U.renderBot();(b.open?$(".bot-head button"):$(".bot-fab"))?.focus({preventScroll:true});break;}
      case "bot-mode":{const b=U.bot();b.mode=mode;const body=$(".bot-body"),y=body.scrollTop;$("#bot-content").innerHTML=U.botContent(mode);body.querySelectorAll("[data-mode]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.mode===mode)));body.scrollTop=y;break;}
      case "apply":case "withdraw":case "review":openModal(act,id,state,el);break;
      case "cancel-modal":modal.close();break;
      case "clear-filters":U.r.filters={};U.r.limit=9;render();break;
      case "more":U.r.limit=(U.r.limit||({catalog:9,apps:10,accounts:20})[U.r.page]||10)+10;refreshMain();break;
      case "read-all":IG.notifications.readAll(s);render();U.toast("Notificaciones marcadas como leídas.");break;
      case "open-note":{const n=IG.notifications.read(s,id);go("apps",{id:n.appId});break;}
      case "download-cv":download(id);break;
      case "run-tests":{IG.requireRole(s,"Administrador");el.disabled=true;el.innerHTML='<span class="spinner"></span> Verificando…';requestAnimationFrame(()=>setTimeout(()=>{if(U.user()?.role==="Administrador" && U.r.page==="checks"){U.checks=IG.tests.run();render();U.toast("Comprobaciones terminadas.");}},0));break;}
    }
  }
  document.addEventListener("click",e=>{
    if(!e.target.closest(".menu-wrap"))closeMenu();
    const el=e.target.closest("[data-act]");if(!el || el.disabled)return;
    try{activate(el);}catch(err){U.showError(el.closest("form"),err.message);}
  });
  document.addEventListener("keydown",e=>{
    if(e.key!=="Escape" || modal.open)return;
    if($("#user-menu") && !$("#user-menu").hidden){closeMenu();$('[data-act="avatar"]')?.focus();}
    else if($(".bot-panel")){U.bot().open=false;U.renderBot();$(".bot-fab")?.focus();}
  });
  document.addEventListener("input",e=>{
    const el=e.target;if(el.dataset.searchPicker)U.searchPicker(el);
    if(el.dataset.filter==="q"){U.r.filters.q=el.value;U.r.limit=9;$("#catalog-results").innerHTML=U.catalogRows();}
  });
  document.addEventListener("change",e=>{
    const el=e.target;
    try{
      if(el.dataset.choice){IG.profile.setSelection(s,el.dataset.choice,el.value,el.checked);profileChanged("Selección actualizada.");return;}
      if(el.dataset.filter && el.dataset.filter!=="q"){
        const f=U.r.filters;f[el.dataset.filter]=el.value;U.r.limit=9;
        if(el.dataset.filter==="area"){f.line="";const lines=[...new Set(s.projects.filter(p=>!f.area||p.area===f.area).map(p=>p.line))].sort();$('[data-filter="line"]').innerHTML=U.opt("","Todas las líneas","")+U.options(lines,"");}
        $("#catalog-results").innerHTML=U.catalogRows();return;
      }
      switch(el.dataset.change){
        case "account-role":el.form.querySelectorAll("[data-role-part]").forEach(sect=>{sect.hidden=sect.dataset.rolePart!==el.value;sect.querySelectorAll("input,select").forEach(field=>field.disabled=sect.hidden);});break;
        case "project-mode":setProjectMode(el.form);break;
        case "primary":IG.profile.primary(s,el.value);profileChanged("Interés principal actualizado.");break;
        case "hours":IG.profile.hours(s,el.value);profileChanged("Rango semanal actualizado.");break;
        case "cv":if(el.files.length){IG.profile.setCV(s,el.files[0]);el.closest(".file-slot").querySelector("[data-error]").textContent="";el.value="";profileChanged("CV seleccionado para esta sesión.");}break;
      }
    }catch(err){if(el.type==="file")el.value="";U.showError(el.closest(".file-slot,form"),err.message);}
  });
  document.addEventListener("toggle",e=>{
    const el=e.target;if(!el.matches?.("details[data-app]") || !el.isConnected)return;
    const set=new Set(U.r.expanded||[]);if(el.open){set.add(el.dataset.app);if(U.user()?.role==="Aspirante")U.user().tracked=true;}else set.delete(el.dataset.app);U.r.expanded=[...set];
  },true);
  function handleForm(form){
    const fd=new FormData(form),v=Object.fromEntries(fd),kind=form.dataset.form;
    if(kind==="login"){IG.accounts.login(s,v.email,v.password);reset();return;}
    if(kind==="register"||kind==="create-account"){
      const admin=kind==="create-account",u=IG.accounts.create(s,v,admin?"admin":"public");
      if(admin){setTab("list");U.toast("Cuenta creada. "+u.name+" ya aparece en el listado.");}
      else {IG.accounts.login(s,u.email,v.password);reset();U.toast("Tu cuenta de "+u.role.toLowerCase()+" está lista.");}return;
    }
    if(kind==="profile"){
      IG.profile.save(s,v);delete U.r.draft;U.syncWidgets();const top=$(".topbar");if(top)top.outerHTML=U.navbar();U.toast("Datos del perfil guardados.");return;
    }
    if(kind==="project"){
      for(const key of ["onsite","virtual","tags","skills"])v[key]=fd.getAll(key);v.cvRequired=fd.has("cvRequired");
      const p=IG.catalog.save(s,v,form.dataset.id||null);delete U.r.draft;
      go("project",{id:p.id});U.toast(form.dataset.id?"Convocatoria actualizada.":"Convocatoria publicada.");return;
    }
    if(kind==="modal"){
      const {kind:op,id,state}=form.dataset;
      if(op==="apply"){IG.applications.apply(s,id);modal.close();render();U.toast("Postulación enviada. Puedes seguirla en Mis postulaciones.");}
      else {
        const app=IG.applications.transition(s,id,op==="withdraw"?"Retirada":state,v.reason);
        modal.close();
        if(U.r.page==="apps"){U.r.tab=IG.active(app)?"active":"final";U.r.expanded=[app.id];const group=IG.applications.visible(s).filter(x=>IG.active(x)===IG.active(app));U.r.limit=Math.max(U.r.limit||10,group.findIndex(x=>x.id===app.id)+1);}
        render();U.toast(op==="withdraw"?"Retiro registrado.":"Estado actualizado a "+app.status+".");
      }
    }
  }
  document.addEventListener("submit",e=>{
    const form=e.target.closest("form[data-form]");if(!form)return;e.preventDefault();
    if(form.dataset.busy)return;form.dataset.busy="1";form.setAttribute("aria-busy","true");
    const button=form.querySelector('[type="submit"]'),original=button.innerHTML;button.disabled=true;button.innerHTML='<span class="spinner"></span> Procesando…';
    const err=form.querySelector("[data-error]");if(err)err.textContent="";
    requestAnimationFrame(()=>setTimeout(()=>{
      try{if(form.isConnected && (form.dataset.form!=="modal" || modal.open))handleForm(form);}
      catch(ex){U.showError(form,ex.message);}
      finally{delete form.dataset.busy;form.removeAttribute("aria-busy");button.disabled=false;button.innerHTML=original;}
    },0));
  });
  window.addEventListener("pageshow",e=>{if(e.persisted)location.reload();});
  Object.assign(U,{go,render,refreshMain});
  reset();
  // La fuente remota aprobada es opcional y su descarga nunca bloquea el acceso.
  if(!document.documentElement.hasAttribute("data-prueba-local"))window.addEventListener("load",()=>{
    const font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";document.head.append(font);
  },{once:true});
})();
