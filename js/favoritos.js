const listaFavoritosUl = document.querySelector(".lista-favoritos")
let misFavoritas = []
let favoritos = JSON.parse(localStorage.getItem("favoritos")) ?? []
const cargando = document.querySelector(".cargando")
const mensajeError = document.querySelector(".mensaje-error")
let totalFavoritas = document.querySelector(".contador-favoritos")
let puntuacionMedia = document.querySelector(".media-favoritos")
let generoRepetido = document.querySelector(".genero-top")

//-----------------CARGA DE DATOS Y MANEJO DE ERRORES-------------------
async function cargarSeries() {
  cargando.classList.remove("d-none");

  try {
    //Guardar en el array la respuesta ya convertida en json
    series = await traerSeries();
    misFavoritas = series.filter((serie) => favoritos.includes(serie.id))
    
    renderizarFavoritas()

  } catch (error) {
    mensajeError.textContent = "No se han podido cargar las series. Inténtalo de nuevo más tarde.";
    mensajeError.classList.remove("d-none");

  } finally {
    cargando.classList.add("d-none");
  }
}

//RENDERIZAR SERIES--------
function renderizarFavoritas() {

  listaFavoritosUl.innerHTML = "";

  misFavoritas.forEach((serie) => {
    //Si la serie no trae poster lo que hará será colocar una por defecto que hay en la carpeta img
    const poster = serie.image ? serie.image.medium : "img/no-poster.webp";

    // Si la serie no tiene nota media, se muestra un guión en vez de "null"
    const nota = serie.rating.average ?? "–";

    const li = document.createElement("li");
    li.classList.add("col");

    li.innerHTML = `
      <article class="card h-100 flex-row align-items-center gap-3 p-2" data-id="1">
          <img class="poster rounded" src="${poster}" width="70" alt="Póster de ${serie.name}">
          <div class="flex-grow-1">
            <h3 class="fs-5 mb-1">${serie.name}</h3>
            <p class="small mb-1">Drama · Thriller</p>
            <span class="badge fondo-mostaza">★ ${nota}</span>
          </div>
          <button class="btn-quitar btn-close" type="button" data-id="1" aria-label="Quitar de favoritos"></button>
        </article>
    `;
    listaFavoritosUl.appendChild(li);
  });

//--------------RATING--------------
totalFavoritas.textContent = misFavoritas.length

//Este filter sacará todas las notas que no sean null, si es null la ignora, así que el array tendrá solo las que tienen nota
const conNota = misFavoritas.filter((serie) => serie.rating.average !== null)

let suma = 0
//Sobre el array de las que tienen nota válida, hacemos la suma de todas
conNota.forEach((serie) => {
  suma = suma + serie.rating.average
})

//Dividimos entre todas las que haya
let media = suma / conNota.length

//toFixed solo se queda con dos decimales
puntuacionMedia.textContent = media.toFixed(2)

}

cargarSeries()

