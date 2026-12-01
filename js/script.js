// Menu mobile : ouverture et fermeture au clic.

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-nav");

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
}//querySelectorAll() permet de récupérer tous les éléments qui correspondent à un sélecteur CSS donné. Dans ce cas, on récupère tous les liens (balises <a>) à l'intérieur de la navigation principale (main-nav). Ensuite, on parcourt chaque lien et on ajoute un événement onclick pour fermer le menu lorsque l'utilisateur clique sur un lien.
//textContent est une propriété qui permet de récupérer ou de définir le contenu textuel d'un élément HTML. Dans ce cas, on utilise textContent pour changer le texte du bouton de menu en fonction de l'état du menu (ouvert ou fermé).