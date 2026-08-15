//------------------ KRONOS - PANEL ADMINISTRADOR -------------------
//--------------- USUARIO ACTIVO --------------

const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
if (usuario) {
    document.getElementById("adminNombre").textContent =
        usuario.fullname;
    document.getElementById("adminUsuario").textContent =
        usuario.username;
    document.getElementById("adminCorreo").textContent =
        usuario.email;
    document.getElementById("adminDocumento").textContent =
        usuario.document;
    document.getElementById("adminTelefono").textContent =
        usuario.phone;
    document.getElementById("adminDireccion").textContent =
        usuario.address;
    document.getElementById("adminRol").textContent =
        usuario.role;

    const avatarPorSexo = usuario.sex === "Femenino"
        ? "../../Assets/Imagenes/Avatar 1.png"
        : usuario.sex === "Masculino"
            ? "../../Assets/Imagenes/Avatar 2.png"
            : null;

    const fotoTopbar = document.getElementById("adminFoto");
    const fotoPerfil = document.getElementById("perfilFoto");

    if (avatarPorSexo && fotoTopbar) fotoTopbar.src = avatarPorSexo;
    if (avatarPorSexo && fotoPerfil) fotoPerfil.src = avatarPorSexo;
}

//----------------- SALUDO ------------------

const saludo = document.getElementById("saludo");
const hora = new Date().getHours();
if (saludo) {
    if (hora < 12) {
        saludo.innerHTML = "☀️ Buenos días";
    }

    else if (hora < 18) {
        saludo.innerHTML = "🌤️ Buenas tardes";
    }

    else {
        saludo.innerHTML = "🌙 Buenas noches";
    }
}

//------------------- FECHA --------------

const fecha = document.getElementById("fechaActual");
if (fecha) {
    fecha.innerHTML = new Date().toLocaleDateString("es-CO", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

//--------------- HORA ----------------

function actualizarHora() {
    const reloj = document.getElementById("horaActual");
    if (reloj) {
        reloj.innerHTML = new Date().toLocaleTimeString("es-CO");
    }
}

setInterval(actualizarHora, 1000);
actualizarHora();

//-------------------- TOTAL USUARIOS ----------------

const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
const total = document.getElementById("totalUsuarios");
if (total) {
    total.innerHTML = usuarios.length;
}

//------------------- DATOS ESTADÍSTICOS --------------

const tablaUsuarios = document.getElementById("usuariosRegistrados");
const contadorUsuarios = document.getElementById("usuariosContador");

if (tablaUsuarios) {
    tablaUsuarios.replaceChildren();

    if (usuarios.length === 0) {
        const filaVacia = document.createElement("tr");
        const celdaVacia = document.createElement("td");
        celdaVacia.colSpan = 6;
        celdaVacia.className = "empty-users";
        celdaVacia.textContent = "No hay usuarios registrados todavía.";
        filaVacia.appendChild(celdaVacia);
        tablaUsuarios.appendChild(filaVacia);
    } else {
        usuarios.forEach((usuarioRegistrado) => {
            const fila = document.createElement("tr");
            const datos = [
                usuarioRegistrado.fullname || "Sin nombre",
                usuarioRegistrado.username || "—",
                usuarioRegistrado.email || "—",
                usuarioRegistrado.phone || "—",
                usuarioRegistrado.document || "—",
                usuarioRegistrado.role || "—"
            ];

            datos.forEach((dato, indice) => {
                const celda = document.createElement("td");

                if (indice === 5) {
                    const rol = document.createElement("span");
                    rol.className = "role-badge";
                    rol.textContent = dato;
                    celda.appendChild(rol);
                } else {
                    celda.textContent = dato;
                }

                fila.appendChild(celda);
            });

            tablaUsuarios.appendChild(fila);
        });
    }
}

if (contadorUsuarios) {
    contadorUsuarios.textContent = `${usuarios.length} ${usuarios.length === 1 ? "usuario" : "usuarios"}`;
}

const equipos = document.getElementById("totalEquipos");
if (equipos) {
    equipos.innerHTML = 168;
}

//--------------- FRASES -----------------

const frases = [
    "El éxito es la suma de pequeños esfuerzos diarios.",
    "La disciplina supera al talento.",
    "Cada problema tiene una solución.",
    "La constancia vence cualquier obstáculo.",
    "La organización es la clave del éxito.",
    "Hoy es un gran día para avanzar.",
    "Los pequeños cambios generan grandes resultados."
];

const frase = document.getElementById("fraseDia");
if (frase) {
    const numero = Math.floor(Math.random() * frases.length);
    frase.innerHTML = frases[numero];

}

//-----------------------------
// CHART.JS
//-----------------------------

const canvas = document.getElementById("graficoServicios");
if (canvas) {
    new Chart(canvas, {
        type: "bar",
        data: {
            labels: [
                "Enero",
                "Febrero",
                "Marzo",
                "Abril",
                "Mayo",
                "Junio"
            ],

            datasets: [{
                label: "Servicios",
                data: [35, 48, 60, 54, 71, 90],
                backgroundColor: [
                    "#7f8a9a",
                    "#a3b7ae",
                    "#7d756e",
                    "#b4a7cc",
                    "#acbcb7",
                    "#4f4a4a"
                ],
                borderRadius: 10
            }]
        },

        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

//----------- CERRAR SESIÓN -----------------

const cerrar = document.getElementById("cerrarSesion");
if (cerrar) {
    cerrar.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.removeItem("usuarioActivo");
        window.location.href = "../../Pages/Login.html";
    });
}