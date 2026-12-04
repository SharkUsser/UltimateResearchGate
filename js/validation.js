"use strict";
(() => {
  const {demand}=IG;
  const clean = v=>String(v??"").trim();
  const email = v=>clean(v).toLowerCase();
  function validEmail(value){demand(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),"Escribe un correo electrónico válido.");}
  function uniqueEmail(s,value,except=null){validEmail(value);demand(!s.users.some(u=>u.email===value && u.id!==except),"Este correo ya tiene una cuenta en la sesión.");}
  function password(value,confirm){demand(typeof value==="string" && value.trim(),"Escribe una contraseña de prueba.");demand(value.length>=6,"Usa una contraseña de prueba de al menos 6 caracteres.");demand(confirm && value===confirm,"Las dos contraseñas deben coincidir.");}
  function cycle(value){const v=clean(value);demand(!v || (/^\d+$/.test(v) && +v>=1 && +v<=14),"El ciclo debe ser un número entero entre 1 y 14.");return v;}
  function cv(file){
    demand(typeof File!=="undefined" && file instanceof File,"Selecciona un archivo de prueba.");
    const types={pdf:["application/pdf"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"]};
    const ext=file.name.split(".").pop().toLowerCase();
    demand(types[ext] && (!file.type || file.type==="application/octet-stream" || types[ext].includes(file.type)),"El CV debe ser PDF, DOC o DOCX y su tipo debe coincidir con la extensión.");
    demand(file.size>0 && file.size<=10*1024*1024,"El CV debe tener contenido y pesar como máximo 10 MB.");return file;
  }
  function member(value,items,msg){demand(items.includes(value),msg);return value;}
  function isoDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+"T12:00:00");return !Number.isNaN(d.getTime()) && IG.dateKey(d)===value;}
  IG.valid={clean,email,validEmail,uniqueEmail,password,cycle,cv,member,isoDate};
})();
