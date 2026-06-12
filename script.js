// ════════════════════════════════════════════
//   ADAMÉTÉO — script.js
//   À toi de jouer !
//   Les fonctions ci-dessous sont vides.
//   Lis les commentaires de chaque fonction
//   pour savoir ce qu'elle doit faire.
// ════════════════════════════════════════════


// ── Sélection des éléments DOM ──────────────
// Ces lignes sont déjà écrites — ne pas modifier.

const inputTemperature  = document.getElementById("temperature")
const selectConditions  = document.getElementById("conditions")
const btnAnalyser       = document.getElementById("btn-analyser")
const sectionResultat   = document.getElementById("resultat")
const meteoEmoji        = document.getElementById("meteo-emoji")
const meteoDescription  = document.getElementById("meteo-description")
const meteoTemperature  = document.getElementById("meteo-temperature")
const divRecommandations = document.getElementById("recommandations")


// ════════════════════════════════════════════
//   TODO — Fonctions à écrire
// ════════════════════════════════════════════


// ── TODO : choisirEmoji ──────────────────────
// Reçoit les conditions météo (string) et la température (number).
// Retourne un emoji selon les conditions :
//   "ensoleille"  et température > 25 → "🌞"
//   "ensoleille"                      → "☀️"
//   "nuageux"                         → "⛅"
//   "pluvieux"                        → "🌧️"
//   "orageux"                         → "⛈️"
//   "neige"                           → "❄️"
//   "brouillard"                      → "🌫️"
//   autre valeur                      → "🌡️"

const choisirEmoji = (conditions, temperature) =>{

  if (conditions === "ensoleille"){
    if (temperature > 25) {
      return "🌞";
    } else {
      return "☀️";
    }
  } else if (conditions === "nuageux") {
    return "⛅";
  } else if (conditions === "pluvieux") {
    return "🌧️";
  } else if (conditions === "orageux") {
    return "⛈️";
  } else if (conditions === "neige") {
    return "❄️";
  } else if (conditions === "brouillard") {
    return "🌫️";
  } else {
    return "🌡️";
  }
}

// ── TODO : decrireMeteo ──────────────────────
// Reçoit les conditions météo (string) et la température (number).
// Retourne une description courte selon les deux :
//   Si température < 0         → "Temps glacial"
//   Si température < 10        → "Temps froid"
//   Si température < 20        → "Temps frais"
//   Si température < 30        → "Temps agréable"
//   Sinon                      → "Temps chaud"
// Ajoute ensuite les conditions :
//   "pluvieux" ou "orageux"    → ajouter " et pluvieux"
//   "neige"                    → ajouter " et enneigé"
//   "brouillard"               → ajouter " et brumeux"
// Exemple : decrireMeteo("pluvieux", 8) → "Temps froid et pluvieux"

const decrireMeteo = (conditions, temperature) => {
  let phrase = ""; // On crée une variable qui va stocker notre texte

    // Étape A : On détermine le début de la phrase selon la température
    if (temperature < 0) {
        phrase = "Temps glacial";
    } else if (temperature < 10) {
        phrase = "Temps froid";
    } else if (temperature < 20) {
        phrase = "Temps frais";
    } else if (temperature < 30) {
        phrase = "Temps agréable";
    } else {
        phrase = "Temps chaud";
    }

    if (conditions === "pluvieux" || conditions === "orageux"){
      phrase = phrase + "et pluvieux";
    }
    else if (conditions === "neige"){
      phrase = phrase + "et enneigé";
    }
    else if (conditions === "brouillard"){
      phrase = phrase + " et brumeux";
    }
    return phrase;
}



// ── TODO : recommanderTenue ──────────────────
// Reçoit les conditions météo (string) et la température (number).
// Retourne un tableau de recommandations.
// Chaque recommandation est un objet avec deux clés :
//   { icone: "🧥", texte: "Prends un manteau chaud" }
//
// Règles — PARTIE 1 : selon la température (une seule s'applique, utilise if/else if)
//   température < 0            → { icone: "🧥", texte: "Manteau d'hiver indispensable" }
//   température < 10           → { icone: "🧥", texte: "Prends un manteau" }
//   température < 20           → { icone: "🧣", texte: "Une veste suffira" }
//   température >= 30          → { icone: "👕", texte: "Habits légers recommandés" }
//
// Règles — PARTIE 2 : selon les conditions (plusieurs peuvent s'appliquer en même temps !)
//   Utilise des if indépendants (pas des else if) pour pouvoir en ajouter plusieurs.
//   conditions "pluvieux"      → ajouter { icone: "☂️", texte: "N'oublie pas ton parapluie" }
//   conditions "orageux"       → ajouter { icone: "⚠️", texte: "Évite les zones exposées" }
//   conditions "neige"         → ajouter { icone: "👢", texte: "Préfère des bottes imperméables" }
//   conditions "ensoleille"
//   et température > 20        → ajouter { icone: "🕶️", texte: "Pense à la crème solaire" }

const recommanderTenue = (conditions, temperature) => {
  let suggestions = [];
  let index = 0;

  if (temperature < 0) {
    suggestions[index] = {icone: "🧥", texte: "Manteau d'hiver indispensable"};
    index = index + 1;

    } else if (temperature < 10) {
      suggestions[index] = { icone: "🧥", texte: "Prends un manteau" };
      index = index + 1;
    } else if (temperature < 20) {
      suggestions[index] = { icone: "🧣", texte: "Une veste suffira" };
      index = index + 1;
    } else if (temperature >= 30) {
      suggestions[index] = { icone: "👕", texte: "Habits légers recommandés" };
      index = index + 1;
    }
  
if (conditions === "pluvieux") {
  suggestions[index] = {icone: "☂️", texte: "N'oublie pas ton parapluie"};
  index = index +1;
}
if (conditions === "orageux"){
  suggestions[index] = {icone: "⚠️", texte: "Évite les zones exposées"};
  index = index + 1;
}
if (conditions === "neige") {
  suggestions[index] = {icone: "👢", texte: "Préfère des bottes imperméables"};
  index = index + 1;
}
if (conditions === "ensoleille" && temperature > 20) {
  suggestions[index] = {icone: "🕶️", texte: "Pense à la crème solaire"};
  index = index + 1;
}
return suggestions;
}
// ── Affichage du résultat ────────────────────
// Cette partie est déjà écrite — ne pas modifier.
// Elle utilise tes fonctions pour mettre à jour la page.

const afficherResultat = (temperature, conditions) => {
  const emoji       = choisirEmoji(conditions, temperature)
  const description = decrireMeteo(conditions, temperature)
  const recos       = recommanderTenue(conditions, temperature)

  meteoEmoji.textContent       = emoji || "🌡️"
  meteoDescription.textContent = description || "—"
  meteoTemperature.textContent = temperature + "°C — " + conditions

  divRecommandations.innerHTML = ""

  if (recos && recos.length > 0) {
    recos.forEach((reco) => {
      const div = document.createElement("div")
      div.classList.add("reco-item")
      div.innerHTML = `<span class="reco-icon">${reco.icone}</span><span>${reco.texte}</span>`
      divRecommandations.appendChild(div)
    })
  }

  sectionResultat.classList.remove("cache")
}


// ── Écouteur d'événement ─────────────────────
// Déjà écrit — déclenche l'affichage au clic.

btnAnalyser.addEventListener("click", () => {
  const temperature = parseInt(inputTemperature.value)
  const conditions  = selectConditions.value

  if (isNaN(temperature) || conditions === "") {
    alert("Remplis les deux champs avant d'analyser !")
    return
  }

  afficherResultat(temperature, conditions)
})

// Commentaire : 
// Dans recommanderTenue, pourquoi utilises-tu des if séparés pour les conditions météo plutôt que des else if ? Parce que si il fait beau, si il fait orageux ça sera pas la même température ni la même tenue à mettre dès le matin. Et si on utilise des else if js s'arreterais à la premiere condition.
//Que se passe-t-il si l'utilisateurice entre une température de 28°C avec des conditions "ensoleille" ? Quelles recommandations s'affichent et pourquoi ? Il s'affiche temps agréable pense à la crème solaire, parce qu'à partir de plus de 20 degrès on estime qu'il fait très chaud et qu'on peut prendre un coup de soleil