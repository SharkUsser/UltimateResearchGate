"use strict";
(() => {
  const U=IG.ui,{ic,h,btn,link}=U;
  const choices=[["interests","Agregar intereses","star"],["skills","Agregar competencias","layers"],["recs","Ver recomendaciones","compass"],["analysis","Analizar mi perfil","user"]];
  function botContent(mode){
    if(mode==="interests" || mode==="skills")return `<p class="small">Marca las opciones que te representan. Puedes cambiarlas aquí o en Mi perfil.</p>${U.picker(mode,true)}`;
    if(mode==="recs"){
      const rows=IG.recommendations(U.s,U.user());
      return `<div class="stack tight" data-recs="bot">${rows.length?rows.slice(0,5).map(({project,fit})=>`<div class="mini-rec stack tight" data-project-card="${h(project.id)}"><strong>${h(project.title)}</strong>${U.fitMini(fit)}${link("Ver detalle","project",{id:project.id,end:"arrow"})}</div>`).join(""):U.empty("compass","Sin recomendaciones","Completa tus datos o consulta las oportunidades disponibles.")}</div>`;
    }
    if(mode==="analysis")return `<div class="stack tight" data-progress>${U.progressSummary()}</div>${link("Ir a mi perfil","profile",{end:"arrow"})}`;
    return '<p class="small">¿Qué te gustaría hacer con tu perfil de investigación?</p>';
  }
  function renderBot(){
    const host=document.getElementById("bot-host");if(U.user()?.role!=="Aspirante"){host.replaceChildren();return;}
    const b=U.bot();
    if(!b.open){host.innerHTML=btn("TanoBot","bot-toggle",{cl:"bot-fab",icon:"bot",attr:{"aria-expanded":"false","aria-label":"Abrir TanoBot"}});return;}
    host.innerHTML=`<aside class="bot-panel" aria-label="Orientador TanoBot"><div class="bot-head"><div class="row">${ic("bot")}<div><b>TanoBot</b><br><small>Orientador guiado</small></div></div>${btn("","bot-toggle",{cl:"icon-btn",icon:"cross",attr:{"aria-label":"Cerrar TanoBot","aria-expanded":"true"}})}</div><div class="bot-body"><div class="bot-tabs">${choices.map(([id,name,icon])=>btn(name,"bot-mode",{cl:"bot-option",icon,attr:{"data-mode":id,"aria-pressed":String(id===b.mode)}})).join("")}</div><div class="stack tight" id="bot-content">${botContent(b.mode)}</div></div></aside>`;
    host.querySelector(".bot-body").scrollTop=b.scroll||0;
  }
  Object.assign(U,{renderBot,botContent});
})();
