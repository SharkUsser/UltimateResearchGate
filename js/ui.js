"use strict";
(() => {
  const paths={
    brand:"M3 10 12 3l9 7-9 7z M4 15l8 6 8-6 M9 10l3-2 3 2-3 2z",
    user:"M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    users:"M3 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 4a4 4 0 0 1 0 7 M19 15a5 5 0 0 1 3 4v2",
    key:"M16 3a5 5 0 1 1-3 9l-8 8H2v-3l8-8a5 5 0 0 1 6-6 M16 7h.01",
    mail:"M3 5h18v14H3z M3 6l9 7 9-7",lock:"M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3",
    eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    hide:"m3 3 18 18 M9 5.6c1-.4 2-.6 3-.6 6 0 10 7 10 7s-1.2 2-3.3 4 M6.2 7.9C3.4 9.9 2 12 2 12s4 7 10 7c1.4 0 2.8-.4 4-1",
    arrow:"M4 12h15 m-6-6 6 6-6 6",back:"M20 12H5 m6 6-6-6 6-6",chev:"m6 9 6 6 6-6",cross:"m6 6 12 12 M18 6 6 18",
    clock:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2",check:"m4 12 5 5L20 6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 11v5 M12 8h.01",
    bell:"M5 10a7 7 0 0 1 14 0c0 6 2 6 2 7H3c0-1 2-1 2-7 M9 19a3 3 0 0 0 6 0",
    logout:"M9 3H4v18h5 M10 12h11 m-4-4 4 4-4 4",search:"M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 m-2 5 6 6",
    layers:"m3 7 9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5",network:"M12 3v5 M5 15v-3h14v3 M2 16h6v5H2z M16 16h6v5h-6z M9 2h6v6H9z",
    pulse:"M2 12h5l3-8 4 16 3-8h5",dna:"M5 3c0 10 14 8 14 18 M19 3c0 10-14 8-14 18 M7 6h10 M7 18h10 M10 9h4 M10 15h4",
    scope:"m9 4 4-2 5 9-4 2z M12 13l-1 2 M6 17h6 M4 21h16 M16 12c6 2 4 9-1 9",book:"M3 4c4-1 6-1 9 2 3-3 6-3 9-2v15c-4-1-6-1-9 2-3-3-5-3-9-2z M12 6v15",
    flask:"M9 2h6 M10 2v7L4 19q-1 2 2 2h12q3 0 2-2L14 9V2 M7 15h10",map:"m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3z M8 3v15 M16 6v15",
    cal:"M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18",pin:"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0 M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    file:"M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8 M8 17h6",compass:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M16 8l-3 5-5 3 3-5z",
    bot:"M4 7h16v13H4z M12 3v4 M8 12h.01 M16 12h.01 M9 16h6 M2 11v5 M22 11v5",chart:"M3 3v18h18 M7 16v-4 M12 16V7 M17 16v-6",
    list:"M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",plus:"M12 4v16 M4 12h16",download:"M12 3v12 m-5-5 5 5 5-5 M4 15v6h16v-6",
    shield:"m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5z m-4 10 3 3 5-6",star:"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",edit:"m4 16-1 5 5-1L20 8l-4-4z M13 7l4 4"
  };
  const h=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ic=(name,cl="icon")=>`<svg class="${cl}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.info}"/></svg>`;
  const attrs=obj=>Object.entries(obj).filter(([,v])=>v!==null && v!==undefined && v!==false).map(([k,v])=>v===true?` ${k}`:` ${k}="${h(v)}"`).join("");
  const btn=(label,action,opts={})=>`<button type="button" class="${opts.cl||"button secondary"}" data-act="${h(action)}"${attrs(opts.attr||{})}>${opts.icon?ic(opts.icon):""}${h(label)}${opts.end?ic(opts.end):""}</button>`;
  const link=(text,page,opt={})=>btn(text,"go",{cl:opt.cl||"text-btn",icon:opt.icon,end:opt.end,attr:{"data-page":page,"data-id":opt.id,"data-tab":opt.tab}});
  const opt=(value,label,selected)=>`<option value="${h(value)}"${value===selected?" selected":""}>${h(label)}</option>`;
  const options=(items,selected)=>items.map(x=>opt(x,x,selected)).join("");
  const field=(label,name,value="",type="text",extra={})=>`<label class="field"><span>${h(label)}</span><input${attrs({name,type,value,...extra})}></label>`;
  const areaField=(label,name,value="",extra={})=>`<label class="field"><span>${h(label)}</span><textarea${attrs({name,rows:3,...extra})}>${h(value)}</textarea></label>`;
  const select=(label,name,html,extra={})=>`<label class="field"><span>${h(label)}</span><select${attrs({name,...extra})}>${html}</select></label>`;
  const box=(icon,gold=false)=>`<span class="iconbox${gold?" gold":""}">${ic(icon)}</span>`;
  const badge=t=>`<span class="badge">${h(t)}</span>`;
  const stateCl=["sent","review","interview","accepted","rejected","withdrawn"];
  const state=t=>`<span class="state ${stateCl[[...IG.data.active,...IG.data.terminal].indexOf(t)]||""}">${h(t)}</span>`;
  const tag=t=>`<span class="flat-tag">${h(t)}</span>`;
  const notice=(t,warm=false)=>`<div class="notice${warm?" warm":""}">${ic("info")}<span>${h(t)}</span></div>`;
  const empty=(icon,title,description,action="")=>`<div class="empty">${box(icon)}<h3>${h(title)}</h3><p>${h(description)}</p>${action}</div>`;
  const head=(title,desc="",right="")=>`<div class="section-heading"><div><h2>${h(title)}</h2>${desc?`<p>${h(desc)}</p>`:""}</div>${right}</div>`;
  const brand=(dark=false)=>`<div class="brand${dark?" on-dark":""}"><span class="logo-mark">${ic("brand")}</span><span>InvestíGate <span class="institution">UPCH</span></span></div>`;
  const hero=(kicker,title,desc,action="")=>`<header class="hero"><div class="hero-copy"><span class="eyebrow rule gold-text">${h(kicker)}</span><h1>${h(title)}</h1><p>${h(desc)}</p>${action}</div><div class="hero-art" aria-hidden="true"><img src="assets/superficie.webp" alt=""></div></header>`;
  const metric=(icon,value,label,note="")=>`<div class="metric"><b>${h(value)}</b><span class="label">${h(label)}</span>${box(icon)}${note?`<small class="muted full">${h(note)}</small>`:""}</div>`;
  const meter=(pct,gold=false)=>`<div class="meter${gold?" gold":""}" aria-hidden="true"><i style="--pct:${Math.min(100,Math.max(0,Number(pct)||0))}%"></i></div>`;
  const facts=rows=>`<dl class="data-list">${rows.map(([k,val])=>`<div><dt>${h(k)}</dt><dd>${h(val||"No informado")}</dd></div>`).join("")}</dl>`;
  const submit=(label,icon="arrow")=>`<button class="button primary" type="submit">${h(label)} ${ic(icon)}</button>`;
  const errorBox='<div class="error" role="alert" data-error></div>';
  const back=()=>btn("Volver","back",{cl:"text-btn back-btn",icon:"back"});
  const navs={
    Aspirante:[["home","Inicio"],["catalog","Oportunidades"],["labs","Laboratorios"],["apps","Mis postulaciones"]],
    Investigador:[["home","Inicio"],["projects","Mis convocatorias"],["apps","Solicitudes"],["labs","Laboratorios"]],
    Administrador:[["home","Inicio"],["accounts","Cuentas"],["catalog","Oportunidades"],["labs","Laboratorios"]]
  };
  const U={s:IG.createState(),pages:{},r:{page:"access"},stack:[],index:0,authMode:"login",bots:new Map(),checks:null};
  U.user=()=>IG.current(U.s);
  U.bot=()=>{const id=U.s.currentId;if(!U.bots.has(id))U.bots.set(id,{open:false,mode:"",scroll:0});return U.bots.get(id);};
  Object.assign(U,{h,ic,attrs,btn,link,opt,options,field,areaField,select,box,badge,state,tag,notice,empty,head,brand,hero,metric,meter,facts,submit,errorBox,back,navs});
  U.toast=t=>{const el=document.querySelector("#toast");clearTimeout(U.timer);el.textContent=t;U.timer=setTimeout(()=>el.textContent="",3000);};
  U.showError=(el,msg)=>{const out=el?.querySelector("[data-error]");if(out){out.textContent=msg;out.scrollIntoView({block:"nearest"});}else U.toast(msg);};
  U.size=bytes=>bytes<1024?bytes+" B":bytes<1048576?Math.ceil(bytes/1024)+" KB":(bytes/1048576).toFixed(2)+" MB";
  U.tabs=(values,selected,action="tab")=>`<div class="page-tabs">${values.map(([id,label])=>btn(label,action,{cl:"page-tab"+(id===selected?" active":""),attr:{"data-tab":id,"aria-pressed":String(id===selected)}})).join("")}</div>`;
  U.pageTitle=(title,desc)=>`<header class="stack tight"><h1>${h(title)}</h1><p>${h(desc)}</p></header>`;
  IG.ui=U;
})();
