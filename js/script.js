const API_KEY = "60e77a0f";
const pelisABuscar = [
  "batman",
  "star wars",
  "harry potter",
  "toy story",
  "matrix",
];

//Bucle del array de películas para que en la respuesta de la api vengan más de 10 películas, ya que hay un límite si se pide solo un tipo de película
pelisABuscar.forEach((peli) => {
    //fetch para pedir a la api mediente mi api key y la saga de película
  fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${peli}&type=movie`)
    //response es la respuesta de la api y convertida a json
    .then((response) => response.json())
    //Y data es la respuesta ya convertida en json para poder manejarla como necesitemos, más Search que es el array de todas las peliculas
    .then((data) => renderizarPelis(data.Search));
});

//-----------------VARIABLES-------------------
const listaPelisUl = document.querySelector(".lista-pelis");

//-----------------RENDER-------------------
function renderizarPelis(pelis) {
  pelis.forEach((peli) => {

    const li = document.createElement("li");
    li.innerHTML = `
        <article class="card h-100 shadow-sm">
        <img class="card-img-top poster object-fit-cover" src="${peli.Poster}" alt="Póster de ${peli.Title}">
        <div class="card-body p-2">
          <h3 class="card-title h6 mb-1">${peli.Title}</h3>
          <p class="card-text small text-body-secondary mb-0">${peli.Year}</p>
        </div>
      </article>
     `;

    //Para las imágenes que vienen con error porque no las encuentra, se añade evento para que en el li de la imagen, inyecte la imagen por defecto de la galería
    const img = li.querySelector("img");
    img.addEventListener("error", () => {
      img.src = "img/no-poster.webp";
    });

    listaPelisUl.appendChild(li);
  });
}

//-----------------EVENTOS-------------------
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});

//Click en el botón y dataset para cambiar data-bs-theme del html, porque Bootstrap cambia todos los colores según ese atributo
const btnTema = document.querySelector(".btn-tema");
const html = document.querySelector("html");

btnTema.addEventListener("click", () => {
  if (html.dataset.bsTheme === "dark") {
    html.dataset.bsTheme = "light";
    btnTema.textContent = "🌙";
  } else {
    html.dataset.bsTheme = "dark";
    btnTema.textContent = "☀️";
  }
});