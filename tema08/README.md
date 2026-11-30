# Tarea 8 · Formulario de inscripción

**Autor:** Juan Hakram Huertas Chergui · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 8.** Cómo usarla:
¡

Esta carpeta contiene el formulario de inscripción a las «Jornadas de Desarrollo Web 2026», validado con HTML5 y con JavaScript, y la página recibido.html, que enseña lo que llega por GET. Para probarla:

1. Abre la carpeta en VS Code.
2. Pulsa Go Live.
3. Abre la consola (F12).
4. Rellena el formulario, prueba a escribir datos mal y fíjate en el rastro de consola.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Al cargar la página sale mi nombre arriba y el formulario con sus dos fieldset, «Tus datos» y «Tu inscripción». A la derecha está la tarjeta del resumen, que se rellena al pulsar «Ver resumen».

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Antes de poner novalidate he rellenado el nombre y los dos correos y he escrito «123» en el teléfono. Al enviar, el navegador no deja enviar y saca su aviso, «Utiliza un formato que coincida con el solicitado», con el title del campo debajo, porque no cumple el pattern="[0-9]{9}".

Después he quitado con F12 el required del nombre, lo he dejado vacío y el formulario se ha enviado, y en recibido.html ha llegado nombre= vacío. Cualquiera puede saltarse la validación del cliente, así que el servidor tiene que volver a validar siempre.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

He enviado el formulario bien relleno y en la barra de direcciones sale todo detrás del ?, en pares name=valor separados por &. Los espacios salen como + y las tildes codificadas, pero en la tabla se ven bien porque URLSearchParams las decodifica. «Repite el correo» no llega porque no tiene name. Una contraseña nunca la mandaría por GET, porque se vería en la barra, en el historial y en los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

He escrito «ju» en el nombre, «jhhc» en los dos correos, «123» en el teléfono y el 30/01/1930 en la fecha. Cada mensaje sale de mensajeDe(), que mira validity: el nombre da tooShort («Escribe al menos 3 caracteres.»), los correos typeMismatch, el teléfono patternMismatch y la fecha rangeUnderflow. Estos dos últimos enseñan el title del campo. A la derecha se ve el resumen con los 9 datos que se enviarían.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

He escrito «Hola! Que tal?» en los comentarios y el contador marca 14 de 200, y he puesto el nivel en 3. Los dos se actualizan con el evento input, y en la consola se ve un mensaje con cada tecla. En los correos he puesto «jhuertas1101@gmail.com» y «jhuertas@gmail.com», y al enviar sale «Los dos correos no coinciden.», que pone comprobarCorreos() con setCustomValidity(). En la consola sale el error de #email2.

Al pulsar «Ver resumen», FormData recoge los campos que tienen name y salen 9 datos. Falta «Repite el correo», que no tiene name.

## Reflexión

Validando con JavaScript decido yo el texto de cada error y lo pongo debajo de su campo con las clases de Bootstrap, en vez del globo del navegador. Además puedo comprobar cosas que HTML no sabe, como que los dos correos coincidan con comprobarCorreos(). Pero las dos validaciones están en el cliente y se pueden saltar, como hice quitando el required con F12, así que el servidor tiene que comprobarlo todo otra vez. El manejador del submit lo he escrito con flecha, y la flecha no tiene su propio this: dentro, this es window y no el formulario. Por eso uso e.target, por ejemplo en e.target.querySelectorAll() y en e.target.submit().

## Fuentes

- [Validación de formularios · MDN](https://developer.mozilla.org/es/docs/Learn/Forms/Form_validation)
- [ValidityState · MDN](https://developer.mozilla.org/es/docs/Web/API/ValidityState)
- [URLSearchParams · MDN](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [FormData · MDN](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Validación · Bootstrap](https://getbootstrap.com/docs/5.3/forms/validation/)
- Diapositivas del tema 8, «Interacción con el usuario».

## Uso de IA

En esta tarea he usado Claude más que en otras: me explicó el enunciado paso a paso y me dio el código de cada ejercicio, que después adapté a mi manera. También revisó lo que iba subiendo a GitHub y me encontró fallos que luego arreglé yo: el pattern del teléfono pedía 8 cifras en vez de 9, faltaban varios required, en recibido.js había puesto createElement(p) sin comillas, se me olvidó el novalidate, y mi quitarError() usaba parentElement, así que no quitaba el error de los radio ni de la casilla de condiciones. También me ayudó a hacer este README, que luego he revisado.
