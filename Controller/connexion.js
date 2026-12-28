// ILISI Wallet - page de connexion

import { verifier } from "../Model/data.js";


let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 




btn_connexion.addEventListener("click",callback); 
function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  let client=verifier(email,mdp);
  if(client){
    sessionStorage.setItem("client",JSON.stringify(client));
    window.location.href="accueil.html";
  }else{
    document.querySelector("#message_erreur").textContent="Email ou mot de pass incorrect";
    
  }
}

