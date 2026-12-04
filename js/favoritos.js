const listaFavoritosUl = document.querySelector(".lista-favoritos")
let misFavoritas = []
let favoritos = JSON.parse(localStorage.getItem("favoritos")) ?? []
const cargando = document.querySelector(".cargando")
const mensajeError = document.querySelector(".mensaje-error")
let totalFavoritas = document.querySelector(".contador-favoritos")
let puntuacionMedia = document.querySelector(".media-favoritos")
let generoRepetido = document.querySelector(".genero-top")
let series = []
const noFavoritos = document.querySelector(".sin-favoritos")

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

  //Bienvenida de favoritos
  if (misFavoritas.length === 0) {
    noFavoritos.classList.remove("d-none")
  } else {
    noFavoritos.classList.add("d-none")
  }

  listaFavoritosUl.innerHTML = "";

  misFavoritas.forEach((serie) => {
    //Si la serie no trae poster lo que hará será colocar una por defecto que hay en la carpeta img
    const poster = serie.image ? serie.image.medium : "img/no-poster.webp";

    // Si la serie no tiene nota media, se muestra un guión en vez de "null"
    const nota = serie.rating.average ?? "–";

    const li = document.createElement("li");
    li.classList.add("col");

    li.innerHTML = `
      <article class="card h-100 flex-row align-items-center gap-3 p-2" data-id="${serie.id}">
          <img class="poster rounded" src="${poster}" width="70" alt="Póster de ${serie.name}">
          <div class="flex-grow-1">
            <h3 class="fs-5 mb-1">${serie.name}</h3>
            <p class="small mb-1">${serie.genres.join(" · ")}</p>
            <span class="badge fondo-mostaza">★ ${nota}</span>
          </div>
          <button class="btn-quitar btn-close" type="button" data-id="${serie.id}" aria-label="Quitar de favoritos"></button>
        </article>
    `;
    listaFavoritosUl.appendChild(li);
  });

  //RATING----------------------
  totalFavoritas.textContent = misFavoritas.length
  puntuacionMedia.textContent = calcularMedia()
  generoRepetido.textContent = calcularGeneroTop()

}

cargarSeries()

//MEDIA--------------
function calcularMedia() {
  //Este filter sacará todas las notas que no sean null, así que el array tendrá solo las que tienen nota
  const conNota = misFavoritas.filter((serie) => serie.rating.average !== null)

  // Si ninguna tiene nota, no se puede dividir entre 0
  if (conNota.length === 0) return "—"

  //reduce suma todas las notas: empieza en 0 y en cada vuelta añade la nota de la serie
  const suma = conNota.reduce((total, serie) => total + serie.rating.average, 0)

  //Dividimos entre todas las que haya y nos quedamos con dos decimales
  let media = (suma / conNota.length).toFixed(2)

  return media
}

//CONTEO GENEROS------------------
function calcularGeneroTop() {
  let todosGeneros = []

  //Bucle para sacar los géneros de cada serie y meterlos en un array nuevo
  misFavoritas.forEach((serie) => {
    //Hacer spread para que el array resultante sea de elementos únicos en lugar de que sea un array de arrays
    todosGeneros = [...todosGeneros, ...serie.genres]
  })


  let generoTop = "—"
  let maximo = 0

  //Bucle sobre el array completo de géneros 
  todosGeneros.forEach((genero) => {
    //filter para contar cuántas veces aparece un género, y compara el género actual con el género del array completo. (va a comparar cada elemento del array padre todosGeneros[0] por todos los que hay en el mismo)
    const veces = todosGeneros.filter((unGenero) => unGenero === genero).length

    //Comparación para ir poniendo el que más veces se ha contado e ir alternando las variables
    if (veces > maximo) {
      maximo = veces
      generoTop = genero
    }
  })

  return generoTop

}


//-------------------------EVENTOS-------------------------
listaFavoritosUl.addEventListener("click", (e) => {
  const btnQuitar = e.target.closest(".btn-quitar")
  if (!btnQuitar) return
  
  //El id sale del botón, y como viene en string se usa number para convertirlo
  const id = Number(btnQuitar.dataset.id)       

  //Quitarlo de los ids guardados, se devuelve todos los que sean diferentes a ese id, por lo que son todos menos el seleccionado
  favoritos = favoritos.filter((fav) => fav !== id)

  //Se guarda en localStorage de nuevo con un set, y convirtiendo el array en json/texto con stringify
  localStorage.setItem("favoritos", JSON.stringify(favoritos))

  //Después también se quita de todas las series que tenemos como favoritas
  misFavoritas = misFavoritas.filter((serie) => serie.id !== id)

  renderizarFavoritas()
})