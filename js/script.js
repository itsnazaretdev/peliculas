//-----------------VARIABLES-------------------
let series = []
let generoActivo = "Todos"
let textoInput = ""
let ordenActivo = "sin ordenar"
let favoritos = []

//-----------------ELEMENTOS DEL DOM-------------------
const cargando = document.querySelector(".cargando")
const mensajeError = document.querySelector(".mensaje-error")
const listaPelisUl = document.querySelector(".lista-pelis");
const input = document.querySelector(".input")
const generos = document.querySelector(".select-genero")
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");
const btnTema = document.querySelector(".btn-tema");
const html = document.querySelector("html");
const orden = document.querySelector(".select-orden")

//-----------------CARGA DE DATOS Y MANEJO DE ERRORES-------------------
async function cargarSeries() {
  cargando.classList.remove("d-none");

  try {
    //response será la respuesta de la api usando fetch
    const response = await fetch("https://api.tvmaze.com/shows?page=0");

    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }

    //Guardar en el array la respuesta ya convertida en json para poder manejarla como necesitemos
    series = await response.json();
    
    renderizarPelis();
  } catch (error) {
    mensajeError.textContent = "No se han podido cargar las series. Inténtalo de nuevo más tarde.";
    mensajeError.classList.remove("d-none");
  } finally {
    cargando.classList.add("d-none");
  }
}

//-----------------RENDER-------------------
function seriesFiltradas() {
  let respuestaApiCopia = [...series]

  if (generoActivo !== "Todos") {
    respuestaApiCopia = respuestaApiCopia.filter((serie) => serie.genres.includes(generoActivo));
  }

  if (textoInput !== "" && textoInput.length >= 3) {
    respuestaApiCopia = respuestaApiCopia.filter((serie) => serie.name.toLowerCase().includes(textoInput));
  }

  switch (ordenActivo) {
    case "nombre-asc":
        respuestaApiCopia.sort((a, b) => a.name.localeCompare(b.name))
      break
  
    case "nombre-desc": 
        respuestaApiCopia.sort((a, b) => b.name.localeCompare(a.name))
      break

    case "nota-desc": 
        respuestaApiCopia.sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
      break
    case "estreno-desc": 
    case "estreno-asc": 

    default:
      break;
  }

  return respuestaApiCopia
}

function renderizarPelis() {
  const filtradas = seriesFiltradas();

  listaPelisUl.innerHTML = "";

  filtradas.forEach((serie) => {
    const poster = serie.image ? serie.image.medium : "img/no-poster.webp";
    // Si la serie no tiene nota (null), se muestra un guion en vez de "null"
    const nota = serie.rating.average ?? "–";
    // join convierte el array de géneros en un texto: ["Drama", "Thriller"] → "Drama · Thriller"
    const generosTexto = serie.genres.join(" · ");

    const li = document.createElement("li");
    li.classList.add("col");
    li.innerHTML = `
      <article class="tarjeta-serie" data-id="${serie.id}" tabindex="0">
        <div class="tarjeta-serie__poster">
          <img src="${poster}" alt="Póster de ${serie.name}" loading="lazy">
          <span class="badge-nota">★ ${nota}</span>
          <button class="btn-fav" type="button" data-id="${serie.id}" aria-label="Añadir a favoritos">♥</button>
        </div>
        <div class="tarjeta-serie__cuerpo">
          <h3 class="tarjeta-serie__titulo">${serie.name}</h3>
          <p class="tarjeta-serie__generos">${generosTexto}</p>
        </div>
      </article>
    `;
    listaPelisUl.appendChild(li);
  });
}

//-----------------EVENTOS-------------------
input.addEventListener("input", () => {
  textoInput = input.value.trim().toLowerCase()

  renderizarPelis()
})

generos.addEventListener("change", () => {
  generoActivo = generos.value
  renderizarPelis()
})

orden.addEventListener("change", () => {
  ordenActivo = orden.value
  renderizarPelis()
})

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});

//Click en el botón y dataset para cambiar data-bs-theme del html, porque Bootstrap cambia todos los colores según ese atributo
btnTema.addEventListener("click", () => {
  if (html.dataset.bsTheme === "dark") {
    html.dataset.bsTheme = "light";
    btnTema.textContent = "🌙";
  } else {
    html.dataset.bsTheme = "dark";
    btnTema.textContent = "☀️";
  }
});


cargarSeries();