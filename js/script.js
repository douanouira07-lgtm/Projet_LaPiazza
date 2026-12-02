document.addEventListener("DOMContentLoaded", function () {
  // Menu mobile
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("main-nav");

  if (menuButton && navigation) {
    menuButton.onclick = function () {
      if (navigation.classList.contains("nav-open")) {
        navigation.classList.remove("nav-open");
        menuButton.querySelector("span").textContent = "menu";
      } else {
        navigation.classList.add("nav-open");
        menuButton.querySelector("span").textContent = "close";
      }
    };

    const links = navigation.querySelectorAll("a");

    for (let i = 0; i < links.length; i++) {
      links[i].onclick = function () {
        navigation.classList.remove("nav-open");
        menuButton.querySelector("span").textContent = "menu";
      };
    }
  }

  // Formulaire de réservation
  const form = document.getElementById("reservationForm");

  if (form) {
    const reserveTopBtn = document.querySelector(".btn-reserve");
    const dateInput = document.getElementById("date");

    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.setAttribute("min", today);
    }

    if (reserveTopBtn) {
      reserveTopBtn.addEventListener("click", function () {
        document.getElementById("fullName").focus();
        form.scrollIntoView({ behavior: "smooth" });
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const date = dateInput.value;
      const time = document.getElementById("time").value;
      const guests = document.getElementById("guests").value;

      if (name.length < 3) {
        alert("الرجاء إدخال الاسم الكامل بشكل صحيح.");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        alert("الرجاء إدخال بريد إلكتروني صحيح.");
        return;
      }

      if (phone.length < 8) {
        alert("الرجاء إدخال رقم هاتف صحيح.");
        return;
      }

      alert(
        `Grazie ${name} ! 🍕\nVotre table pour ${guests} personne(s) est réservée le ${date} à ${time}.\nConfirmation envoyée à ${email}.`,
      );

      form.reset();
    });
  }
});
