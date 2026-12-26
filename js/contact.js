// contact : on prepare le message pour gmail

// remplit le champ caché "corps" avec le message + nom + email
function preparerMessage() {
  document.getElementById("corps").value = document.getElementById("message").value + "\n\n" + "Nom : " + document.getElementById("nom").value + "\n" + "Email : " + document.getElementById("email").value;
}

// le clic se fait avant l'envoi du formulaire
document.getElementById("btnEnvoyer").addEventListener('click', preparerMessage);
