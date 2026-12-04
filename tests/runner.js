"use strict";
(() => {
  const widths=[1440,1024,768,390],screen=document.getElementById("frame-clip"),reports=document.getElementById("reports"),summary=document.getElementById("summary"),run=document.getElementById("run");
  let frame=null,index=0,phase="",group=null,timer,pass=0,fail=0,nonce="";
  function newGroup(title){
    const item=document.createElement("details");item.className="panel suite";const caption=document.createElement("summary");caption.textContent=title;item.append(caption);const list=document.createElement("ol");item.append(list);reports.append(item);return {item,caption,list,title,pass:0,total:0};
  }
  function record(group,r){
    const li=document.createElement("li");li.textContent=r.name+" — "+(r.ok?"Correcto. ":"Error. ")+r.detail;group.list.append(li);group.total++;if(r.ok){pass++;group.pass++;}else{fail++;group.item.open=true;}
    group.caption.textContent=group.title+" · "+group.pass+"/"+group.total;
  }
  function units(){const g=newGroup("Reglas y casos de borde");for(const r of IG.tests.run())record(g,r);}
  function fit(){if(frame)frame.style.transform="scale("+Math.min(screen.clientWidth/widths[index],screen.clientHeight/820,1)+")";}
  function timed(){clearTimeout(timer);timer=setTimeout(()=>{record(group,{name:"Ejecución",ok:false,detail:"El recorrido no respondió en el tiempo previsto."});next();},30000);}
  function next(){
    clearTimeout(timer);if(frame){frame.remove();frame=null;}
    if(index>=widths.length-1){document.getElementById("frame-area").hidden=true;run.disabled=false;summary.textContent=`Finalizado. ${pass} comprobaciones correctas de ${pass+fail}. Errores: ${fail}.`;return;}
    index++;startFrame();
  }
  function startFrame(){
    phase="main";nonce=Math.random().toString(36).slice(2);group=newGroup("Interfaz a "+widths[index]+" px");
    summary.textContent="En ejecución · "+widths[index]+" px";document.getElementById("frame-title").textContent="Recorrido de interfaz a "+widths[index]+" px";
    frame=document.createElement("iframe");frame.title="Aplicación aislada de prueba";frame.style.width=widths[index]+"px";frame.src="interfaz.html?ensayo="+nonce;screen.append(frame);fit();timed();
  }
  window.addEventListener("message",e=>{
    if(!frame || e.source!==frame.contentWindow || e.data?.ensayo!==nonce)return;
    const m=e.data;timed();
    if(m.type==="ready"){frame.contentWindow.postMessage({ensayo:nonce,phase},"*");}
    if(m.type==="result")record(group,m.row);
    if(m.type==="reload"){phase="reload";frame.contentWindow.postMessage({ensayo:nonce,phase:"do-reload"},"*");}
    if(m.type==="done")next();
  });
  run.addEventListener("click",()=>{reports.replaceChildren();pass=0;fail=0;index=0;run.disabled=true;units();document.getElementById("frame-area").hidden=false;startFrame();});
  window.addEventListener("resize",fit);units();summary.textContent=pass+" de "+(pass+fail)+" casos de reglas correctos. Ejecuta todas las pruebas para revisar también la interfaz.";
})();
