"use strict";
(() => {
  const titles={Entrevista:"Te convocaron a una entrevista",Aceptada:"Aceptaron tu postulación",Rechazada:"Tu postulación ha finalizado","Cupo completo":"Se cubrieron todas las vacantes"};
  function add(s,userId,a,kind){
    const key=[userId,a.id,kind].join("|");if(s.notes.some(n=>n.key===key))return;
    s.notes.unshift({id:IG.id(s,"n"),key,userId,appId:a.id,kind,title:titles[kind],text:a.snapshot.title,important:true,read:false,at:Date.now()});
  }
  function list(s,filter="Todas"){
    return s.notes.filter(n=>n.userId===s.currentId && (filter!=="No leídas" || !n.read) && (filter!=="Importantes" || n.important));
  }
  function read(s,id){const n=list(s).find(x=>x.id===id);IG.demand(n,"No se encontró la notificación en tu cuenta.");n.read=true;return n;}
  function readAll(s){for(const n of list(s))n.read=true;}
  IG.notifications={add,list,read,readAll};
})();
