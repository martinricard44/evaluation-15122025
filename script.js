const produits = [
    { id: 1, nom: "Thé Vert Bio", prix: 12.99, image: "https://placehold.co/150?text=Thé+Vert+Bio" },
    { id: 2, nom: "Café Arabica", prix: 8.50, image: "https://placehold.co/150?text=Café+Arabica" },
    { id: 3, nom: "Infusion Menthe", prix: 5.00, image: "https://placehold.co/150?text=Infusion+Menthe" },
    { id: 4, nom: "Chocolat Chaud", prix: 15.00, image: "https://placehold.co/150?text=Chocolat+Chaud" }
];

let panier = [];

function afficherProduits() {
    const container = document.getElementById("produits-container");
    container.innerHTML = "";
    produits.forEach(produit => {
        const card = document.createElement("div");
        card.classList.add("produit-card");
        card.innerHTML = `
            <img src="${produit.image}" alt="${produit.nom}">
            <h3>${produit.nom}</h3>
            <p>Prix : ${produit.prix.toFixed(2)} €</p>
            <button data-id="${produit.id}">Ajouter au panier</button>
        `;
        container.appendChild(card);
    });
    container.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = parseInt(e.target.dataset.id);
            ajouterAuPanier(id);
        });
    });
}

function ajouterAuPanier(idProduit) {
    const produit = produits.find(p => p.id === idProduit);
    const itemPanier = panier.find(p => p.id === idProduit);
    if(itemPanier) {
        itemPanier.quantite += 1;
    } else {
        panier.push({ ...produit, quantite: 1 });
    }
    afficherPanier();
}

function retirerDuPanier(idProduit) {
    panier = panier.filter(item => item.id !== idProduit);
    afficherPanier();
}

function afficherPanier() {
    const panierListe = document.getElementById("panier-liste");
    panierListe.innerHTML = "";
    if(panier.length === 0) {
        panierListe.innerHTML = "<p>Votre panier est vide.</p>";
    } else {
        panier.forEach(item => {
            const ligne = document.createElement("div");
            ligne.classList.add("ligne-panier");
            ligne.innerHTML = `
                <span>${item.nom}</span>
                <span>${item.prix.toFixed(2)} €</span>
                <span>Quantité: ${item.quantite}</span>
                <span>Sous-total: ${(item.prix * item.quantite).toFixed(2)} €</span>
                <button class="btn-supprimer" data-id="${item.id}">❌</button>
            `;
            panierListe.appendChild(ligne);
        });
        panierListe.querySelectorAll(".btn-supprimer").forEach(btn => {
            btn.addEventListener("click", e => {
                const id = parseInt(e.target.dataset.id);
                retirerDuPanier(id);
            });
        });
    }
    calculerTotal();
}

function calculerTotal() {
    const total = panier.reduce((acc, item) => acc + item.prix * item.quantite, 0);
    document.getElementById("montant-total").textContent = total.toFixed(2);
}

function validerCommande() {
    const emailInput = document.getElementById("email-client");
    const messageFeedback = document.getElementById("message-feedback");
    const email = emailInput.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(panier.length === 0) {
        messageFeedback.textContent = "Votre panier est vide !";
        messageFeedback.style.color = "red";
        return;
    }
    if(!regexEmail.test(email)) {
        messageFeedback.textContent = "Email invalide !";
        messageFeedback.style.color = "red";
        return;
    }
    messageFeedback.textContent = "Commande validée avec succès !";
    messageFeedback.style.color = "green"; 
    panier = []; 
    afficherPanier(); 
    emailInput.value = ""; 
}

document.getElementById("btn-commander").addEventListener("click", validerCommande);
afficherProduits();
