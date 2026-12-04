alert ("bienvenid@ a mi pagina de recetas");

function bienvenida() { alert ("la mejor receta de empanadas chilenas")};

function Cambiarfondo1() {

  document.body.style.backgroundColor = "#B3D7F7";
  document.body.style.color = "black";


  const textos = document.querySelectorAll("h1, h2, h3, h5, h6, li, a, span");
  textos.forEach((el) => {

    if (el.tagName !== "BUTTON") {
      el.style.color = "black";
    }
  });
}
function Cambiarfondo2() {

  document.body.style.backgroundColor = "#0A2540";
  document.body.style.color = "white";


  const textos = document.querySelectorAll("h1, h2, h3, h5, h6, li, a, span");
  textos.forEach((el) => {

    if (el.tagName !== "BUTTON") {
      el.style.color = "white";
    }
  });
}
function mostrarCreador() {
  alert(
    "Creador: Pixel (@pixel22)\n" +
    "Rol: Web Master\n" +
    "Sitio: Recetas de empanadas chilenas"
  );
}
