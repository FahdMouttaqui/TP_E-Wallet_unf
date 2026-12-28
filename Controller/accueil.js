// ILISI Wallet - page d'accueil

const user= JSON.parse(sessionStorage.getItem("clientcourant"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire=document.querySelector("#titulaire"); 
titulaire.textContent=user.nom+ " " + user.prenom;
