//-------------- PANEL INVENTARIO - KRONOS -------------
//----------------- FECHA --------------//

const fecha = document.getElementById("fechaActual");
if (fecha) {
    const hoy = new Date();
    fecha.innerHTML = hoy.toLocaleDateString("es-CO", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

//------------------- USUARIO --------------//

const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (usuario) {
    const nombre = document.getElementById("inventarioNombre");
    const correo = document.getElementById("inventarioCorreo");
    const saludo = document.getElementById("saludo");
    if (nombre) {
        nombre.innerHTML = usuario.fullname;
    }
    if (correo) {
        correo.innerHTML = usuario.email;
    }
    if (saludo) {
        saludo.innerHTML = "¡Bienvenido(a), " + usuario.fullname + "!";
    }
}

//----------------- FRASES ----------------//

const frases = [
    "Un inventario organizado evita pérdidas y mejora la productividad.",
    "Cada producto registrado correctamente es una decisión inteligente.",
    "La organización de hoy evita problemas mañana.",
    "La precisión en el inventario es la base de un excelente servicio.",
    "Controlar el inventario es controlar el crecimiento de la empresa.",
    "El éxito comienza con un buen orden.",
    "La calidad también se refleja en la organización."
];

const fraseDia = document.getElementById("fraseDia");
if (fraseDia) {
    const indice = Math.floor(Math.random() * frases.length);
    fraseDia.innerHTML = frases[indice];
}

//-------------------- SALUDO -----------------//

const hora = new Date().getHours();
const saludo = document.getElementById("saludo");
if (saludo && usuario) {
    let mensaje = "";
    if (hora < 12) {
        mensaje = "¡Buenos días, " + usuario.fullname + "!";
    }
    else if (hora < 18) {
        mensaje = "¡Buenas tardes, " + usuario.fullname + "!";
    }
    else {
        mensaje = "¡Buenas noches, " + usuario.fullname + "!";
    }
    saludo.innerHTML = mensaje;
}

//-------------------- CERRAR SESIÓN -----------------//

const cerrarSesion = document.getElementById("cerrarSesion");
if (cerrarSesion) {
    cerrarSesion.addEventListener("click", function (e) {
        e.preventDefault();
        const salir = confirm("¿Desea cerrar sesión?");
        if (salir) {
            localStorage.removeItem("usuarioActivo");
            window.location.href = "../../Pages/Login.html";
        }
    });
}

