# Tarea 9 · Laboratorio de eventos

**Autor:** Juan Hakram Huertas Chergui · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 9.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema09`.
> 2. `index.html` ya está maquetado: una card por ejercicio. No cambies los `id` ni el `onclick` del primer botón.
> 3. `js/app.js` trae hechas las funciones que pintan (`anotar1()`, `anotar3()`, `actualizarTotal()`…), `guardarCookie()` y la expresión del DNI como modelo. El resto, con `TODO`.
> 4. Los eventos, con `addEventListener`. Flechas en los callbacks y, dentro de ellos, `e.target` o `e.currentTarget` en vez de `this`. Nada de `alert()`.
> 5. Ábrela siempre con Live Server: con doble clic (`file://`) las cookies del ejercicio 6 no se guardan.
> 6. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 7. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

Esta carpeta contiene una página con seis ejercicios de eventos, expresiones regulares y cookies. Para probarla:

1. Abre la carpeta en VS Code.
2. Pulsa Go Live (con doble clic, como file://, no se guardan las cookies).
3. Abre la consola (F12).
4. Prueba cada card y fíjate en el rastro de consola.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

La página recién cargada con mi nombre en la navbar

Al cargar la página sale mi nombre arriba y las seis cards vacías. La dirección es 127.0.0.1:5500, porque está abierta con Live Server. En el ejercicio 6 todavía no hay preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

El registro de los cuatro botones y las teclas pulsadas

He pulsado los cuatro botones y «Solo una vez» dos veces. Con .onclick solo sale «segundo manejador», porque la propiedad guarda un único manejador y la segunda asignación pisa a la primera. Con addEventListener salen los dos, porque los suma. «Solo una vez» solo ha escrito una línea por el { once: true }, y su texto ha cambiado a «Ya no responde» con e.currentTarget.

En el teclado he pulsado Mayús + A: e.key es «A», el carácter, y e.code es «KeyA», la tecla física, que es igual con o sin Mayús. La etiqueta Mayús sale en verde. En el código postal, si escribo una letra, preventDefault() hace que no se escriba, pero Backspace, Tab y las flechas siguen funcionando porque su e.key tiene más de un carácter.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

El orden de los manejadores al pulsar en interior y la lista de ideas

He activado los dos interruptores y he pulsado en «interior». Primero sale la captura, de fuera hacia dentro (exterior, medio, interior), y después el burbujeo hacia arriba (interior, medio). En medio se llama a stopPropagation() y por eso exterior ya no sale. El target es siempre interior, que es donde he pulsado, y el currentTarget va cambiando, porque es la caja que está escuchando.

En la lista he añadido «Probar eventos» y he tachado «Repasar los apuntes del tema 9», y el contador marca 1 de 3. La idea nueva no tiene ningún addEventListener, pero se tacha y se borra igual, porque el clic sube hasta la ul, que tiene el único manejador, y con closest("li") sé qué idea he pulsado.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Los campos comprobados y los teléfonos ocultos

El DNI, el código postal 18009 y el correo jhuertas1101@gmail.com salen en verde. El teléfono 123456784 sale en rojo porque tiene que empezar por 6, 7, 8 o 9, y la matrícula 3214EÑq también, porque la Ñ no está entre las consonantes. Todas las expresiones llevan ^ y $ para que el texto entero cumpla el patrón y no solo un trozo.

Al pulsar «Ocultar teléfonos» sale «Teléfonos ocultados: 3.». El 2026 no se oculta porque no tiene nueve cifras. Si quito la g, replace() solo cambia el primero y match() solo devuelve una coincidencia, así que el contador marca 1.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

La página en tema oscuro y las cookies en F12

He guardado «Juan» con el tema oscuro y he recargado la página, y sigue en oscuro con el saludo «Hola, Juan. Tu tema es el oscuro.». En document.cookie sale nombre=Juan; tema=oscuro, y en F12, Application, Cookies se ven las dos. max-age es lo que duran en segundos (30 días), path=/ hace que valgan en todo el sitio y SameSite=Lax frena los ataques CSRF. Para borrarlas se vuelven a escribir con max-age=0 y el mismo path. En leerCookie() uso substring() y no split("="), porque con split se pierde lo que va detrás de un segundo =.

## Reflexión

La delegación funciona gracias al burbujeo: cuando pulso un li, el clic sube hasta la ul, así que con un solo manejador en la lista atiendo a todas las ideas, también a las que añado después, sin poner un addEventListener en cada una. Comprobar un formato con una expresión regular en el navegador ayuda al usuario, pero no basta, porque se puede saltar con F12 o desactivando JavaScript, así que el servidor tiene que volver a comprobarlo. En una cookie guardaría preferencias como el tema o el idioma. Nunca guardaría una contraseña ni datos personales, y un token de sesión lo tendría que poner el servidor con HttpOnly, para que JavaScript no lo pueda leer.

## Fuentes

[EventTarget.addEventListener() · MDN](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [Event.stopPropagation() · MDN](https://developer.mozilla.org/es/docs/Web/API/Event/stopPropagation)
- [Expresiones regulares · MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [Document.cookie · MDN](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [regex101](https://regex101.com/)
- Diapositivas del tema 9, «Eventos, expresiones y cookies».

## Uso de IA

He usado Claude para que me explicara el enunciado paso a paso, con el código de cada ejercicio, que después escribí y probé yo. También revisó lo que iba subiendo y me encontró fallos que arreglé: en leerCookie() usaba split("="), que pierde lo que va detrás de un segundo =; al borrar las cookies la página se quedaba en tema oscuro porque no se llamaba a aplicarTema(); y el texto de los teléfonos lo leía con textContent en vez de value. Este README se a redactado con ayuda Claude a partir de mis capturas, y luego lo he revisado.
