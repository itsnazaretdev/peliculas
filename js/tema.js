const btnTema = document.querySelector(".btn-tema");
const html = document.querySelector("html");
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");


//Así leemos el tema que tenemos, y si no hay ningún tema todavía por defecto se pondrá el claro
html.dataset.bsTheme = localStorage.getItem("tema") ?? "light"
//if para cambir el icono del botón según el tema escogido
if (html.dataset.bsTheme === "dark") {
  btnTema.textContent = "☀️"
} else {
  btnTema.textContent = "🌙"
}

//Click en el botón y dataset para cambiar data-bs-theme del html, porque Bootstrap cambia todos los colores según ese atributo
btnTema.addEventListener("click", () => {
  if (html.dataset.bsTheme === "dark") {
    html.dataset.bsTheme = "light";
    btnTema.textContent = "🌙";
  } else {
    html.dataset.bsTheme = "dark";
    btnTema.textContent = "☀️";
  }
  
  //No se pone dentro del if para no repetir código ni liarnos, el dataset de theme ya contiene el tema guardado
  localStorage.setItem("tema", html.dataset.bsTheme)
  
});

//Abrir el menú en versión móvil con click
btnMenu.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});
