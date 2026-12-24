
// ===== Données du jeu =====
const choixPossibles = ["pierre", "feuille", "ciseaux"];
const POINTS_POUR_GAGNER = 5;

let scoreJoueur = 0;
let scoreOrdi = 0;
let numeroManche = 0;

// ===== Sélection des éléments =====
const boutonsChoix = document.querySelectorAll(".btn-choix");
const afficheScoreJoueur = document.querySelector("#score-joueur");
const afficheScoreOrdi = document.querySelector("#score-ordi");
const afficheChoixOrdi = document.querySelector("#choix-ordi");
const afficheResultat = document.querySelector("#resultat");
const boutonRejouer = document.querySelector("#btn-rejouer");
const historique = document.querySelector("#historique");

// ===== Choix aléatoire de l'ordinateur =====
function choisirOrdinateur() {
  const indice = Math.floor(Math.random() * choixPossibles.length);
  return choixPossibles[indice];
}

// ===== Détermine le résultat d'une manche =====
// Renvoie "gagne", "perdu" ou "egalite" (du point de vue du joueur)
function comparer(joueur, ordi) {
  if (joueur === ordi) {
    return "egalite";
  }

  if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    return "gagne";
  }

  return "perdu";
}

// ===== Ajoute une ligne dans l'historique =====
function ajouterHistorique(joueur, ordi, resultat) {
  const li = document.createElement("li");
  const texte = { gagne: "gagné", perdu: "perdu", egalite: "égalité" };

  li.textContent =
    "Manche " +
    numeroManche +
    " : " +
    joueur +
    " contre " +
    ordi +
    " → " +
    texte[resultat];

  // La manche la plus récente s'affiche en haut
  historique.prepend(li);
}

// ===== Une manche =====
function jouer(choixJoueur) {
  const choixOrdi = choisirOrdinateur();
  const resultat = comparer(choixJoueur, choixOrdi);

  numeroManche++;

  afficheChoixOrdi.textContent = "L'ordinateur a choisi : " + choixOrdi + ".";
  afficheResultat.className = "resultat";

  if (resultat === "gagne") {
    scoreJoueur++;
    afficheResultat.textContent = "Gagné !";
    afficheResultat.classList.add("gagne");
  } else if (resultat === "perdu") {
    scoreOrdi++;
    afficheResultat.textContent = "Perdu !";
    afficheResultat.classList.add("perdu");
  } else {
    afficheResultat.textContent = "Égalité.";
  }

  afficheScoreJoueur.textContent = scoreJoueur;
  afficheScoreOrdi.textContent = scoreOrdi;
  ajouterHistorique(choixJoueur, choixOrdi, resultat);

  verifierFinPartie();
}

// ===== Fin de partie : premier à 5 points =====
function verifierFinPartie() {
  if (scoreJoueur === POINTS_POUR_GAGNER || scoreOrdi === POINTS_POUR_GAGNER) {
    if (scoreJoueur === POINTS_POUR_GAGNER) {
      afficheResultat.textContent = "Bravo, tu as gagné la partie !";
      afficheResultat.className = "resultat gagne";
    } else {
      afficheResultat.textContent = "L'ordinateur a gagné la partie.";
      afficheResultat.className = "resultat perdu";
    }

    // On bloque les boutons jusqu'à « Rejouer »
    boutonsChoix.forEach(function (bouton) {
      bouton.disabled = true;
    });
  }
}

// ===== Réinitialisation =====
function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  numeroManche = 0;

  afficheScoreJoueur.textContent = 0;
  afficheScoreOrdi.textContent = 0;
  afficheChoixOrdi.textContent = "";
  afficheResultat.textContent = "";
  afficheResultat.className = "resultat";
  historique.innerHTML = "";

  boutonsChoix.forEach(function (bouton) {
    bouton.disabled = false;
  });
}

// ===== Événements =====
boutonsChoix.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
});

boutonRejouer.addEventListener("click", reinitialiser);
