/*
  Tarea 9 · DWEC · Juan Hakram Huertas Chergui
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");

// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1(
    "atributo onclick",
    "mezcla HTML y JavaScript; solo se ve en código antiguo",
  );
}

//Forma 2: la propiedad .onclick guarda un manejador de evento.
const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "segundo manejador");
const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () =>
  anotar1("addEventListener", "primer manejador"),
);
btnListener.addEventListener("click", () =>
  anotar1("addEventListener", "segundo manejador"),
);

// Forma 3: addEventListener suma manejadores, no los reemplaza.
const btnUnaVez = document.querySelector("#btnUnaVez");
btnUnaVez.addEventListener(
  "click",
  (e) => {
    anotar1("addEventListener con { once: true }", "solo una vez");
    e.currentTarget.textContent = "Ya no responde";
    console.log(
      `e.currentTarget: ${e.currentTarget.tagName}, e.target: ${e.target.tagName}`,
    );
  },
  { once: true },
);
// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

const limpiar1 = document.querySelector("#limpiar1");
limpiar1.addEventListener("click", () => limpiarRegistro1());
// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2  Tecla: ${e.key}, Código: ${e.code}`);
});

soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `"${e.key}" no es una cifra: no se escribe.`;
  } else {
    aviso2.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    console.log("Ejercicio 2 - Esc resetea los registros y las casillas");
  }
});
// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  //fase de captura
  caja.addEventListener(
    "click",
    (e) => {
      if (verCaptura.checked) {
        anotar3(e, "captura");
      }
    },
    true,
  );
  //fase de burbujeo
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});
// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent =
    `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("btn-close");
  button.setAttribute("aria-label", "Borrar");
  li.append(span, button);
  ideas.append(li);
  console.log(`Ejercicio 4 · Idea creada: "${texto}"`);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) return;
  if (e.target.classList.contains("btn-close")) {
    li.remove();
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
  }
  actualizarTotal();
});
// Al cargar la página, escribe el total de ideas ya tachadas (si las hay)
actualizarTotal();

// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i, // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
};

document.querySelector("#comprobador").addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  document.querySelector("#patron").textContent = String(regla);
  const valor = campo.value.trim();
  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }
  const esValido = regla.test(valor);
  campo.classList.toggle("is-valid", esValido);
  campo.classList.toggle("is-invalid", !esValido);
  console.log(
    `Ejercicio 5 · Campo: ${campo.id}, Valor: "${valor}", Patrón: ${regla}, Válido: ${esValido}`,
  );
});

document.querySelector("#ocultar").addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const regex = /[6789][0-9]{8}/g;
  const coincidencias = texto.match(regex); // array, o null si no hay ninguno
  const total = coincidencias === null ? 0 : coincidencias.length;
  const resultado = texto.replace(regex, "*********");
  document.querySelector("#resultado5").textContent = resultado;
  document.querySelector("#aviso5").textContent =
    `Teléfonos ocultados: ${total}.`;
  console.log(`Ejercicio 5 · Teléfonos ocultados: ${total}`);
});
// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30; // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find((c) => c.startsWith(`${nombre}=`));
  if (cookie === undefined) {
    return null;
  }
  return decodeURIComponent(cookie.substring(nombre.length + 1));
}

//borra cookie
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute(
    "data-bs-theme",
    tema === "oscuro" ? "dark" : "light",
  );
}

//lee las cookies y las muestra
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  let tema = leerCookie("tema");
  if (tema === null) {
    tema = "claro"; // sin cookie, el tema por defecto
  }

  aplicarTema(tema);
  document.querySelector(
    tema === "oscuro" ? "#temaOscuro" : "#temaClaro",
  ).checked = true;
  nombre6.value = nombre === null ? "" : nombre;

  const saludo =
    nombre === null
      ? "No hay preferencias guardadas."
      : `Hola, ${nombre}. Tu tema es el ${tema}.`;
  document.querySelector("#saludo").textContent = saludo;

  document.querySelector("#verCookies").textContent =
    document.cookie === "" ? "(vacío)" : document.cookie;
  console.log(`Ejercicio 6 · Cookies: ${document.cookie}`);
}

// submit formulario de preferenicias
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    return;
  }
  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  mostrarPreferencias();
});
//borrar cookies y resetear el formulario
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  mostrarPreferencias();
});
// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
