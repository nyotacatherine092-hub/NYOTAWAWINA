let commandes = [];

function ajouterCommande(plat) {
    commandes.push(plat);
    afficherCommande();
}

function afficherCommande() {
    const liste = document.getElementById('liste-commande');
    liste.innerHTML = ''; // Réinitialise la liste

    commandes.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `Plat + 1`;
        liste.appendChild(li);
    });
}

function validerCommande() {
    if (commandes.length === 0) {
        alert("⚠️ Vous n'avez sélectionné aucun plat !");
    } else {
        alert("✅ Merci pour votre commande ! Elle est en cours de préparation.");
        commandes = []; // Réinitialise après validation
        afficherCommande();
    }
}
