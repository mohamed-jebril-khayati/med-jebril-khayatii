
// ===== Données : les unités de chaque catégorie =====
// "facteur" = combien vaut 1 unité dans l'unité de base
// (mètre pour la longueur, kilogramme pour la masse)
const categories = {
  longueur: {
    mm: { nom: "Millimètre", facteur: 0.001 },
    cm: { nom: "Centimètre", facteur: 0.01 },
    m: { nom: "Mètre", facteur: 1 },
    km: { nom: "Kilomètre", facteur: 1000 },
    mi: { nom: "Mille", facteur: 1609.344 }
  },
  masse: {
    g: { nom: "Gramme", facteur: 0.001 },
    kg: { nom: "Kilogramme", facteur: 1 },
    t: { nom: "Tonne", facteur: 1000 },
    lb: { nom: "Livre", facteur: 0.45359237 }
  },
  // Pour la température, on n'utilise pas de facteur (voir convertirTemperature)
  temperature: {
    "°C": { nom: "Celsius" },
    "°F": { nom: "Fahrenheit" },
    K: { nom: "Kelvin" }
  }
};

// ===== Sélection des éléments =====
const formulaire = document.querySelector("#convertisseur");
const selectCategorie = document.querySelector("#categorie");
const champValeur = document.querySelector("#valeur");
const selectDepart = document.querySelector("#unite-depart");
const selectArrivee = document.querySelector("#unite-arrivee");
const boutonInverser = document.querySelector("#btn-inverser");
const erreur = document.querySelector("#erreur");
const resultat = document.querySelector("#resultat");

// ===== Remplir les deux listes d'unités selon la catégorie =====
function remplirUnites() {
  const unites = categories[selectCategorie.value];

  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";

  for (const [symbole, unite] of Object.entries(unites)) {
    const option1 = document.createElement("option");
    option1.value = symbole;
    option1.textContent = unite.nom + " (" + symbole + ")";
    selectDepart.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = symbole;
    option2.textContent = unite.nom + " (" + symbole + ")";
    selectArrivee.appendChild(option2);
  }

  // Par défaut, l'unité d'arrivée est la deuxième de la liste
  selectArrivee.selectedIndex = 1;
}

// ===== Conversion de la température (en passant par les °C) =====
function convertirTemperature(valeur, depart, arrivee) {
  let celsius;
  if (depart === "°C") {
    celsius = valeur;
  } else if (depart === "°F") {
    celsius = (valeur - 32) * 5 / 9;
  } else {
    celsius = valeur - 273.15;
  }

  if (arrivee === "°C") {
    return celsius;
  } else if (arrivee === "°F") {
    return celsius * 9 / 5 + 32;
  } else {
    return celsius + 273.15;
  }
}

// ===== Calcul et affichage du résultat =====
function calculer() {
  // On accepte la virgule : 12,5 devient 12.5
  const texte = champValeur.value.trim().replace(",", ".");

  if (texte === "") {
    erreur.textContent = "Veuillez saisir une valeur.";
    resultat.textContent = "";
    return;
  }

  const valeur = Number(texte);

  if (Number.isNaN(valeur)) {
    erreur.textContent = "La valeur doit être un nombre (exemple : 12,5).";
    resultat.textContent = "";
    return;
  }

  erreur.textContent = "";

  const depart = selectDepart.value;
  const arrivee = selectArrivee.value;
  const unites = categories[selectCategorie.value];
  let valeurConvertie;

  if (selectCategorie.value === "temperature") {
    valeurConvertie = convertirTemperature(valeur, depart, arrivee);
  } else {
    // valeur -> unité de base -> unité d'arrivée
    const valeurEnBase = valeur * unites[depart].facteur;
    valeurConvertie = valeurEnBase / unites[arrivee].facteur;
  }

  // Arrondi à 4 décimales maximum, avec un affichage à la française
  const valeurAffichee = valeur.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
  const convertieAffichee = valeurConvertie.toLocaleString("fr-FR", { maximumFractionDigits: 4 });

  resultat.textContent = valeurAffichee + " " + depart + " = " + convertieAffichee + " " + arrivee;
}

// ===== Événements =====
// Le résultat se met à jour dès que l'utilisateur change quelque chose
champValeur.addEventListener("input", calculer);
selectDepart.addEventListener("change", calculer);
selectArrivee.addEventListener("change", calculer);

selectCategorie.addEventListener("change", function () {
  remplirUnites();
  // On recalcule seulement s'il y a déjà une valeur saisie
  if (champValeur.value.trim() !== "") {
    calculer();
  } else {
    erreur.textContent = "";
    resultat.textContent = "";
  }
});

// Bouton Inverser : on échange les deux unités
boutonInverser.addEventListener("click", function () {
  const ancienDepart = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = ancienDepart;

  if (champValeur.value.trim() !== "") {
    calculer();
  }
});

// La touche Entrée ne doit pas recharger la page
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  calculer();
});

// ===== Démarrage =====
remplirUnites();
