/*
  Tarea 8 · DWEC · Juan Hakram Huertas Chergui
  Formulario de inscripción.

*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");

// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid"); // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block"); // visible también en los radio
}

function quitarError(campo) {
  
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }
   const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
   aviso.textContent = "";
   aviso.classList.remove("d-block");
}

// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.", // email2 no tiene name: va por su id
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Tienes que aceptar las condiciones.",
};

function mensajeDe(campo) {
 
  const estado = campo.validity;

  if (estado.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (estado.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@dominio.es.";
  }
  if (estado.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (estado.patternMismatch || estado.rangeUnderflow || estado.rangeOverflow) {
    return campo.title;
  }
  if (estado.customError) {
    return campo.validationMessage;
  }
  return "Revisa este campo.";
}

// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();
  console.log("Submit:  compruebar los campos");
  const campos = e.target.querySelectorAll("input, select, textarea");
  let primero = null;
  
  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      const mensaje = mensajeDe(campo);
      mostrarError(campo, mensaje);
      console.log(`Error en #${campo.id}: ${mensaje}`);
      if (primero === null) {
        primero = campo;
      }
    }
  });
  if (primero !== null) {
    console.log(`Error #${primero.id}`);
    primero.focus();
    return;
  }
  console.log("Envio: Envía el formulario por GET");
  e.target.submit();
});

// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const campos = form.querySelectorAll("input, select, textarea");
console.log(`El formulario tiene ${campos.length} campos`);

// Contador en vivo textarea
comentarios.addEventListener("input", () => {
  contador.textContent = `${comentarios.value.length} de 200 caracteres`;
  console.log("Comentarios:", comentarios.value.length, "caracteres");
});

// Rango
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log("Nivel:", nivel.value);
});

//Comparacion de correos, si no son igual error
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("comprobarCorreos: no coinciden");
  } else {
    email2.setCustomValidity("");
    console.log("comprobarCorreos: correcto");
  }
}

email.addEventListener("input", () => {
  comprobarCorreos();
  if (email2.checkValidity()) {
    quitarError(email2);
  }
});
email2.addEventListener("input", comprobarCorreos);

campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  console.log("Reset");
  email2.setCustomValidity("");
  campos.forEach((campo) => {
    quitarError(campo);
  });
  contador.textContent = "0 de 200 caracteres";
  valorNivel.textContent = "5";
});

// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================


const botonResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const listaResumen = document.querySelector("#resumen");
botonResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  listaResumen.textContent = ""; 
  let total = 0;

  for (const [campo, valor] of datos) {
    const item = document.createElement("li");
    item.className = "list-group-item";
    if (valor === "") {
      item.textContent = `${campo}: (vacío)`;
    } else {
      item.textContent = `${campo}: ${valor}`;
    }
    listaResumen.append(item);
    total++;
  }

  avisoResumen.textContent =
    `Se enviarían ${total} datos.` +
    "No se va -Reptite el Correo- solo sirve para comprobar en el navegador.";
  console.log(`Resumen: ${total} datos`);
});

