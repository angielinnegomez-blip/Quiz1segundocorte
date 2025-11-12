
const urlApi = "https://api.jikan.moe/v4/top/anime?type=ona";
const lista = document.getElementById("listaAnimes");
const datosTabla = document.querySelector("#tablaAnimes tbody");

async function cargarAnimes() {
  const respuesta = await fetch(urlApi);

  if (!respuesta.ok) {
    datosTabla.innerHTML = "<tr><td colspan='5'>Error al cargar los datos</td></tr>";
    return;
  }

  const datos = await respuesta.json();
  const animes = datos?.data ?? [];


  window.todosLosAnimes = animes;


  lista.innerHTML = "<option value=''>Seleccione un anime...</option>";
  animes.forEach(anime => {
    const opcion = document.createElement("option");
    opcion.value = anime.mal_id;
    opcion.textContent = anime.title;
    lista.appendChild(opcion);
  });

 
  mostrarAnimes(animes);
}


function mostrarAnimes(listaAnimes) {
  datosTabla.innerHTML = "";

  if (listaAnimes.length === 0) {
    datosTabla.innerHTML = "<tr><td colspan='5'>No se encontraron animes</td></tr>";
    return;
  }

  listaAnimes.forEach(anime => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${anime.title_english || "N/A"}</td>
      <td>${anime.title_japanese || "N/A"}</td>
      <td><img src="${anime.images.jpg.image_url}" alt="${anime.title}"></td>
      <td>${anime.episodes || "?"}</td>
      <td>${anime.duration || "Desconocido"}</td>
    `;
    datosTabla.appendChild(fila);
  });
}

lista.addEventListener("change", () => {
  const idSeleccionado = lista.value;

  if (!idSeleccionado) {

    mostrarAnimes(window.todosLosAnimes);
    return;
  }

  const animeSeleccionado = window.todosLosAnimes.find(a => a.mal_id == idSeleccionado);
  mostrarAnimes([animeSeleccionado]);
});

cargarAnimes();
