"use strict";
(() => {
  const A=IG;
  function audit(s){
    const rows=[], check=(name,ok,detail)=>rows.push({name,ok:!!ok,detail});
    const distinct=values=>new Set(values).size===values.length;
    const admins=s.users.filter(u=>u.role==="Administrador");
    check("Administrador único",admins.length===1 && admins[0].id==="admin",admins.length+" cuentas con rol Administrador.");
    check("Correos e identificadores únicos",distinct(s.users.map(u=>A.valid.email(u.email))) && distinct(s.users.map(u=>u.id)),"Cuentas examinadas: "+s.users.length+".");
    check("Roles y adscripciones",s.users.every(u=>["Administrador","Aspirante","Investigador"].includes(u.role) && (u.role!=="Investigador"||A.lab(u.labId))),"Cada investigador debe referenciar un laboratorio existente.");
    check("Una solicitud por aspirante y convocatoria",distinct(s.apps.map(a=>JSON.stringify([a.userId,a.callId]))) && distinct(s.apps.map(a=>a.id)),s.apps.length+" solicitudes examinadas.");
    const badRefs=s.apps.filter(a=>{const p=A.project(s,a.projectId);return !s.users.some(u=>u.id===a.userId && u.role==="Aspirante") || !p || !a.snapshot || !a.candidate || a.labId!==p.labId || p.callId!==a.callId;});
    check("Referencias de solicitudes",!badRefs.length,"Solicitudes sin referencias válidas: "+(badRefs.map(x=>x.id).join(", ")||"ninguna")+".");
    const badFlow=s.apps.filter(a=>{const hist=a.history;if(!Array.isArray(hist)||!hist.length||hist[0]?.status!=="Enviada"||hist.at(-1)?.status!==a.status)return true;
      return hist.some((e,i)=>{if(!e)return true;const actor=s.users.find(x=>x.id===e.actorId),candidate=["Enviada","Retirada"].includes(e.status);
        return !actor || actor.role!==e.role || !Number.isFinite(e.at) || (candidate?actor.id!==a.userId:actor.role!=="Investigador"||actor.labId!==a.labId) || (i>0 && (!A.applications.allowed(hist[i-1]?.status,e.status) || e.at<hist[i-1].at)) || (e.reason && (e.status!=="Retirada" || !A.data.reasons.includes(e.reason)));});
    });
    check("Transiciones, responsables y cronología",!badFlow.length,"Solicitudes con cronología inválida: "+(badFlow.map(x=>x.id).join(", ")||"ninguna")+".");
    const badSeats=s.projects.filter(p=>!Number.isInteger(p.seats)||p.seats<1||A.accepted(s,p)>p.seats);
    check("Límites de vacantes",!badSeats.length,"Convocatorias con cupos inconsistentes: "+(badSeats.map(x=>x.title).join(", ")||"ninguna")+".");
    const states=[...A.data.active,...A.data.terminal],nums=states.map(k=>s.apps.filter(a=>a.status===k).length);
    check("Recuento por estado",nums.reduce((a,b)=>a+b,0)===s.apps.length,states.map((k,i)=>k+" "+nums[i]).join(" · "));
    const invalidCV=s.apps.filter(a=>(a.snapshot?.cvRequired && !a.cv) || (a.cv && !(a.cv instanceof File)));
    check("CV asociado al envío",!invalidCV.length,"Solicitudes con adjunto inconsistente: "+invalidCV.length+".");
    const users=s.users.filter(u=>u.role==="Aspirante");
    const leak=users.flatMap(u=>A.recommendations(s,u).filter(x=>A.myApp(s,u.id,x.project)));
    const wd=s.apps.filter(a=>a.status==="Retirada");
    check("Retiros y recomendaciones sincronizados",!leak.length && wd.every(a=>!A.active(a) && A.myApp(s,a.userId,{callId:a.callId})?.status==="Retirada"),wd.length+" retiradas · "+leak.length+" sugerencias ya postuladas.");
    const important=["Entrevista","Aceptada","Rechazada"];
    const validNotes=distinct(s.notes.map(n=>n.key)) && s.notes.every(n=>{const a=s.apps.find(x=>x.id===n.appId),u=s.users.find(x=>x.id===n.userId);return !!a && !!u && (n.kind==="Cupo completo"?u.role==="Investigador" && u.labId===a.labId && Array.isArray(a.history) && a.history.some(e=>e?.status==="Aceptada"):u.id===a.userId && important.includes(n.kind) && Array.isArray(a.history) && a.history.some(e=>e?.status===n.kind));}) && s.apps.every(a=>Array.isArray(a.history) && a.history.filter(e=>important.includes(e?.status)).every(e=>s.notes.some(n=>n.appId===a.id && n.userId===a.userId && n.kind===e.status)));
    check("Avisos importantes y destinatarios",validNotes,s.notes.length+" avisos registrados.");
    return rows;
  }
  function run(){
    const rows=[];
    const equal=(a,b)=>{if(!Object.is(a,b))throw Error("Se esperaba "+b+" y se obtuvo "+a+".");};
    const ok=(v,m)=>{if(!v)throw Error(m);};
    const fails=(f,text)=>{try{f();}catch(e){if(!text||e.message.includes(text))return;throw e;}throw Error("Se esperaba un rechazo de la operación.");};
    const test=(name,fn)=>{try{const msg=fn();rows.push({name,ok:true,detail:msg||"Resultado esperado verificado."});}catch(e){rows.push({name,ok:false,detail:e.message});}};
    const demo=(role,name="Persona",labId="ia")=>({name,email:name.replace(/\s/g,"").toLowerCase()+"@prueba.local",password:"prueba",confirm:"prueba",role,labId,career:"Biología"});
    function user(s,role,name,lab){A.accounts.logout(s);const v=demo(role,name,lab);const u=A.accounts.create(s,v);A.accounts.login(s,u.email,v.password);return u;}
    function enter(s,u){A.accounts.logout(s);A.accounts.login(s,u.email,u.password);}
    const pdf=(name="cv.pdf")=>new File(["Documento de práctica"],name,{type:"application/pdf"});
    function candidate(s,name="Ana"){const u=user(s,"Aspirante",name);A.profile.setCV(s,pdf());return u;}
    function scenario(){const s=A.createState(),u=candidate(s),a=A.applications.apply(s,"p1"),r=user(s,"Investigador","Rita");return {s,u,a,r};}
    const fitProfile=()=>({id:"u",interests:["Inteligencia Artificial"],primary:"Inteligencia Artificial",skills:["Python","Estadística"],hours:"6–11",days:["Martes"]});
    const calc=(p={},u={},hist=[])=>A.compatibility({...A.createState().projects[0],...p},{...fitProfile(),...u},hist);
    test("T01 · Arranque limpio e independiente",()=>{const s=A.createState();equal(s.users.length,1);equal(s.apps.length,0);equal(s.notes.length,0);equal(s.projects.length,4);equal(A.data.labs.length,8);ok(s.projects.every(p=>p.demo),"Falta identificar una demo.");candidate(s);equal(A.createState().users.length,1);equal(A.createState().currentId,null);});
    test("T02 · Registro, confirmación y correo único",()=>{const s=A.createState(),v=demo("Aspirante");fails(()=>A.accounts.create(s,{...v,confirm:"z"}),"coincidir");fails(()=>A.accounts.create(s,{...v,password:"",confirm:""}));const u=A.accounts.create(s,v);fails(()=>A.accounts.create(s,{...v,email:v.email.toUpperCase()}),"correo");fails(()=>A.accounts.login(s,v.email,"x"));equal(A.accounts.login(s,v.email,"prueba").id,u.id);});
    test("T03 · Roles separados y administrador único",()=>{const s=A.createState();fails(()=>A.accounts.create(s,demo("Administrador")));fails(()=>A.accounts.create(s,demo("Investigador","SinLab","xx")));enter(s,s.users[0]);fails(()=>A.accounts.create(s,demo("Administrador"),"admin"));const r=A.accounts.create(s,demo("Investigador","Rita"),"admin");equal(r.labId,"ia");equal(s.currentId,"admin");equal(s.users.length,2);enter(s,r);fails(()=>A.accounts.create(s,demo("Aspirante"),"admin"));});
    test("T04 · Perfil, selección única y disponibilidad inicial",()=>{const s=A.createState(),u=candidate(s);equal(u.hours,"");equal(u.days.length,0);A.profile.save(s,{name:"Ana",email:u.email,career:"Biología",cycle:"6",country:"Perú",bio:"Datos y ciencia."});A.profile.setSelection(s,"skills","R",true);A.profile.setSelection(s,"skills","R",true);equal(u.skills.length,1);A.profile.setSelection(s,"interests","Genómica",true);equal(u.primary,"Genómica");A.profile.hours(s,"6–11");A.profile.day(s,"Martes");equal(A.profile.completion(u).percent,100);A.profile.setSelection(s,"interests","Genómica",false);equal(u.primary,"");});
    test("T05 · Archivos inválidos y reemplazo atómico",()=>{const s=A.createState(),u=candidate(s),old=u.cv;fails(()=>A.profile.setCV(s,new File(["x"],"x.txt",{type:"text/plain"})));fails(()=>A.profile.setCV(s,new File([],"x.pdf")));fails(()=>A.profile.setCV(s,new File([new Uint8Array(10485761)],"x.pdf")));equal(u.cv,old);A.profile.setCV(s,new File(["x"],"cv.docx",{type:""}));equal(u.cv.name,"cv.docx");});
    test("T06 · Sin historial, 84 % y cobertura 90 %",()=>{const f=calc();equal(f.score,84);equal(f.coverage,90);equal(f.factors[4].value,null);});
    test("T07 · Con historial relacionado 1/2, 81 %",()=>{const f=calc({},{},[{userId:"u",snapshot:{area:"Inteligencia Artificial",line:"X"}},{userId:"u",snapshot:{area:"Genómica",line:"Y"}},{userId:"otra",snapshot:{area:"Genómica",line:"Y"}}]);equal(f.score,81);equal(f.coverage,100);});
    test("T08 · Sin horas ni días, 88 % provisional",()=>{const f=calc({},{hours:"",days:[]});equal(f.score,88);equal(f.coverage,55);equal(f.provisional,true);});
    test("T09 · Perfil insuficiente, sin división por cero",()=>{const f=calc({skills:[],minHours:null,onsite:[]},{interests:[],primary:"",skills:[],hours:"",days:[]});equal(f.score,null);equal(f.coverage,0);});
    test("T10 · Días, horas, etiqueta secundaria y rango abierto",()=>{const f=calc({minHours:20},{interests:["Ciencia de Datos"],primary:"Ciencia de Datos",hours:"17+"});equal(f.factors[0].value,.6);equal(f.factors[2].value,.85);equal(f.factors[3].value,.5);equal(calc({mode:"Remota"},{days:[]}).factors[3].value,1);equal(calc({onsite:[]}).factors[3].value,null);equal(calc({skills:[]}).factors[1].value,null);});
    test("T11 · Afinidad parcial y requisitos verificables",()=>{const s=A.createState(),u=user(s,"Aspirante","Eva");u.interests=["Ecología"];u.primary="Ecología";u.skills=["Microscopía"];fails(()=>A.applications.apply(s,"p1"),"CV");A.profile.setCV(s,pdf());equal(A.compatibility(s.projects[0],u).score,0);equal(A.applications.apply(s,"p1").status,"Enviada");});
    test("T12 · Envío único, metadatos y File del momento",()=>{const {s,u,a}=scenario();enter(s,u);fails(()=>A.applications.apply(s,"p1"),"Ya registraste");const file=u.cv;A.profile.setCV(s,null);s.projects[0].title="Título editado";equal(a.cv,file);ok(a.snapshot.title!==s.projects[0].title,"La ficha histórica cambió.");equal(a.history.length,1);equal(s.notes.length,0);});
    test("T13 · Retiro terminal, sin duplicación ni recomendación",()=>{const {s,u,a}=scenario();enter(s,u);fails(()=>A.applications.transition(s,a.id,"Retirada","Otros"));A.applications.transition(s,a.id,"Retirada",A.data.reasons[0]);equal(a.history.at(-1).reason,A.data.reasons[0]);fails(()=>A.applications.transition(s,a.id,"Retirada"));fails(()=>A.applications.apply(s,"p1"));ok(!A.recommendations(s,u).some(x=>x.project.id==="p1"),"La retirada reapareció.");equal(s.notes.length,0);});
    test("T14 · Revisión, entrevista, aceptación y avisos",()=>{const {s,u,a}=scenario();fails(()=>A.applications.transition(s,a.id,"Aceptada"));A.applications.transition(s,a.id,"En revisión");equal(s.notes.length,0);A.applications.transition(s,a.id,"Entrevista");A.applications.transition(s,a.id,"Aceptada");fails(()=>A.applications.transition(s,a.id,"Rechazada"));enter(s,u);equal(A.notifications.list(s).length,2);equal(A.notifications.list(s)[0].kind,"Aceptada");A.notifications.readAll(s);equal(A.notifications.list(s,"No leídas").length,0);equal(A.notifications.list(s,"Importantes").length,2);equal(u.role,"Aspirante");});
    test("T15 · Rechazo desde cada etapa activa",()=>{for(const level of [0,1,2]){const {s,a}=scenario();for(const stage of ["En revisión","Entrevista"].slice(0,level))A.applications.transition(s,a.id,stage);A.applications.transition(s,a.id,"Rechazada");equal(a.history.at(-1).status,"Rechazada");equal(s.notes[0].kind,"Rechazada");fails(()=>A.applications.transition(s,a.id,"Aceptada"));}});
    test("T16 · Cupo compartido, doble clic y aviso al laboratorio",()=>{const {s,a,r}=scenario();s.projects[0].seats=1;candidate(s,"Bea");const b=A.applications.apply(s,"p1");enter(s,r);for(const x of [a,b]){A.applications.transition(s,x.id,"En revisión");A.applications.transition(s,x.id,"Entrevista");}A.applications.transition(s,a.id,"Aceptada");fails(()=>A.applications.transition(s,b.id,"Aceptada"),"vacantes");fails(()=>A.applications.transition(s,a.id,"Aceptada"));equal(b.history.length,3);equal(A.accepted(s,s.projects[0]),1);equal(A.notifications.list(s)[0].kind,"Cupo completo");});
    test("T17 · Aislamiento entre aspirantes y laboratorios",()=>{const {s,a}=scenario();user(s,"Investigador","Otro","ibme");equal(A.applications.visible(s).length,0);fails(()=>A.applications.transition(s,a.id,"En revisión"),"laboratorio");fails(()=>A.applications.getVisible(s,a.id));user(s,"Aspirante","OtroA");fails(()=>A.applications.transition(s,a.id,"Retirada"));equal(A.notifications.list(s).length,0);});
    test("T18 · Filtros combinados y cierre por fecha civil",()=>{const s=A.createState(),p=s.projects[0];equal(A.catalog.filter(s,{area:p.area,line:p.line,q:"IMAGENES"}).length,1);equal(A.catalog.filter(s,{area:"Genómica",line:p.line}).length,0);equal(A.remaining({closes:"2028-03-01"},"2028-02-28"),2);ok(A.open(s,p,p.closes),"El día de cierre debe ser inclusivo.");ok(!A.open(s,p,"2100-01-01"),"Una convocatoria vencida sigue abierta.");});
    test("T19 · Publicación y edición recalculan afinidad",()=>{const s=A.createState(),r=user(s,"Investigador","Editora"),p=s.projects[0];const newP=A.catalog.save(s,{...p,title:"Estudio de prueba",seats:1});equal(newP.labId,r.labId);const before=calc().score;A.catalog.save(s,{...p,minHours:30,maxHours:40},p.id);ok(A.compatibility(p,fitProfile()).score<before,"Se esperaba una afinidad menor.");fails(()=>A.catalog.save(s,{...p,seats:0},p.id));equal(p.seats,3);});
    test("T20 · Ruta y sincronización del historial",()=>{const {s,u,a}=scenario();enter(s,u);equal(A.profile.route(s,u)[4][1],true);equal(A.profile.route(s,u)[5][1],false);u.tracked=true;A.applications.transition(s,a.id,"Retirada");equal(A.profile.route(s,u)[4][2],"0 activas · 1 finalizadas.");equal(A.profile.route(s,u)[5][1],true);});
    test("T21 · Auditoría detecta inconsistencias reales",()=>{const {s,a}=scenario();ok(audit(s).every(r=>r.ok),"El estado base no pasó.");s.apps.push({...a,id:"duplicada"});s.users.push({...s.users[0],id:"extra"});s.apps[0].history[0].status="Aceptada";s.projects[0].seats=0;ok(audit(s).filter(r=>!r.ok).length>=5,"Los fallos introducidos no fueron detectados.");});
    test("T22 · Búsqueda en un catálogo de 120 convocatorias",()=>{
      const s=A.createState(),p=s.projects[0];s.projects=Array.from({length:120},(_,i)=>({...p,id:"p-"+i,callId:"c-"+i,title:"Grupo "+i,area:i%2?"Genómica":"Biomedicina",line:i%3?"Línea A":"Línea B"}));
      equal(A.catalog.filter(s,{area:"Genómica",line:"Línea B"}).length,20);
      equal(A.catalog.filter(s,{q:"GRUPO 119",area:"Genómica"}).length,1);
    });
    test("T23 · Archivo Word y límite exacto de 10 MB",()=>{
      const s=A.createState(),u=candidate(s),old=u.cv;
      fails(()=>A.profile.setCV(s,new File(["x"],"cv.pdf",{type:"text/plain"})));equal(u.cv,old);
      const doc=new File([new Uint8Array(10*1024*1024)],"cv.doc",{type:"application/msword"});A.profile.setCV(s,doc);equal(u.cv,doc);
    });
    test("T24 · Sin coincidencia, sin requisito horario y sin referencia de área",()=>{
      const f=calc({minHours:null,area:"",line:"",tags:[]},{skills:["Microscopía"]},[{userId:"u",snapshot:{area:"Genómica",line:"X"}}]);
      equal(f.factors[0].value,null);equal(f.factors[1].value,0);equal(f.factors[2].value,null);equal(f.factors[4].value,null);
      equal(f.coverage,35);equal(calc({},{interests:["Ciencia de Datos","Machine Learning"],primary:"Ciencia de Datos"}).factors[0].value,.6);
    });
    return rows;
  }
  IG.tests={audit,run};
})();
