
// Fonction commune de vérification
function verifier(champ, message) {

    document.querySelector(`#err-${champ.id}`).textContent = message;

    champ.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

    return message === "";
}


// Validation du formulaire de connexion
const formulaireConnexion = document.querySelector("#connexion");

if (formulaireConnexion) {

    formulaireConnexion.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = formulaireConnexion.querySelector("#email");
        const password = formulaireConnexion.querySelector("#password");

        const emailValide =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

        const passwordValide =
            password.value.length >= 8 &&
            /\d/.test(password.value);

        const valide = [

            verifier(
                email,
                emailValide ? "" : "Adresse e-mail invalide"
            ),

            verifier(
                password,
                passwordValide
                    ? ""
                    : "8 caractères minimum, dont un chiffre"
            )

        ].every(Boolean);

        if (valide) {
            window.location.href = "dashboard.html";
        }

    });
}


// Validation du formulaire d'inscription
const formulaireInscription = document.querySelector("#inscription");

if (formulaireInscription) {

    formulaireInscription.addEventListener("submit", function(e) {

        e.preventDefault();

        const nom = formulaireInscription.querySelector("#nom");
        const email = formulaireInscription.querySelector("#email");
        const password = formulaireInscription.querySelector("#password");
        const confirmation = formulaireInscription.querySelector("#confirmation");

        const nomValide = nom.value.trim().length >= 2;

        const emailValide =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

        const passwordValide =
            password.value.length >= 8 &&
            /\d/.test(password.value);

        const confirmationValide =
            confirmation.value === password.value &&
            confirmation.value !== "";

        const valide = [

            verifier(
                nom,
                nomValide
                    ? ""
                    : "Le nom doit contenir au moins 2 caractères"
            ),

            verifier(
                email,
                emailValide ? "" : "Adresse e-mail invalide"
            ),

            verifier(
                password,
                passwordValide
                    ? ""
                    : "8 caractères minimum, dont un chiffre"
            ),

            verifier(
                confirmation,
                confirmationValide
                    ? ""
                    : "Les mots de passe ne correspondent pas"
            )

        ].every(Boolean);

        if (valide) {
            window.location.href = "dashboard.html";
        }

    });
}
