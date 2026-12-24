
// ===== Sélection des éléments =====
const dateJour = document.querySelector("#date-jour");
const heureActuelle = document.querySelector("#heure-actuelle");
const semaine = document.querySelector("#semaine");
const formulaire = document.querySelector("#formulaire");
const champTache = document.querySelector("#champ-tache");
const champHeure = document.querySelector("#champ-heure");
const erreur = document.querySelector("#erreur");
const listeTaches = document.querySelector("#liste-taches");
const compteur = document.querySelector("#compteur");
const boutonsFiltres = document.querySelectorAll(".filtre");

// ===== Données =====
// Chaque tâche : { id, texte, heure, date, terminee }
let taches = [];
let filtreActuel = "toutes";

// Transforme une date en texte "2026-12-18" (sert à retrouver les tâches d'un jour)
function cleDate(date) {
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + mois + "-" + jour;
}

// Le jour choisi au départ est aujourd'hui
let jourChoisi = cleDate(new Date());

// ===== localStorage =====
function sauvegarder() {
  localStorage.setItem("taches-agenda", JSON.stringify(taches));
}

function charger() {
  const texte = localStorage.getItem("taches-agenda");
  if (texte !== null) {
    taches = JSON.parse(texte);
  }
}

// ===== Date et heure en direct =====
function afficherHorloge() {
  const maintenant = new Date();
  dateJour.textContent = maintenant.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  heureActuelle.textContent = maintenant.toLocaleTimeString("fr-FR");
}

// ===== Semaine (du dimanche au samedi) =====
const lettresJours = ["d", "l", "m", "m", "j", "v", "s"];

function afficherSemaine() {
  semaine.innerHTML = "";

  const aujourdhui = new Date();
  const debut = new Date();
  debut.setDate(aujourdhui.getDate() - aujourdhui.getDay()); // retour au dimanche

  for (let i = 0; i < 7; i++) {
    const jour = new Date(debut);
    jour.setDate(debut.getDate() + i);

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "jour";
    bouton.setAttribute("aria-label", jour.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }));

    const lettre = document.createElement("span");
    lettre.textContent = lettresJours[i];

    const numero = document.createElement("span");
    numero.className = "numero";
    numero.textContent = jour.getDate();

    bouton.appendChild(lettre);
    bouton.appendChild(numero);

    if (cleDate(jour) === jourChoisi) {
      bouton.classList.add("choisi");
      bouton.setAttribute("aria-pressed", "true");
    } else {
      bouton.setAttribute("aria-pressed", "false");
    }

    // Un clic sur un jour change le jour affiché
    bouton.addEventListener("click", function () {
      jourChoisi = cleDate(jour);
      afficherSemaine();
      afficher();
    });

    semaine.appendChild(bouton);
  }
}

// ===== Affichage de la liste =====
function afficher() {
  listeTaches.innerHTML = "";

  // 1. Tâches du jour choisi, selon le filtre
  const tachesDuJour = taches.filter(function (tache) {
    if (tache.date !== jourChoisi) {
      return false;
    }
    if (filtreActuel === "actives") {
      return !tache.terminee;
    }
    if (filtreActuel === "terminees") {
      return tache.terminee;
    }
    return true;
  });

  // 2. Tri par heure (les tâches sans heure vont à la fin)
  const triees = tachesDuJour.toSorted(function (a, b) {
    const heureA = a.heure || "99:99";
    const heureB = b.heure || "99:99";
    return heureA.localeCompare(heureB);
  });

  if (triees.length === 0) {
    const vide = document.createElement("li");
    vide.className = "vide";
    vide.textContent = "Aucune tâche pour ce jour.";
    listeTaches.appendChild(vide);
  }

  // 3. Une ligne par tâche
  triees.forEach(function (tache) {
    const li = document.createElement("li");
    if (tache.terminee) {
      li.classList.add("terminee");
    }

    const contenu = document.createElement("div");
    contenu.className = "contenu";

    // Rond : marquer comme terminée
    const rond = document.createElement("button");
    rond.type = "button";
    rond.className = "rond";
    rond.textContent = tache.terminee ? "✓" : "";
    rond.setAttribute("aria-pressed", String(tache.terminee));
    rond.setAttribute("aria-label", "Terminée : " + tache.texte);
    rond.addEventListener("click", function () {
      tache.terminee = !tache.terminee;
      sauvegarder();
      afficher();
    });

    const texte = document.createElement("span");
    texte.className = "texte";
    texte.textContent = tache.texte;

    // Modifier
    const boutonModifier = document.createElement("button");
    boutonModifier.type = "button";
    boutonModifier.className = "petit";
    boutonModifier.textContent = "✎";
    boutonModifier.setAttribute("aria-label", "Modifier : " + tache.texte);
    boutonModifier.addEventListener("click", function () {
      const nouveauTexte = prompt("Modifier la tâche :", tache.texte);
      if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
        tache.texte = nouveauTexte.trim();
        sauvegarder();
        afficher();
      }
    });

    // Supprimer
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.className = "petit";
    boutonSupprimer.textContent = "✕";
    boutonSupprimer.setAttribute("aria-label", "Supprimer : " + tache.texte);
    boutonSupprimer.addEventListener("click", function () {
      taches = taches.filter(function (t) {
        return t.id !== tache.id;
      });
      sauvegarder();
      afficher();
    });

    contenu.appendChild(rond);
    contenu.appendChild(texte);
    contenu.appendChild(boutonModifier);
    contenu.appendChild(boutonSupprimer);

    // Heure à droite
    const heure = document.createElement("span");
    heure.className = "heure";
    heure.textContent = tache.heure || "--:--";

    li.appendChild(contenu);
    li.appendChild(heure);
    listeTaches.appendChild(li);
  });

  // 4. Compteur
  const restantesJour = taches.filter(function (t) {
    return t.date === jourChoisi && !t.terminee;
  }).length;
  const restantesTotal = taches.filter(function (t) {
    return !t.terminee;
  }).length;

  compteur.textContent = restantesJour + " tâche(s) restante(s) ce jour, "
    + restantesTotal + " au total";
}

// ===== Ajouter une tâche (bouton ou touche Entrée) =====
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const texte = champTache.value.trim();

  if (texte === "") {
    erreur.textContent = "Veuillez écrire une tâche.";
    return;
  }

  erreur.textContent = "";
  taches.push({
    id: Date.now(),
    texte: texte,
    heure: champHeure.value, // "" si aucune heure n'est choisie
    date: jourChoisi,
    terminee: false
  });

  champTache.value = "";
  champHeure.value = "";
  sauvegarder();
  afficher();
});

// ===== Filtres =====
boutonsFiltres.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    filtreActuel = bouton.dataset.filtre;

    boutonsFiltres.forEach(function (b) {
      b.classList.remove("actif");
    });
    bouton.classList.add("actif");

    afficher();
  });
});

// ===== Démarrage =====
charger();
afficherHorloge();
setInterval(afficherHorloge, 1000); // met l'heure à jour chaque seconde
afficherSemaine();
afficher();
