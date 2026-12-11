function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

// FORMULAIRE INSCRIPTION
const formInscription = document.getElementById("inscription");
if (formInscription) {
  formInscription.addEventListener("submit", function (e) {
    e.preventDefault();

    const nom = document.getElementById("nom");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    let valide = true;

    // Nom : au moins 2 caractères après trim()
    if (nom.value.trim().length < 2) {
      if (!verifier(nom, "Le nom doit contenir au moins 2 caractères")) valide = false;
    } else {
      verifier(nom, "");
    }

    // E-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      if (!verifier(email, "Adresse e-mail invalide")) valide = false;
    } else {
      verifier(email, "");
    }

    // Mot de passe : 8 caractères minimum, dont un chiffre
    if (!/^(?=.*\d).{8,}$/.test(password.value)) {
      if (!verifier(password, "8 caractères minimum, dont un chiffre")) valide = false;
    } else {
      verifier(password, "");
    }

    // Confirmation
    if (confirmPassword.value !== password.value) {
      if (!verifier(confirmPassword, "Les mots de passe ne correspondent pas")) valide = false;
    } else {
      verifier(confirmPassword, "");
    }

    if (valide) {
      window.location.href = "dashboard.html";
    }
  });
}

// FORMULAIRE CONNEXION
const formConnexion = document.getElementById("connexion");
if (formConnexion) {
  formConnexion.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email");
    const password = document.getElementById("password");

    let valide = true;

    // E-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      if (!verifier(email, "Adresse e-mail invalide")) valide = false;
    } else {
      verifier(email, "");
    }

    // Mot de passe
    if (!/^(?=.*\d).{8,}$/.test(password.value)) {
      if (!verifier(password, "8 caractères minimum, dont un chiffre")) valide = false;
    } else {
      verifier(password, "");
    }

    if (valide) {
      window.location.href = "dashboard.html";
    }
  });
}