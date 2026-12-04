"use strict";
(() => {
  const {demand,valid:v}=IG;
  function createAccount(s,input,origin="public"){
    if(origin==="admin")IG.requireRole(s,"Administrador");
    else demand(origin==="public" && !s.currentId,"Cierra la sesión para usar el registro público.");
    const role=v.member(input.role,["Aspirante","Investigador"],"Solo se pueden crear cuentas de Aspirante o Investigador.");
    const name=v.clean(input.name),email=v.email(input.email);
    demand(name,"Escribe el nombre completo.");v.uniqueEmail(s,email);v.password(input.password,input.confirm);
    const labId=role==="Investigador"?v.clean(input.labId):"",position=role==="Investigador"?v.clean(input.position):"";
    if(role==="Investigador")demand(IG.lab(labId),"Selecciona el laboratorio de adscripción.");
    const career=role==="Aspirante"?v.clean(input.career):"",cycle=role==="Aspirante"?v.cycle(input.cycle):"";
    if(origin==="public" && role==="Aspirante")demand(career,"Indica tu carrera para crear la cuenta de aspirante.");
    const account={id:IG.id(s,"u"),name,email,password:input.password,role,labId,position,created:Date.now(),
      career,cycle,bio:"",country:"",interests:[],primary:"",skills:[],hours:"",days:[],cv:null,visited:false,tracked:false};
    s.users.push(account);return account;
  }
  function login(s,mail,password){
    demand(!s.currentId,"Ya hay una cuenta abierta en esta pestaña.");
    demand(v.clean(mail),"Escribe el correo de tu cuenta de prueba.");demand(password,"Escribe tu contraseña.");
    const u=s.users.find(x=>x.email===v.email(mail) && x.password===password);
    demand(u,"El correo o la contraseña no coinciden con una cuenta de esta sesión.");s.currentId=u.id;return u;
  }
  function logout(s){s.currentId=null;}
  IG.accounts={create:createAccount,login,logout};
})();
