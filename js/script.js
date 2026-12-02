//-----------------VARIABLES-------------------
let series = []
let generoActivo = "Todos"
let textoInput = ""
let ordenActivo = "sin ordenar"
//Este parse lo que hace es convertir en JSON lo que haya en localStorage con un getItem que se llama literlamente favoritos
let favoritos = JSON.parse(localStorage.getItem("favoritos")) ?? []

//-----------------ELEMENTOS DEL DOM-------------------
const cargando = document.querySelector(".cargando")
const mensajeError = document.querySelector(".mensaje-error")
const listaPelisUl = document.querySelector(".lista-pelis");
const input = document.querySelector(".input")
const generos = document.querySelector(".select-genero")
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");
const orden = document.querySelector(".select-orden")
let seriesEcontradas = document.querySelector(".series-encontradas")

//-----------------CARGA DE DATOS Y MANEJO DE ERRORES-------------------
async function cargarSeries() {
  cargando.classList.remove("d-none");

  try {
    //Guardar en el array la respuesta ya convertida en json
    series = await traerSeries();
    const serie = series[4]
    console.log(serie);
    
  renderizarSeries()

  } catch (error) {
    mensajeError.textContent = "No se han podido cargar las series. Inténtalo de nuevo más tarde.";
    mensajeError.classList.remove("d-none");

  } finally {
    cargando.classList.add("d-none");
  }
}

//-----------------RENDER-------------------
//FILTRAR SERIES---------
function seriesFiltradas() {
  let respuestaApiCopia = [...series]

  if (generoActivo !== "Todos") {
    respuestaApiCopia = respuestaApiCopia.filter((serie) => serie.genres.includes(generoActivo));
  }

  if (textoInput !== "" && textoInput.length >= 3) {
    respuestaApiCopia = respuestaApiCopia.filter((serie) => serie.name.toLowerCase().includes(textoInput));
  }

  //En lugar de hacer if switch hace diferentes casos según el valor que nos venga de los option cuando se hace click
  switch (ordenActivo) {
    //La forma de ordenar alfabéticamente es con localeCompare, ya que a - b se aplica solo a números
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
        //Se usa ?? por si lo que llega es null, para que no dé error
        respuestaApiCopia.sort((a, b) => (b.premiered ?? "").localeCompare(a.premiered ?? ""))
      break
  
    case "estreno-asc": 
        respuestaApiCopia.sort((a, b) => (a.premiered ?? "").localeCompare(b.premiered ?? ""))
      break
    default:
      break;
  }

  return respuestaApiCopia
}

//RENDERIZAR SERIES--------
function renderizarSeries() {
  const filtradas = seriesFiltradas();

  listaPelisUl.innerHTML = "";

  filtradas.forEach((serie) => {
    //Si la serie no trae poster lo que hará será colocar una por defecto que hay en la carpeta img
    const poster = serie.image ? serie.image.medium : "img/no-poster.webp";

    // Si la serie no tiene nota media, se muestra un guión en vez de "null"
    const nota = serie.rating.average ?? "–";

    // join convierte el array de géneros en un texto → "Drama · Thriller"
    const generosTexto = serie.genres.join(" · ");

    const li = document.createElement("li");
    li.classList.add("col");
    
    li.innerHTML = `
      <article class="tarjeta-serie card h-100" data-id="${serie.id}" tabindex="0">
        <div class="position-relative">
          <img class="poster card-img-top" src="${poster}" alt="Póster de ${serie.name}" loading="lazy">
          <span class="badge fondo-mostaza position-absolute bottom-0 start-0 m-2">★ ${nota}</span>
          <button class="btn-fav btn btn-light rounded-circle position-absolute top-0 end-0 m-2" type="button" data-id="${serie.id}" aria-label="Añadir a favoritos">♥</button>
        </div>
        <div class="card-body p-2">
          <h3 class="card-title fs-6 mb-1">${serie.name}</h3>
          <p class="card-text small text-body-secondary mb-0">${generosTexto}</p>
          <p class="card-text small text-body-secondary mb-0">${serie.premiered.slice(0, 4) ?? "-"}</p>
        </div>
      </article>
    `;
    listaPelisUl.appendChild(li);
  });

  if (filtradas.length > 1) {
    seriesEcontradas.textContent = `${filtradas.length} películas encontradas`
  } else {
    seriesEcontradas.textContent = `${filtradas.length} película encontrada`

  }
}

//-----------------EVENTOS-------------------
//Evento en el input para escribir por nombre y escuchar las letras escritas, guardándolas en textoInput
input.addEventListener("input", () => {
  textoInput = input.value.trim().toLowerCase()
  renderizarSeries()
})

//Evento que escucha lo que se ha seleccionado en el desplegable de género, según el valor del option escogido, se guardará en generoActivo
generos.addEventListener("change", () => {
  generoActivo = generos.value
    renderizarSeries()
})

//Evento que escucha el seleccionado en el desplegable de ordenar por, con el valor del option y se guarda en ordenActivo
orden.addEventListener("change", () => {
  ordenActivo = orden.value
  renderizarSeries()
})

//Abrir el menú en versión móvil con click
btnMenu.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});

//EVENTO PARA CORAZÓN Y FAVORITOS----------------------------
listaPelisUl.addEventListener("click", (e) => {
  //Sacamos los botones con closest, todos los que tengan la clase btn-fav
  const btnFav = e.target.closest(".btn-fav")

  //Si no hay botón para ahí
  if(!btnFav) return

  //Esta variable tendrá el id del data del botón, a su vez lo convertimos en número
  const id = Number(btnFav.dataset.id) 
  
  //A continuación en el array de favoritos vamos a guardar una copia para no modificar el original y además vamos a añadir el id obetenido del data
  favoritos = [...favoritos, id]

  //Y los favoritos guardados en la anterior variable los "meteremos" en localStorage, guardándolos en string por eso usamos stringify
  localStorage.setItem("favoritos", JSON.stringify(favoritos))
  
  console.log(favoritos);
   
})

cargarSeries();

//-----------------FUNCION MODAL-------------------
function crearModal() {

  
}