
const user = JSON.parse(sessionStorage.getItem("clientcourant"));

if (!user) {
    window.location.href = "index.html";
} else {
    // Récupération des éléments HTML
    const titulaire = document.querySelector("#titulaire");
    const avatar = document.querySelector(".avatar");

    // Afficher le nom complet
    titulaire.textContent = user.nom + " " + user.prenom;

    // Afficher la première lettre du nom
    avatar.textContent = user.nom.charAt(0).toUpperCase();
}
