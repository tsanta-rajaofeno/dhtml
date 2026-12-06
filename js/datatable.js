// DECLARATION DES VARIABLES

let prixRiz = document.getElementById("prixRiz").innerHTML;
let prixMan = document.getElementById("prixMan").innerHTML;
let prixSuc = document.getElementById("prixSuc").innerHTML;
let prixPat = document.getElementById("prixPat").innerHTML;

// Calculs

let prixTotal =
  Number(prixRiz) + Number(prixMan) + Number(prixSuc) + Number(prixPat);

let prixMoyen = prixTotal / 4;

let prixMin = Math.min(prixRiz, prixMan, prixSuc, prixPat);

let prixMax = Math.max(prixRiz, prixMan, prixSuc, prixPat);

// Destinés à HTML

document.getElementById("prixTotal").innerHTML = prixTotal;

document.getElementById("prixMoy").innerHTML = Math.round(prixMoyen) + " Ar";

document.getElementById("prixMin").innerHTML = prixMin + " Ar";

document.getElementById("prixMax").innerHTML = prixMax + " Ar";

// BAR CHART

const designation = ["Riz", "Manioc", "Sucre", "Patate"];
const prix = [
  Number(prixRiz),
  Number(prixMan),
  Number(prixSuc),
  Number(prixPat),
];
const couleurs = ["gray", "orange", "brown", "cadetblue"];

const ctx = document.getElementById("myChart");

new Chart(ctx, {
  type: "bar",
  data: {
    labels: designation,
    datasets: [
      {
        backgroundColor: couleurs,
        data: prix,
      },
    ],
  },
  options: {
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "Prix",
        font: { size: 16 },
      },
    },
  },
});
