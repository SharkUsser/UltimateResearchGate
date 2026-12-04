"use strict";
(() => {
  const U=IG.ui,{h,ic,btn,link,box,head,field,select,options,opt,areaField,submit,errorBox}=U;
  const cfg={interests:{title:"Intereses de investigación",pick:"Elegir intereses",groups:IG.data.interestGroups},skills:{title:"Competencias",pick:"Elegir competencias",groups:IG.data.skillGroups}};
  function chips(group){
    const u=U.user();
    return u[group].length?u[group].map(value=>`<span class="chip">${h(value)}${btn("","remove-choice",{cl:"tag-remove",icon:"cross",attr:{"data-group":group,"data-value":value,"aria-label":"Quitar "+value}})}</span>`).join(""):`<small class="muted">${group==="interests"?"Aún no has seleccionado intereses.":"Aún no has declarado competencias."}</small>`;
  }
  function picker(group,compact=false){
    const c=cfg[group],u=U.user();
    return `<div class="stack tight" data-picker="${group}"><div class="chips" data-chips="${group}">${chips(group)}</div><details class="picker" ${compact?"open":""}><summary>${h(c.pick)}${ic("chev")}</summary><div class="picker-body"><label class="field"><span class="sr">Buscar en ${h(c.title)}</span><input type="search" placeholder="Buscar por nombre…" data-search-picker="${group}"></label><div class="option-scroll">
      ${Object.entries(c.groups).map(([cat,items])=>`<div class="option-group"><span>${h(cat)}</span>${items.map(val=>`<label class="choice" data-label="${h(IG.norm(val))}"><input type="checkbox" data-choice="${group}" value="${h(val)}" ${u[group].includes(val)?"checked":""}>${h(val)}</label>`).join("")}</div>`).join("")}<small class="muted" data-no-choices hidden>Sin coincidencias.</small></div></div></details></div>`;
  }
  function primaryOptions(){const u=U.user();return u.interests.length?options(u.interests,u.primary):opt("","Selecciona primero un interés","");}
  function cvSummary(){const file=U.user().cv;
    return file?`<div class="spread mobile-wrap"><div class="break"><b>${h(file.name)}</b><p class="small">${h(file.name.split(".").pop().toUpperCase())} · ${h(U.size(file.size))} · En memoria</p></div>${btn("Retirar CV","remove-cv",{cl:"text-btn",icon:"cross"})}</div>`:'<p class="small">Sin CV seleccionado.</p>';
  }
  function progressSummary(){const c=IG.profile.completion(U.user());
    return `<div class="spread"><h3>Avance del perfil</h3><b>${c.percent} %</b></div>${U.meter(c.percent,true)}<p class="small">${c.missing.length?"Pendiente: "+h(c.missing.join(", "))+".":"Tu perfil tiene todos sus campos completos."}</p>`;
  }
  function profile(){
    const u=U.user(),asp=u.role==="Aspirante";
    const form=`<form class="panel stack" data-form="profile" novalidate>${head(asp?"Datos académicos":"Datos de la cuenta",u.role)}
      <div class="form-grid">${field("Nombre completo","name",u.name,"text",{required:true})}${field("Correo electrónico","email",u.email,"email",{required:true,readonly:u.role==="Administrador"})}
      ${asp?field("País de procedencia","country",u.country)+field("Carrera","career",u.career)+field("Ciclo","cycle",u.cycle,"number",{min:1,max:14}):""}
      ${u.role==="Investigador"?field("Cargo","position",u.position)+`<div class="field"><span>Laboratorio de adscripción</span><p>${h(IG.lab(u.labId).name)}</p></div>`:""}</div>
      ${asp?areaField("Presentación breve","bio",u.bio):""}${errorBox}<div class="actions">${submit("Guardar datos","check")}</div></form>`;
    const prefs=!asp?"":`<section class="panel stack">${head("Intereses y competencias","Las selecciones actualizan al instante tu perfil y las recomendaciones.")}<h3>Intereses de investigación</h3>${picker("interests")}
      ${select("Interés principal","primary",primaryOptions(),{"data-change":"primary",disabled:!u.interests.length})}<div class="divider"></div><h3>Competencias autodeclaradas</h3>${picker("skills")}</section>`;
    const avail=!asp?"":`<section class="panel stack">${head("Disponibilidad semanal")}${select("Rango de horas por semana","hours",opt("","Sin definir",u.hours)+Object.keys(IG.data.ranges).map(r=>opt(r,r+" horas",u.hours)).join(""),{"data-change":"hours"})}
      <fieldset class="stack tight"><legend>Días disponibles</legend><div class="days">${IG.data.days.map(d=>btn(d.slice(0,3),"day",{cl:"day",attr:{"aria-label":d,"aria-pressed":String(u.days.includes(d)),"data-value":d}})).join("")}</div></fieldset></section>`;
    const cv=!asp?"":`<section class="panel stack">${head("Currículum vitae","Se conserva como archivo de prueba durante esta sesión.")}<div class="file-slot"><div data-cv>${cvSummary()}</div><label class="field"><span>Seleccionar o reemplazar CV</span><input type="file" data-change="cv" accept=".pdf,.doc,.docx"></label><small class="muted">PDF, DOC o DOCX · Máximo 10 MB</small>${errorBox}</div></section>`;
    return `<div class="stack">${U.r.fromDetail?U.back():""}${U.pageTitle("Mi perfil",asp?"Completa tus datos para explorar oportunidades afines.":"Revisa la identidad asociada a tu cuenta de prueba.")}<div class="split"><div class="stack">${form}${prefs}</div><aside class="stack">${asp?`<section class="panel stack" data-progress>${progressSummary()}</section>`:U.notice("Los cambios de esta cuenta se mantienen hasta recargar o cerrar la pestaña.")}${avail}${cv}</aside></div></div>`;
  }
  function syncWidgets(){
    const u=U.user();if(u?.role!=="Aspirante")return;
    document.querySelectorAll("[data-choice]").forEach(el=>el.checked=u[el.dataset.choice].includes(el.value));
    document.querySelectorAll("[data-chips]").forEach(el=>el.innerHTML=chips(el.dataset.chips));
    document.querySelectorAll('[data-change="primary"]').forEach(el=>{el.innerHTML=primaryOptions();el.disabled=!u.interests.length;});
    document.querySelectorAll('[data-change="hours"]').forEach(el=>el.value=u.hours);
    document.querySelectorAll('[data-act="day"]').forEach(el=>el.setAttribute("aria-pressed",String(u.days.includes(el.dataset.value))));
    document.querySelectorAll("[data-progress]").forEach(el=>el.innerHTML=progressSummary());
    document.querySelectorAll("[data-cv]").forEach(el=>el.innerHTML=cvSummary());
  }
  function searchPicker(el){
    const root=el.closest(".picker-body"),q=IG.norm(el.value);let count=0;
    for(const group of root.querySelectorAll(".option-group")){
      let visible=0;for(const label of group.querySelectorAll(".choice")){label.hidden=!label.dataset.label.includes(q);if(!label.hidden)visible++;}
      group.hidden=!visible;count+=visible;
    }
    root.querySelector("[data-no-choices]").hidden=!!count;
  }
  Object.assign(U,{picker,syncWidgets,searchPicker,progressSummary});U.pages.profile=profile;
})();
