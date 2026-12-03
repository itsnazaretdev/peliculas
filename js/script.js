//-----------------VARIABLES-------------------
let series = []
let generoActivo = "Todos"
let textoInput = ""
let ordenActivo = "sin ordenar"
//Este parse lo que hace es convertir el JSON en un array de números de lo que haya en localStorage con un getItem que se llama literlamente favoritos
let favoritos = JSON.parse(localStorage.getItem("favoritos")) ?? []

//-----------------ELEMENTOS DEL DOM-------------------
const cargando = document.querySelector(".cargando")
const mensajeError = document.querySelector(".mensaje-error")
const listaPelisUl = document.querySelector(".lista-pelis");
const input = document.querySelector(".input")
const generos = document.querySelector(".select-genero")
const orden = document.querySelector(".select-orden")
let seriesEcontradas = document.querySelector(".series-encontradas")
const modal = document.querySelector(".modal")
const contenidoModal = document.querySelector(".modal-content")
//new convierte el div en un modal de bootstrap
const modalBootstrap = new bootstrap.Modal(modal)
const btnQueVer = document.querySelector(".btn-hora")

//-----------------CARGA DE DATOS Y MANEJO DE ERRORES-------------------
async function cargarSeries() {
  cargando.classList.remove("d-none");

  try {
    //Guardar en el array la respuesta ya convertida en json
    series = await traerSeries();
    // const serie = series[4]
    // console.log(serie);
    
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

    let claseFav = ""
    if (favoritos.includes(serie.id)) {
      claseFav = "es-favorito"
    }
    
    li.innerHTML = `
      <article class="tarjeta-serie card h-100" data-id="${serie.id}" tabindex="0">
        <div class="position-relative">
          <img class="poster card-img-top" src="${poster}" alt="Póster de ${serie.name}" loading="lazy">
          <span class="badge fondo-mostaza position-absolute bottom-0 start-0 m-2">★ ${nota}</span>
          <button class="btn-fav btn ${claseFav} btn-light rounded-circle position-absolute top-0 end-0 m-2" type="button" data-id="${serie.id}" aria-label="Añadir a favoritos">♥</button>
        </div>
        <div class="card-body p-2 ">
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

//============== EXTRA ================ 
btnQueVer.addEventListener("click", () => {
  const hora = new Date().getHours()
  
  let genero 

  //Calcular según la hora que sea guardar en la variable el genero que toca
  if (hora >= 6 && hora <= 13) {
    genero = "Comedy"
  } else if (hora >= 14 && hora <= 20) {
    genero = "Action"
  } else {
    genero = "Horror"
  }
 
  //filter para que en el array de series, nos diga si la serie incluye el género de la variable anterior
  const opciones = series.filter((serie) => serie.genres.includes(genero))
  if (opciones.length === 0) return

  //Cálculo de forma random entre todas las que coincidieron con el genero
  const posicion = Math.floor(Math.random() * opciones.length)
  
  //Y con ese número random sacamos la serie que está en esa posición y es la que se envía al modal
  crearModal(opciones[posicion])

})


//EVENTO PARA CORAZÓN Y FAVORITOS----------------------------
listaPelisUl.addEventListener("click", (e) => {
  //Sacamos los botones con closest, todos los que tengan la clase btn-fav
  const btnFav = e.target.closest(".btn-fav")

  //if para comprobar cuando no se pulsa el botón de favoritos para que no haya conflictos, porque si se mira solo la tarjeta, cuando se pulsa el favorito también abriría el modal
  if (!btnFav) {
    //Sacamos el elemento exacto que se ha clicado
    const tarjeta = e.target.closest(".tarjeta-serie")
    //Si se ha pulsado un hueco por ejemplo que es null, sale
    if (!tarjeta) return

    //Con esto encontraremos la serie de la que se hizo clic, tenemos el data id de la tarjeta, Number que conviernte el texto de data, y la condición, que compara el id de la serie con el de la tarjeta, y si coincide llama a la función que crea el modal
    const serie = series.find((serieUnica) => serieUnica.id === Number(tarjeta.dataset.id))
    crearModal(serie)
    return
  } 

  //Esta variable tendrá el id del data del botón, a su vez lo convertimos en número
  const id = Number(btnFav.dataset.id) 

  if (favoritos.includes(id)) {
    //Si favoritos tiene el id que se clica entonces filter hará un array nuevo donde están todos los que no tienen ese id, y al botón se le quita el color rojo
    favoritos = favoritos.filter((favorita) => favorita !== id)
    btnFav.classList.remove("es-favorito")
  } else {
    //Si no estaba, entonces se añade al array favoritos junto con el id, y se le añade la clase para pintarlo
    favoritos = [...favoritos, id]
    btnFav.classList.add("es-favorito")
  }

  //Y los favoritos guardados en la anterior variable los "meteremos" en localStorage, aquí solo puede haber texto por lo que lo convertiremos el array en json usando stringify
  localStorage.setItem("favoritos", JSON.stringify(favoritos))
  
  
   
})

cargarSeries();

//-----------------FUNCION MODAL-------------------
function crearModal(serie) {
  //Si la serie no trae poster lo que hará será colocar una por defecto que hay en la carpeta img
  const poster = serie.image ? serie.image.medium : "img/no-poster.webp";

  // Si la serie no tiene nota media, se muestra un guión en vez de "null"
  const nota = serie.rating.average ?? "–";
 
  contenidoModal.innerHTML = `
    <div class="modal-header">
      <h2 class="modal-title titulo texto-rojizo">${serie.name}</h2>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
    </div>

    <div class="modal-body">
      <div class="row g-4">
        <div class="col-12 col-md-4">
          <img class="poster w-100 rounded" src="${poster}" alt="Póster de ${serie.name}">
        </div>

        <div class="col-12 col-md-8">
          <p class="texto-turquesa">${serie.genres.join(" · ")}</p>

          <p><strong>Puntuación:</strong> ★ ${nota}</p>
          <p><strong>Estreno:</strong> ${serie.premiered ?? "–"}</p>
          <p><strong>Idioma:</strong> ${serie.language ?? "–"}</p>

          <div>${serie.summary ?? "Sin resumen"}</div>
        </div>
      </div>
    </div>

    <div class="modal-footer">
      <button type="button" class="btn boton" data-bs-dismiss="modal">Cerrar</button>
    </div>   
  `
  modalBootstrap.show()
}
