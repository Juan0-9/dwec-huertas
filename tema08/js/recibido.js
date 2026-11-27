/*
  Tarea 8 · DWEC · Juan Hakram Huertas Chergui
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));
const sinData = document.querySelector("#sinData");

const consulta = document.querySelector("#consulta");
if (location.search === "") {
  consulta.textContent = "(nada)";
} else {
  consulta.textContent = location.search;
}


const tbody = document.querySelector("#datos");
let total = 0;
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const celdaCampo = document.createElement("th");
  celdaCampo.scope = "row";
  celdaCampo.textContent = campo;

  const celdaValor = document.createElement("td");
  if (valor === "") {
    celdaValor.textContent = "(vacío)";
  } else {
    celdaValor.textContent = valor;
  }
  total++;
  fila.append(celdaCampo, celdaValor);
  tbody.append(fila);
  console.log(`Fila añadida: ${campo} = ${valor}`);
}


if (total === 0) {
  sinData.classList.remove("d-none");
  const p = document.createElement("p");
  p.textContent = "No se han recibio datos. Rellena el formulario."
  sinData.append(p);
  console.log("No ha llegado ningún dato");
} else {
  console.log(`Han llegado ${total} datos`);
}