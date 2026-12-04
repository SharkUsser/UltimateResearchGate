"use strict";
(() => {
  const U=IG.ui,{h,ic,box,btn,field,select,opt,brand,errorBox}=U;
  function authInput(label,name,icon,type,placeholder,auto){
    const password=type==="password";
    return `<div class="field"><label class="field-label" for="auth-${name}">${h(label)}</label><div class="input-wrap">${ic(icon)}<input id="auth-${name}" type="${type}" name="${name}" autocomplete="${auto}" placeholder="${h(placeholder)}" required>${password?`<button type="button" class="icon-btn" data-act="password" aria-label="Mostrar ${h(label.toLowerCase())}" aria-pressed="false">${ic("eye")}</button>`:""}</div></div>`;
  }
  function accountForm(admin=false){
    return `<form class="stack" data-form="${admin?"create-account":"register"}" novalidate>
      ${select("Tipo de cuenta","role",U.options(["Aspirante","Investigador"],"Aspirante"),{"data-change":"account-role"})}
      ${field("Nombre completo","name","","text",{required:true,autocomplete:"name",placeholder:"Nombre y apellidos"})}
      ${authInput("Correo electrónico","email","mail","email","nombre@ejemplo.com","off")}
      <div data-role-part="Aspirante" class="form-grid">${field(admin?"Carrera (opcional)":"Carrera","career","","text",{placeholder:"Ej. Biología",required:!admin})}${field("Ciclo (opcional)","cycle","","number",{min:1,max:14})}</div>
      <div data-role-part="Investigador" class="stack tight" hidden>${select("Laboratorio de adscripción","labId",opt("","Selecciona un laboratorio","")+IG.data.labs.map(l=>opt(l.id,l.name,"")).join(""))}${field("Cargo (opcional)","position","","text",{placeholder:"Ej. Investigador principal"})}</div>
      ${authInput("Contraseña","password","lock","password","Al menos 6 caracteres","new-password")}
      ${authInput("Confirmar contraseña","confirm","lock","password","Repite tu contraseña","new-password")}${errorBox}
      <button class="button primary wide" type="submit">${admin?"Crear cuenta":"Crear cuenta e ingresar"} ${ic("arrow")}</button>
    </form>`;
  }
  function access(){
    const reg=U.authMode==="register";
    return `<main id="main" tabindex="-1" class="access"><section class="cover" aria-labelledby="cover-title">
      <div class="cover-head">${brand(true)}</div>
      <div class="cover-main"><span class="eyebrow rule gold-text">Investigación formativa</span>
        <h1 id="cover-title">Impulsa tu vocación por la <em>investigación.</em></h1>
        <p>Explora los laboratorios, encuentra un proyecto afín a tus intereses y da seguimiento a tu postulación.</p></div>
      <div class="specimen" aria-hidden="true"><img src="assets/superficie.webp" alt=""></div>
      <div class="cover-bottom"><div class="cover-metric"><b>${IG.data.labs.length}</b><span>Laboratorios demo</span></div><div class="cover-metric"><b>${U.s.projects.length}</b><span>Convocatorias demo</span></div><div class="cover-metric"><b>TanoBot</b><span>Orientación guiada</span></div></div>
      </section><section class="access-side" aria-labelledby="auth-title"><div class="auth-card">
        <div class="auth-head">${box(reg?"user":"key")}<h2 id="auth-title">${reg?"Crear cuenta":"Iniciar sesión"}</h2><p class="small">${reg?"Elige tu rol para participar en el prototipo.":"Ingresa a tu espacio de investigación."}</p></div>
        <div class="tabs">${[["login","Iniciar sesión"],["register","Crear cuenta"]].map(([m,t])=>btn(t,"auth-mode",{cl:"tab"+(U.authMode===m?" active":""),attr:{"data-mode":m,"aria-pressed":String(U.authMode===m)}})).join("")}</div>
        ${reg?accountForm():`<form class="stack" data-form="login" novalidate>${authInput("Correo electrónico","email","mail","email","nombre@ejemplo.com","off")}${authInput("Contraseña","password","lock","password","Ingresa tu contraseña","off")}${errorBox}<button class="button primary wide" type="submit">Ingresar ${ic("arrow")}</button></form>`}
        <div class="notice">${ic("clock")}<span><b>Sesión temporal de demostración.</b> Usa datos de prueba. Las cuentas y los cambios se borran al recargar o cerrar esta pestaña.</span></div>
      </div></section></main>`;
  }
  function navbar(){
    const u=U.user(),nav=U.navs[u.role],active=({project:u.role==="Investigador"?"projects":"catalog",editor:"projects",lab:"labs",checks:"home",reports:"home"})[U.r.page]||U.r.page;
    const unread=IG.notifications.list(U.s,"No leídas").length;
    return `<header class="topbar"><div class="top-inner">${brand()}<nav class="main-nav" aria-label="Navegación principal">${nav.map(([page,label])=>btn(label,"go",{cl:"nav-item"+(active===page?" active":""),attr:{"data-page":page,"aria-current":active===page?"page":null}})).join("")}</nav>
      <div class="account-tools"><button type="button" class="icon-btn bell" data-act="go" data-page="notifications" aria-label="Notificaciones, ${unread} no leídas">${ic("bell")}${unread?`<span class="unread">${unread}</span>`:""}</button>
      <div class="menu-wrap"><button type="button" class="avatar-button" data-act="avatar" aria-controls="user-menu" aria-expanded="false" aria-label="Menú de ${h(u.name)}"><span class="avatar">${h(u.name.split(/\s+/).slice(0,2).map(x=>Array.from(x)[0]).join("").toUpperCase())}</span><span class="avatar-name">${h(u.name)}</span>${ic("chev")}</button>
      <div class="dropdown" id="user-menu" hidden><div class="identity"><b>${h(u.name)}</b><small>${h(u.role)} · ${h(u.email)}</small></div><div class="divider"></div>${U.link("Mi perfil","profile",{cl:"nav-item",icon:"user"})}${btn("Cerrar sesión","logout",{cl:"nav-item",icon:"logout"})}</div></div></div>
      </div></header>`;
  }
  Object.assign(U,{accountForm,access,navbar});
})();
