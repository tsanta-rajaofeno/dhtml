function determinant(a, b, c, d, e, f, g, h, i) {
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

let bouton = document.getElementById("btnCalculer");

bouton.onclick = function () {
  let a1 = lireNombre("a1");
  if (a1 === null) {
    return;
  }

  let b1 = lireNombre("b1");
  if (b1 === null) {
    return;
  }

  let c1 = lireNombre("c1");
  if (c1 === null) {
    return;
  }

  let d1 = lireNombre("d1");
  if (d1 === null) {
    return;
  }

  let a2 = lireNombre("a2");
  if (a2 === null) {
    return;
  }

  let b2 = lireNombre("b2");
  if (b2 === null) {
    return;
  }

  let c2 = lireNombre("c2");
  if (c2 === null) {
    return;
  }

  let d2 = lireNombre("d2");
  if (d2 === null) {
    return;
  }

  let a3 = lireNombre("a3");
  if (a3 === null) {
    return;
  }

  let b3 = lireNombre("b3");
  if (b3 === null) {
    return;
  }

  let c3 = lireNombre("c3");
  if (c3 === null) {
    return;
  }

  let d3 = lireNombre("d3");
  if (d3 === null) {
    return;
  }

  function lireNombre(id) {
    let valeur = document.getElementById(id).value;

    if (valeur == "") {
      alert("Veuiller remplir le champ " + id);
      return null;
    }

    return Number(valeur);
  }

  let D = determinant(a1, b1, c1, a2, b2, c2, a3, b3, c3);

  console.log(D);

  if (D == 0) {
    document.getElementById("resultat").innerHTML =
      "Impossible d'appliquer la méthode de Cramer (D = 0).";
    return;
  }

  let Dx = determinant(d1, b1, c1, d2, b2, c2, d3, b3, c3);

  let Dy = determinant(a1, d1, c1, a2, d2, c2, a3, d3, c3);

  let Dz = determinant(a1, b1, d1, a2, b2, d2, a3, b3, d3);

  let x = Dx / D;
  let y = Dy / D;
  let z = Dz / D;

  document.getElementById("resultat").innerHTML =
    "D = " +
    D +
    "<br>" +
    "<br>" +
    "Dx = " +
    Dx +
    "<br>" +
    "Dy = " +
    Dy +
    "<br>" +
    "Dz = " +
    Dz +
    "<br>" +
    "<br>" +
    "<strong>" +
    "x = " +
    Number(x.toFixed(3)) +
    "<br>" +
    "y = " +
    Number(y.toFixed(3)) +
    "<br>" +
    "z = " +
    Number(z.toFixed(3)) +
    "</strong>";
};

let boutonEffacer = document.getElementById("btnEffacer");

boutonEffacer.onclick = function () {
  document.getElementById("a1").value = "";
  document.getElementById("a1").focus();

  document.getElementById("b1").value = "";

  document.getElementById("c1").value = "";

  document.getElementById("d1").value = "";

  document.getElementById("a2").value = "";

  document.getElementById("b2").value = "";

  document.getElementById("c2").value = "";

  document.getElementById("d2").value = "";

  document.getElementById("a3").value = "";

  document.getElementById("b3").value = "";

  document.getElementById("c3").value = "";

  document.getElementById("d3").value = "";

  document.getElementById("resultat").innerHTML = "";
};
