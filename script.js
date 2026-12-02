
// =====================================
// MI ACADEMIA - SISTEMA COMPLETO
// =====================================

let usuarioActual = localStorage.getItem("usuarioActual");
let cursoActual = "";
let leccionActual = 0;

let completados = usuarioActual
    ? JSON.parse(localStorage.getItem("progreso_" + usuarioActual) || "[]")
    : [];

// =====================================
// BASE DE DATOS DE LECCIONES
// =====================================

const cursos = {

    HTML: {
        icono: "🟠",
        descripcion: "Aprende a construir la estructura de páginas web.",
        lecciones: [
            {
                titulo: "1. ¿Qué es HTML?",
                explicacion: "HTML es el lenguaje que utilizamos para crear la estructura de una página web. Define dónde van los títulos, textos, imágenes y botones.",
                uso: "Se escribe utilizando etiquetas. Normalmente tienen una etiqueta de apertura y otra de cierre.",
                codigo: '<!DOCTYPE html>\n<html>\n<head>\n    <title>Mi web</title>\n</head>\n<body>\n    <h1>Hola mundo</h1>\n    <p>Mi primera página web.</p>\n</body>\n</html>',
                resultado: "El navegador muestra una página con un título y un párrafo.",
                ejercicio: "Crea una página que tenga el título Mi primera web y un párrafo explicando qué quieres aprender."
            },
            {
                titulo: "2. Títulos h1, h2 y h3",
                explicacion: "Los títulos sirven para organizar el contenido de una página. h1 es el título principal, h2 es un subtítulo y h3 es un título de menor nivel.",
                uso: "Escribe el texto entre la etiqueta de apertura y la de cierre.",
                codigo: '<h1>Título principal</h1>\n<h2>Segundo título</h2>\n<h3>Tercer título</h3>',
                resultado: "Aparecen tres títulos con diferentes tamaños y niveles.",
                ejercicio: "Crea un título llamado Mi ordenador y debajo dos subtítulos: Componentes y Juegos."
            },
            {
                titulo: "3. Párrafos y saltos de línea",
                explicacion: "Los párrafos permiten escribir textos. La etiqueta br introduce un salto de línea.",
                uso: "Utiliza p para los párrafos y br para separar líneas dentro de un texto.",
                codigo: '<p>Estoy aprendiendo HTML.</p>\n<p>Quiero crear páginas web.</p>\n\n<p>Primera línea<br>Segunda línea</p>',
                resultado: "Los textos aparecen separados en párrafos y líneas.",
                ejercicio: "Escribe dos párrafos y utiliza br para separar dos frases."
            },
            {
                titulo: "4. Imágenes",
                explicacion: "La etiqueta img permite mostrar fotografías e imágenes en tu página.",
                uso: "src indica dónde está la imagen y alt describe qué aparece en ella.",
                codigo: '<img src="foto.jpg" alt="Mi fotografía" width="300">',
                resultado: "El navegador intenta mostrar la imagen foto.jpg con un ancho de 300 píxeles. La imagen debe estar en la ubicación indicada.",
                ejercicio: "Guarda una imagen dentro de tu carpeta y muestra esa imagen en tu página."
            },
            {
                titulo: "5. Enlaces",
                explicacion: "Los enlaces permiten visitar otras páginas web o archivos.",
                uso: "href indica la dirección a la que queremos ir.",
                codigo: '<a href="https://www.google.com">Abrir Google</a>\n\n<a href="index.html">Volver al inicio</a>',
                resultado: "Aparecen enlaces que permiten navegar a otras páginas.",
                ejercicio: "Crea un enlace a una página web que utilices habitualmente."
            },
            {
                titulo: "6. Botones",
                explicacion: "Los botones permiten que el usuario pulse y realice acciones. Para darles funcionalidad podemos utilizar JavaScript.",
                uso: "button crea el botón y onclick permite ejecutar una función al pulsarlo.",
                codigo: '<button onclick="saludar()">Pulsa aquí</button>\n\n<script>\nfunction saludar() {\n    alert("¡Hola!");\n}\n</script>',
                resultado: "Al pulsar el botón aparece un mensaje.",
                ejercicio: "Crea un botón que muestre el mensaje Estoy aprendiendo programación."
            },
            {
                titulo: "7. Formularios",
                explicacion: "Los formularios permiten recoger información escrita por el usuario.",
                uso: "input crea campos para escribir. placeholder muestra un texto de ejemplo.",
                codigo: '<form>\n    <input type="text" placeholder="Tu nombre">\n    <input type="email" placeholder="Tu correo">\n    <button type="submit">Enviar</button>\n</form>',
                resultado: "Aparecen dos campos de texto y un botón para enviar el formulario. Para procesar los datos hace falta añadir JavaScript o un servidor.",
                ejercicio: "Crea un formulario con un campo para el nombre y otro para la edad."
            }
        ]
    },

    CSS: {
        icono: "🔵",
        descripcion: "Aprende a decorar páginas web y crear diseños profesionales.",
        lecciones: [
            {
                titulo: "1. ¿Qué es CSS?",
                explicacion: "CSS es el lenguaje que utilizamos para diseñar páginas web. Permite cambiar colores, tamaños, fondos, posiciones y animaciones.",
                uso: "Se puede escribir dentro de un archivo .css y conectarlo a HTML mediante la etiqueta link.",
                codigo: '/* estilos.css */\nbody {\n    background: #10101c;\n    color: white;\n    font-family: Arial;\n}',
                resultado: "La página tendrá un fondo oscuro y los textos serán blancos.",
                ejercicio: "Cambia el fondo a negro y el color del texto a morado."
            },
            {
                titulo: "2. Color de texto: color",
                explicacion: "La propiedad color cambia el color de las letras.",
                uso: "Puedes utilizar nombres de colores, códigos HEX o valores RGB.",
                codigo: 'h1 {\n    color: purple;\n}\n\np {\n    color: #ffffff;\n}\n\nh2 {\n    color: rgb(120, 69, 219);\n}',
                resultado: "El título será morado, el párrafo blanco y el segundo título tendrá un tono morado personalizado.",
                ejercicio: "Crea un título rojo, un subtítulo azul y un párrafo verde."
            },
            {
                titulo: "3. Fondo: background",
                explicacion: "La propiedad background permite cambiar el fondo de un elemento. Puedes utilizar colores, imágenes y degradados.",
                uso: "Se escribe dentro del selector del elemento que quieras modificar.",
                codigo: 'body {\n    background: #10101c;\n}\n\n.tarjeta {\n    background: purple;\n}\n\n.boton {\n    background: linear-gradient(90deg, purple, blue);\n}',
                resultado: "La página tendrá fondo oscuro, las tarjetas serán moradas y el botón tendrá un degradado.",
                ejercicio: "Crea una tarjeta con fondo negro y un botón con fondo morado."
            },
            {
                titulo: "4. Imágenes de fondo",
                explicacion: "background-image permite colocar una imagen como fondo de un elemento.",
                uso: "url() indica la ruta de la imagen. Puedes controlar cómo se adapta con background-size.",
                codigo: 'body {\n    background-image: url("fondo.jpg");\n    background-size: cover;\n    background-position: center;\n    background-repeat: no-repeat;\n}',
                resultado: "La imagen fondo.jpg se utiliza como fondo y se adapta al espacio disponible.",
                ejercicio: "Coloca una imagen de fondo en una sección de tu web."
            },
            {
                titulo: "5. Tamaño de texto: font-size",
                explicacion: "font-size cambia el tamaño de las letras.",
                uso: "Puedes utilizar píxeles (px), rem o porcentajes.",
                codigo: 'h1 {\n    font-size: 40px;\n}\n\np {\n    font-size: 18px;\n}\n\nh2 {\n    font-size: 2rem;\n}',
                resultado: "Cada elemento tendrá un tamaño de texto diferente.",
                ejercicio: "Haz que tu título mida 45px y tu párrafo 20px."
            },
            {
                titulo: "6. Tipografía: font-family",
                explicacion: "font-family permite elegir el tipo de letra que se muestra en tu página.",
                uso: "Puedes elegir tipografías habituales del sistema o cargar otras fuentes.",
                codigo: 'body {\n    font-family: Arial, sans-serif;\n}\n\nh1 {\n    font-family: Georgia, serif;\n}',
                resultado: "El texto general utilizará Arial y los títulos utilizarán Georgia.",
                ejercicio: "Prueba Arial, Verdana y Georgia."
            },
            {
                titulo: "7. Bordes: border",
                explicacion: "border permite añadir un borde alrededor de botones, tarjetas y otros elementos.",
                uso: "Puedes modificar el grosor, el estilo y el color.",
                codigo: '.tarjeta {\n    border: 2px solid purple;\n}\n\n.boton {\n    border: 1px solid white;\n}',
                resultado: "La tarjeta tendrá un borde morado y el botón uno blanco.",
                ejercicio: "Crea una tarjeta con un borde azul de 3 píxeles."
            },
            {
                titulo: "8. Esquinas: border-radius",
                explicacion: "border-radius redondea las esquinas de los elementos.",
                uso: "Cuanto mayor sea el valor, más redondeadas estarán las esquinas.",
                codigo: '.tarjeta {\n    border-radius: 15px;\n}\n\n.boton {\n    border-radius: 30px;\n}',
                resultado: "La tarjeta y el botón tendrán esquinas redondeadas.",
                ejercicio: "Haz un botón completamente redondeado."
            },
            {
                titulo: "9. Espacios: margin y padding",
                explicacion: "margin crea espacio exterior alrededor de un elemento. padding crea espacio interior entre el contenido y el borde.",
                uso: "Puedes indicar distancias en píxeles.",
                codigo: '.tarjeta {\n    margin: 20px;\n    padding: 25px;\n}',
                resultado: "La tarjeta tendrá espacio por fuera y también por dentro.",
                ejercicio: "Crea una tarjeta con 30px de padding y 15px de margin."
            },
            {
                titulo: "10. Organización: display",
                explicacion: "display permite decidir cómo se muestran los elementos. Por ejemplo, en bloque, en línea o como una caja flexible.",
                uso: "Algunos valores habituales son block, inline, flex, grid y none.",
                codigo: '.contenedor {\n    display: flex;\n    gap: 20px;\n}\n\n.oculto {\n    display: none;\n}',
                resultado: "Los elementos del contenedor se colocarán en una fila con separación. La clase oculto esconderá un elemento.",
                ejercicio: "Crea tres tarjetas dentro de un contenedor flex."
            },
            {
                titulo: "11. Efectos: hover y transition",
                explicacion: "hover aplica estilos cuando pasas el ratón por encima. transition hace que los cambios sean suaves.",
                uso: "Se utiliza :hover después del selector y transition dentro del elemento.",
                codigo: '.boton {\n    background: purple;\n    transition: 0.3s;\n}\n\n.boton:hover {\n    background: blue;\n    transform: scale(1.08);\n}',
                resultado: "Al pasar el ratón por encima, el botón cambia de color y aumenta de tamaño suavemente.",
                ejercicio: "Haz que una tarjeta se agrande cuando pases el ratón."
            },
            {
                titulo: "12. Animaciones: @keyframes",
                explicacion: "Las animaciones permiten que un elemento cambie de apariencia o posición con el tiempo.",
                uso: "Primero defines los pasos de la animación con @keyframes y después la aplicas mediante animation.",
                codigo: '@keyframes aparecer {\n    from {\n        opacity: 0;\n        transform: translateY(20px);\n    }\n    to {\n        opacity: 1;\n        transform: translateY(0);\n    }\n}\n\n.tarjeta {\n    animation: aparecer 1s ease;\n}',
                resultado: "La tarjeta aparecerá poco a poco mientras sube ligeramente.",
                ejercicio: "Crea una animación que haga aparecer un título suavemente."
            }
        ]
    },

    JavaScript: {
        icono: "🟡",
        descripcion: "Aprende a programar acciones, botones y funciones interactivas.",
        lecciones: [
            {
                titulo: "1. ¿Qué es JavaScript?",
                explicacion: "JavaScript es un lenguaje de programación que permite añadir comportamiento a las páginas web.",
                uso: "Se puede escribir dentro de una etiqueta script o en un archivo .js.",
                codigo: 'alert("¡Hola, mundo!");',
                resultado: "El navegador muestra una ventana con el mensaje Hola, mundo.",
                ejercicio: "Cambia el mensaje por Estoy aprendiendo JavaScript."
            },
            {
                titulo: "2. Variables: let y const",
                explicacion: "Las variables permiten guardar información para utilizarla después. let permite cambiar su valor y const sirve para valores que no reasignaremos.",
                uso: "Se escribe la palabra let o const, el nombre de la variable y su valor.",
                codigo: 'let nombre = "Carlos";\nlet edad = 15;\n\nconst ciudad = "Barcelona";\n\nconsole.log(nombre);\nconsole.log(edad);',
                resultado: "La consola muestra el nombre y la edad guardados.",
                ejercicio: "Crea una variable con tu nombre y otra con tu videojuego favorito."
            },
            {
                titulo: "3. Tipos de datos",
                explicacion: "JavaScript trabaja con diferentes tipos de datos: textos, números, valores verdaderos o falsos y otros.",
                uso: "Los textos van entre comillas, los números no necesitan comillas y los valores booleanos son true o false.",
                codigo: 'let nombre = "Alex";\nlet puntos = 100;\nlet conectado = true;\n\nconsole.log(typeof nombre);\nconsole.log(typeof puntos);',
                resultado: "typeof permite conocer el tipo de dato de una variable.",
                ejercicio: "Crea un texto, un número y una variable que tenga el valor true."
            },
            {
                titulo: "4. Operaciones",
                explicacion: "Puedes realizar operaciones matemáticas con JavaScript.",
                uso: "Los símbolos principales son +, -, *, / y %.",
                codigo: 'let numero1 = 10;\nlet numero2 = 5;\n\nconsole.log(numero1 + numero2);\nconsole.log(numero1 - numero2);\nconsole.log(numero1 * numero2);\nconsole.log(numero1 / numero2);',
                resultado: "La consola muestra 15, 5, 50 y 2.",
                ejercicio: "Crea dos variables y calcula su suma y multiplicación."
            },
            {
                titulo: "5. Condiciones: if y else",
                explicacion: "Las condiciones permiten ejecutar diferentes instrucciones dependiendo de si algo es verdadero o falso.",
                uso: "if comprueba una condición y else ejecuta otra alternativa.",
                codigo: 'let edad = 18;\n\nif (edad >= 18) {\n    console.log("Mayor de edad");\n} else {\n    console.log("Menor de edad");\n}',
                resultado: "El programa comprueba la edad y muestra el mensaje correspondiente.",
                ejercicio: "Crea una condición que compruebe si un número es mayor que 10."
            },
            {
                titulo: "6. Bucles: for",
                explicacion: "Los bucles permiten repetir instrucciones varias veces sin tener que escribirlas una por una.",
                uso: "for utiliza un contador, una condición y un cambio del contador.",
                codigo: 'for (let i = 1; i <= 5; i++) {\n    console.log("Número " + i);\n}',
                resultado: "La consola muestra los números del 1 al 5.",
                ejercicio: "Crea un bucle que muestre los números del 1 al 10."
            },
            {
                titulo: "7. Funciones",
                explicacion: "Las funciones agrupan instrucciones para poder ejecutarlas cuando las necesitemos.",
                uso: "Se utiliza function, un nombre y unos paréntesis.",
                codigo: 'function saludar() {\n    alert("¡Hola!");\n}\n\nsaludar();',
                resultado: "Al ejecutar la función aparece un mensaje.",
                ejercicio: "Crea una función que muestre tu nombre."
            },
            {
                titulo: "8. Botones y onclick",
                explicacion: "JavaScript puede detectar cuando una persona pulsa un botón y ejecutar una función.",
                uso: "En HTML puedes utilizar onclick para llamar a una función de JavaScript.",
                codigo: '<button onclick="saludar()">Pulsa aquí</button>\n\n<script>\nfunction saludar() {\n    alert("¡Has pulsado!");\n}\n</script>',
                resultado: "Al pulsar el botón aparece un mensaje.",
                ejercicio: "Crea un botón que muestre un mensaje diferente."
            },
            {
                titulo: "9. Cambiar HTML con JavaScript",
                explicacion: "JavaScript puede seleccionar elementos de HTML y modificar su contenido.",
                uso: "getElementById busca un elemento por su identificador y textContent cambia su texto.",
                codigo: '<h1 id="titulo">Hola</h1>\n<button onclick="cambiar()">Cambiar texto</button>\n\n<script>\nfunction cambiar() {\n    document.getElementById("titulo").textContent = "¡Bienvenido!";\n}\n</script>',
                resultado: "Al pulsar el botón, el título cambia.",
                ejercicio: "Crea un botón que cambie el texto de un párrafo."
            },
            {
                titulo: "10. Sonidos",
                explicacion: "JavaScript permite reproducir sonidos utilizando audio o generar sonidos sencillos mediante Web Audio API.",
                uso: "Puedes utilizar un archivo de sonido con Audio. También puedes generar un tono con un oscilador.",
                codigo: 'function reproducirSonido() {\n    const audio = new Audio("sonido.mp3");\n    audio.play();\n}\n\n// También puedes generar un tono:\nfunction tono() {\n    const ctx = new AudioContext();\n    const oscilador = ctx.createOscillator();\n    oscilador.connect(ctx.destination);\n    oscilador.start();\n    oscilador.stop(ctx.currentTime + 0.2);\n}',
                resultado: "El primer ejemplo reproduce un archivo sonido.mp3. El segundo genera un tono corto. El archivo debe existir y el navegador puede exigir una interacción del usuario.",
                ejercicio: "Crea un botón que reproduzca un sonido cuando lo pulses."
            }
        ]
    }
};

// =====================================
// SONIDO
// =====================================

function sonido() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const oscilador = ctx.createOscillator();
        const volumen = ctx.createGain();

        oscilador.connect(volumen);
        volumen.connect(ctx.destination);

        oscilador.frequency.value = 650;
        volumen.gain.value = 0.06;

        oscilador.start();
        oscilador.stop(ctx.currentTime + 0.08);
        oscilador.onended = () => ctx.close();
    } catch (error) {
        console.log("Sonido no disponible");
    }
}

// =====================================
// REGISTRO E INICIO DE SESION
// =====================================

function registrarse() {
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;

    const mensaje = document.getElementById("mensaje");

    if (!usuario || !password) {
        mensaje.textContent = "Rellena todos los campos.";
        return;
    }

    const cuentas = JSON.parse(localStorage.getItem("cuentas") || "{}");

    if (cuentas[usuario]) {
        mensaje.textContent = "Ese usuario ya existe.";
        return;
    }

    cuentas[usuario] = password;
    localStorage.setItem("cuentas", JSON.stringify(cuentas));

    mensaje.textContent = "Cuenta creada. Ahora inicia sesión.";
    sonido();
}

function iniciarSesion() {
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;

    const cuentas = JSON.parse(localStorage.getItem("cuentas") || "{}");

    if (!usuario || cuentas[usuario] !== password) {
        document.getElementById("mensaje").textContent =
            "Usuario o contraseña incorrectos.";
        return;
    }

    usuarioActual = usuario;
    localStorage.setItem("usuarioActual", usuario);

    cargarProgreso();

    document.getElementById("login").classList.add("oculto");
    document.getElementById("app").classList.remove("oculto");

    document.getElementById("saludo").textContent =
        "¡Bienvenido, " + usuario + "!";

    document.getElementById("nombrePerfil").textContent = usuario;

    mostrarPagina("inicio");
    sonido();
}

function cerrarSesion() {
    localStorage.removeItem("usuarioActual");
    usuarioActual = null;
    completados = [];

    document.getElementById("app").classList.add("oculto");
    document.getElementById("login").classList.remove("oculto");

    document.getElementById("usuario").value = "";
    document.getElementById("password").value = "";
    document.getElementById("mensaje").textContent = "";

    sonido();
}

// =====================================
// NAVEGACION
// =====================================

function mostrarPagina(id) {
    document.querySelectorAll(".pagina").forEach(pagina => {
        pagina.classList.add("oculto");
    });

    document.getElementById(id).classList.remove("oculto");
    sonido();

    if (id === "progreso") actualizarProgreso();
    if (id === "perfil") actualizarPerfil();
}

function mostrarCursos() {
    mostrarPagina("cursos");
    construirCursos();
}

function construirCursos() {
    const contenedor = document.getElementById("listaCursos");
    contenedor.innerHTML = "";

    Object.keys(cursos).forEach(nombre => {
        const curso = cursos[nombre];

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        const titulo = document.createElement("h2");
        titulo.textContent = curso.icono + " " + nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = curso.descripcion;

        const cantidad = document.createElement("p");
        cantidad.textContent = curso.lecciones.length + " lecciones";

        const boton = document.createElement("button");
        boton.textContent = "Ver curso →";
        boton.onclick = () => abrirTemario(nombre);

        tarjeta.append(titulo, descripcion, cantidad, boton);
        contenedor.appendChild(tarjeta);
    });
}

// =====================================
// TEMARIO
// =====================================

function abrirTemario(nombre) {
    cursoActual = nombre;

    document.getElementById("tituloTemario").textContent =
        cursos[nombre].icono + " Curso de " + nombre;

    document.getElementById("descripcionTemario").textContent =
        cursos[nombre].descripcion;

    const lista = document.getElementById("listaLecciones");
    lista.innerHTML = "";

    cursos[nombre].lecciones.forEach((leccion, indice) => {
        const boton = document.createElement("button");
        boton.className = "leccion-boton";

        const clave = nombre + ":" + indice;
        const terminada = completados.includes(clave);

        boton.textContent =
            (terminada ? "✓ " : "📖 ") + leccion.titulo;

        boton.onclick = () => abrirLeccion(indice);

        lista.appendChild(boton);
    });

    mostrarPagina("temario");
}

function volverTemario() {
    abrirTemario(cursoActual);
}

// =====================================
// ABRIR UNA LECCION
// =====================================

function abrirLeccion(indice) {
    leccionActual = indice;

    const leccion = cursos[cursoActual].lecciones[indice];

    document.getElementById("categoriaLeccion").textContent =
        "CURSO DE " + cursoActual.toUpperCase();

    document.getElementById("tituloLeccion").textContent =
        leccion.titulo;

    document.getElementById("explicacionLeccion").textContent =
        leccion.explicacion;

    document.getElementById("usoLeccion").textContent =
        leccion.uso;

    document.getElementById("codigoLeccion").textContent =
        leccion.codigo;

    document.getElementById("resultadoLeccion").textContent =
        leccion.resultado;

    document.getElementById("ejercicioLeccion").textContent =
        leccion.ejercicio;

    mostrarPagina("leccion");
}

// =====================================
// COMPLETAR LECCIONES
// =====================================

function completarLeccion() {
    const clave = cursoActual + ":" + leccionActual;

    if (!completados.includes(clave)) {
        completados.push(clave);
        guardarProgreso();
    }

    sonido();
    abrirTemario(cursoActual);
}

function siguienteLeccion() {
    const total = cursos[cursoActual].lecciones.length;

    if (leccionActual < total - 1) {
        abrirLeccion(leccionActual + 1);
    } else {
        alert("¡Has llegado al final de este curso!");
        abrirTemario(cursoActual);
    }
}

// =====================================
// PROGRESO INDIVIDUAL
// =====================================

function cargarProgreso() {
    completados = JSON.parse(
        localStorage.getItem("progreso_" + usuarioActual) || "[]"
    );
}

function guardarProgreso() {
    localStorage.setItem(
        "progreso_" + usuarioActual,
        JSON.stringify(completados)
    );
}

function actualizarProgreso() {
    let total = 0;

    Object.values(cursos).forEach(curso => {
        total += curso.lecciones.length;
    });

    const porcentaje = Math.round(completados.length / total * 100);

    document.getElementById("textoProgreso").textContent =
        "Has completado " + completados.length + " de " + total + " lecciones.";

    document.getElementById("relleno").style.width =
        porcentaje + "%";

    document.getElementById("porcentaje").textContent =
        porcentaje + "% completado";
}

function actualizarPerfil() {
    document.getElementById("nombrePerfil").textContent =
        usuarioActual;

    document.getElementById("cursosPerfil").textContent =
        "Lecciones completadas: " + completados.length;
}

// =====================================
// RECUPERAR SESION
// =====================================

function recuperarSesion() {
    if (!usuarioActual) return;

    const cuentas = JSON.parse(localStorage.getItem("cuentas") || "{}");

    if (!cuentas[usuarioActual]) {
        localStorage.removeItem("usuarioActual");
        usuarioActual = null;
        return;
    }

    cargarProgreso();

    document.getElementById("login").classList.add("oculto");
    document.getElementById("app").classList.remove("oculto");

    document.getElementById("saludo").textContent =
        "¡Bienvenido, " + usuarioActual + "!";

    document.getElementById("nombrePerfil").textContent =
        usuarioActual;

    mostrarPagina("inicio");
}

recuperarSesion();
