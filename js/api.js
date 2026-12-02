async function traerSeries() {
  const response = await fetch("https://api.tvmaze.com/shows?page=0");

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  //Devuelve ya la respuesta en json por lo que no hay que convertirla en script ni favoritos
  return await response.json();
}