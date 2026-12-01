document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".booking-form form");

    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");

    // TON NUMÉRO WHATSAPP
    const whatsappNumber = "2290142085510";

    // Date du jour
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    // Interdire les dates passées
    dateInput.min = localToday;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Récupération des informations
        const fullname = document.getElementById("fullname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const date = dateInput.value;
        const time = timeInput.value;
        const message = document.getElementById("message").value.trim();

        // Vérification des champs obligatoires
        if (!fullname || !phone || !email || !service || !date || !time) {
            alert("Veuillez remplir tous les champs obligatoires.");
            return;
        }

        // Vérification de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            alert("Veuillez saisir une adresse email valide.");
            return;
        }

        // Vérification de la date
        if (date < localToday) {
            alert("Vous ne pouvez pas réserver une date passée.");
            return;
        }

        const selectedDate = new Date(date + "T12:00:00");

        // Vérification du dimanche
        if (selectedDate.getDay() === 0) {
            alert("Le salon est fermé le dimanche.");
            return;
        }

        // Vérification des horaires
        const selectedHour = parseInt(time.split(":")[0], 10);

        if (selectedHour < 9 || selectedHour > 21) {
            alert("Les rendez-vous sont disponibles de 09h à 21h.");
            return;
        }

        // Formatage de la date
        const formattedDate = selectedDate.toLocaleDateString("fr-FR", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        // Préparation du message WhatsApp
        const whatsappMessage =
` NOUVELLE DEMANDE DE RENDEZ-VOUS 

Bonjour, je souhaite prendre rendez-vous dans votre salon.

 Nom complet : ${fullname}

 Téléphone : ${phone}

 Email : ${email}

 Service souhaité : ${service}

 Date : ${formattedDate}

 Heure : ${time}

 Message : ${message || "Aucun message supplémentaire."}

Merci de me confirmer si ce créneau est disponible.`;

        // Création du lien WhatsApp
        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        // Ouverture de WhatsApp
        window.location.href = whatsappURL;

    });

});
(function () {
  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<button class="lightbox-fermer" aria-label="Fermer">&times;</button><img alt="">';
  document.body.appendChild(box);
  var grande = box.querySelector("img");

  function fermer() {
    box.classList.remove("ouvert");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".carte img").forEach(function (img) {
    img.addEventListener("click", function () {
      grande.src = img.src;
      grande.alt = img.alt;
      box.classList.add("ouvert");
      document.body.style.overflow = "hidden";
    });
  });

  box.addEventListener("click", fermer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fermer();
  });
})();