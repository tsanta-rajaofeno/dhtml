const button = document.querySelectorAll("aside button");
const affichage = document.querySelector("iframe");

button.forEach((b) => {
  b.addEventListener("click", () => {
    affichage.src = `./${b.id}.html`;
    document.querySelector("#menu").checked = false;
  });
});

const menu = document.querySelector("#menu")
const btnmenu = document.querySelector("label[for='menu']")
const aside = document.querySelector("aside")
menu.addEventListener('click', () => {
  aside.style.width = (menu.checked) ? "15%" : "0%"
})