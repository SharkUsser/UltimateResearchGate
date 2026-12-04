"use strict";
(() => {
  function dateKey(date = new Date()) {
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
  }
  function offsetDate(date, days) { const result = new Date(date); result.setDate(result.getDate()+days); return dateKey(result); }
  function dayIndex(key) { const [y,m,d] = key.split("-").map(Number); return Date.UTC(y,m-1,d)/86400000; }
  function remaining(project, today = dateKey()) { return dayIndex(project.closes)-dayIndex(today); }
  function formatDate(value, time = false) {
    const d = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value+"T12:00:00") : new Date(value);
    return new Intl.DateTimeFormat("es-PE",{day:"numeric",month:"short",year:"numeric",...(time ? {hour:"2-digit",minute:"2-digit"} : {})}).format(d);
  }
  function createState(at = new Date()) {
    const admin = {id:"admin",name:"Administración interna",email:"admin@investigate.local",password:"AdminDemo2026!",role:"Administrador",created:at.getTime(),labId:"",position:""};
    const projects = IG.data.samples.map(({offset,...p})=>({...p,skills:[...p.skills],tags:[...p.tags],onsite:[...p.onsite],virtual:[...p.virtual],callId:"conv-"+p.id,opens:dateKey(at),closes:offsetDate(at,offset),demo:true}));
    return {users:[admin],projects,apps:[],notes:[],currentId:null,sequence:0};
  }
  const id = (s,prefix)=>prefix+"-"+(++s.sequence);
  const current = s=>s.users.find(u=>u.id===s.currentId);
  const lab = id=>IG.data.labs.find(x=>x.id===id);
  const project = (s,id)=>s.projects.find(x=>x.id===id);
  const norm = value=>String(value??"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const byUser = (s,id)=>s.apps.filter(a=>a.userId===id);
  const active = a=>IG.data.active.includes(a.status);
  const myApp = (s,uid,p)=>s.apps.find(a=>a.userId===uid && a.callId===p.callId);
  const accepted = (s,p)=>s.apps.filter(a=>a.callId===p.callId && a.status==="Aceptada").length;
  const free = (s,p)=>Math.max(0,p.seats-accepted(s,p));
  const open = (s,p,today=dateKey())=>p.opens<=today && p.closes>=today && free(s,p)>0;
  function demand(test,msg){ if(!test) throw new Error(msg); }
  function requireRole(s,role) {const u=current(s); demand(u?.role===role,"Tu rol no permite esta acción.");return u;}
  function ownLab(s,p){const u=requireRole(s,"Investigador");demand(p && u.labId===p.labId,"Esta convocatoria pertenece a otro laboratorio.");return u;}
  Object.assign(IG,{dateKey,offsetDate,dayIndex,remaining,formatDate,createState,id,current,lab,project,norm,byUser,active,myApp,accepted,free,open,demand,requireRole,ownLab});
})();
