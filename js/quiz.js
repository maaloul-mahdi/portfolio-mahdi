// quiz : 12 questions, on compare les réponses avec le tableau bonnes

// bonnes reponses (la 1ere case = question 1)
var bonnes = ["b", "c", "a", "d", "b", "d", "a", "c", "b", "a", "c", "d"];

// les 4 choix
var lettres = ["a", "b", "c", "d"];

// couleurs de la correction
var vert = "#B6FF3B";
var rouge = "#FF5A5F";

// enleve les couleurs des réponses
function effacerCouleurs() {
  for (var i = 0; i < bonnes.length; i++) {
    for (var j = 0; j < lettres.length; j++) {
      document.getElementById("label-q" + (i + 1) + lettres[j]).style.color = "";
    }
  }
}

// bouton valider : calcule la note et affiche la correction
function verifier() {
  // on efface l'ancienne correction
  effacerCouleurs();

  var score = 0;

  // on parcourt les 12 questions
  for (var i = 0; i < bonnes.length; i++) {
    var numero = i + 1;

    // +1 si la bonne reponse est cochée
    if (document.getElementById("q" + numero + bonnes[i]).checked) {
      score = score + 1;
    }

    // bonne reponse en vert
    document.getElementById("label-q" + numero + bonnes[i]).style.color = vert;

    // mauvaise reponse cochée en rouge
    for (var j = 0; j < lettres.length; j++) {
      var reponse = document.getElementById("q" + numero + lettres[j]);
      if (reponse.checked && lettres[j] != bonnes[i]) {
        document.getElementById("label-q" + numero + lettres[j]).style.color = rouge;
      }
    }
  }

  // pourcentage sans virgule (8/12 = 66)
  var pourcentage = parseInt(score * 100 / bonnes.length);

  // appréciation selon la note
  var appreciation;
  if (score >= 10) {
    appreciation = "Excellent";
  } else if (score >= 7) {
    appreciation = "Bien";
  } else if (score >= 5) {
    appreciation = "Moyen";
  } else {
    appreciation = "À revoir";
  }

  // on affiche le resultat
  document.getElementById("score").value = score + " / " + bonnes.length;
  document.getElementById("pourcentage").value = pourcentage + " %";
  document.getElementById("appreciation").value = appreciation;

  // on montre la correction
  document.getElementById("correction").style.display = "block";
}

// bouton recommencer : on remet tout a zero
function recommencer() {
  // on décoche tout
  for (var i = 0; i < bonnes.length; i++) {
    for (var j = 0; j < lettres.length; j++) {
      document.getElementById("q" + (i + 1) + lettres[j]).checked = false;
    }
  }

  // on enleve les couleurs
  effacerCouleurs();

  // on vide le resultat
  document.getElementById("score").value = "";
  document.getElementById("pourcentage").value = "";
  document.getElementById("appreciation").value = "";

  // on cache la correction
  document.getElementById("correction").style.display = "none";
}

// clic sur les boutons
document.getElementById("btnValider").addEventListener('click', verifier);
document.getElementById("btnRecommencer").addEventListener('click', recommencer);
