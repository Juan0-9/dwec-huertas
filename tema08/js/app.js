/*
  Tarea 8 · DWEC · Juan Hakram Huertas Chergui
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/
 
console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  // TODO: lo contrario de mostrarError(): quita "is-invalid" al campo, vacía su .invalid-feedback
  //       y quítale "d-block".
  //       Ojo con los radio: el error es de todo el grupo. Si campo.type es "radio", quita "is-invalid"
  //       a todos los de su grupo: form.querySelectorAll(`[name="${campo.name}"]`).
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach(
      (radio) => {
        radio.classList.remove("is-invalid");
      }
    );
  } else { 
    campo.classList.remove("is-invalid");  
  }
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",                   // email2 no tiene name: va por su id
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Tienes que aceptar las condiciones."
};

function mensajeDe(campo) {
  // TODO: mira campo.validity y devuelve el texto que toque:
  //       · valueMissing → OBLIGATORIOS[campo.name || campo.id]
  //       · typeMismatch → el de un correo mal escrito
  //       · tooShort → «Escribe al menos N caracteres.» (campo.minLength)
  //       · patternMismatch, rangeUnderflow o rangeOverflow → campo.title
  //       · customError → campo.validationMessage (el de setCustomValidity)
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
   if (
     estado.patternMismatch ||
     estado.rangeUnderflow ||
     estado.rangeOverflow
   ) {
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
  // TODO 1: e.preventDefault(), para que no se envíe todavía.
  e.preventDefault();
  console.log("Submit:  compruebar los campos");
  // TODO 2: coge todos los campos: e.target.querySelectorAll("input, select, textarea").
  const campos = e.target.querySelectorAll("input, select, textarea");
  let primero = null;   
  // TODO 3: recórrelos con forEach. Si campo.checkValidity() es true, quitarError(campo);
  //         si no, mostrarError(campo, mensajeDe(campo)) y apúntate el primero que falla.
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
  // TODO 4: si alguno ha fallado, pon el foco en el primero (focus()) y no sigas (return).
   if (primero !== null) {
     console.log(`Error #${primero.id}`);
     primero.focus();
     return;
   }
  // TODO 5: si todo está bien, envíalo de verdad: e.target.submit().
  console.log("Envio: Envía el formulario por GET");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// TODO: el contador de la textarea: con el evento "input" de #comentarios, escribe en #contador
//       cuántos caracteres lleva (value.length).

// TODO: el nivel: con el evento "input" de #nivel, escribe su valor en #valorNivel.

// TODO: comprobarCorreos(): si #email2 no está vacío y no coincide con #email, ponle un error propio con
//       setCustomValidity("Los dos correos no coinciden."); si coincide, quítaselo con setCustomValidity("").
//       Llámala en el evento "input" de los dos correos y también al empezar la validación del submit.

// TODO: que el error desaparezca en cuanto se corrige: a cada campo, un "input" que llame a quitarError()
//       si campo.checkValidity() ya es true.

// TODO: con el evento "reset" del formulario, quita los errores y vuelve a poner el contador a 0 y el nivel a 5.


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// TODO: con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».
