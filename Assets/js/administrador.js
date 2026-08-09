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

/*------------------- SISTEMA DE NOTIFICACIONES - KRONOS -----------*/

document.addEventListener("DOMContentLoaded", () => {
    const notificationBtn = document.getElementById("notificationBtn");
    const notificationPanel = document.getElementById("notificationPanel");
    const notificationCount = document.getElementById("notificationCount");
    const notificationSubtitle = document.getElementById("notificationSubtitle");
    const newNotificationCount = document.getElementById("newNotificationCount");
    const oldNotificationCount = document.getElementById("oldNotificationCount");
    const newNotifications = document.getElementById("newNotifications");
    const oldNotifications = document.getElementById("oldNotifications");
    const markAllRead = document.getElementById("markAllRead");

    if (
        !notificationBtn ||
        !notificationPanel ||
        !notificationCount ||
        !newNotifications ||
        !oldNotifications
    ) {

        console.warn(
            "KRONOS: No se encontraron los elementos de notificaciones."
        );
        return;
    }

    let notifications =
        JSON.parse(
            localStorage.getItem("kronosNotifications")
        ) || [];

    /*-----------NOTIFICACIONES - EJEMPLLO--------*/

    if (notifications.length === 0) {
        notifications = [
            {
                id: 1,
                title: "Nuevo usuario registrado",
                message:
                    "Se ha registrado un nuevo usuario en el sistema KRONOS.",
                type: "success",
                icon: "fa-user-plus",
                date: "Hace 5 minutos",
                read: false
            },

            {
                id: 2,
                title: "Equipo registrado",
                message:
                    "Se ha registrado un nuevo equipo para diagnóstico.",
                type: "info",
                icon: "fa-laptop",
                date: "Hace 20 minutos",
                read: false
            },

            {
                id: 3,
                title: "Inventario",
                message:
                    "Existen repuestos que se encuentran con bajo stock.",
                type: "warning",
                icon: "fa-boxes-stacked",
                date: "Hace 1 hora",
                read: false
            },

            {
                id: 4,
                title: "Orden finalizada",
                message:
                    "Una orden de servicio ha sido finalizada correctamente.",
                type: "success",
                icon: "fa-file-circle-check",
                date: "Hace 2 horas",
                read: true
            },

            {
                id: 5,
                title: "Seguimiento",
                message:
                    "3 equipos llevan más de 7 días en reparación.",
                type: "danger",
                icon: "fa-user-clock",
                date: "Ayer",
                read: true
            }
        ];

        guardarNotificaciones();
    }

    /*------------------ MOSTRAR NOTIFICACIONES ---------------- */

    function mostrarNotificaciones() {
        newNotifications.innerHTML = "";
        oldNotifications.innerHTML = "";

        const nuevas =
            notifications.filter(
                notificacion => !notificacion.read
            );

        const viejas =
            notifications.filter(
                notificacion => notificacion.read
            );


        newNotificationCount.textContent = nuevas.length;
        oldNotificationCount.textContent = viejas.length;
        notificationCount.textContent = nuevas.length;
        notificationSubtitle.textContent = nuevas.length === 1
                ? "1 nueva"
                : `${nuevas.length} nuevas`;

        if (nuevas.length === 0) {
            notificationCount.style.display = "none";
        } else {

            notificationCount.style.display = "flex";
        }

        if (nuevas.length === 0) {
            newNotifications.innerHTML = `
                <div class="empty-notifications">
                    <i class="fas fa-check-circle"></i>
                    <p>
                        No tienes notificaciones nuevas.
                    </p>
                </div>
            `;
        } else {

            nuevas.forEach(notificacion => {
                newNotifications.appendChild(
                    crearNotificacion(notificacion)
                );
            });
        }

        if (viejas.length === 0) {
            oldNotifications.innerHTML = `
                <div class="empty-notifications">
                    <i class="fas fa-bell-slash"></i>
                    <p>
                        No hay notificaciones anteriores.
                    </p>
                </div>
            `;
        } else {

            viejas.forEach(notificacion => {
                oldNotifications.appendChild(
                    crearNotificacion(notificacion)
                );
            });
        }
    }

    function crearNotificacion(notificacion) {
        const elemento =
            document.createElement("div");
        elemento.className =
            `notification-item ${notificacion.read ? "old" : "new"}`;
        elemento.dataset.id =
            notificacion.id;
        elemento.innerHTML = `
            <div class="notification-item-icon ${notificacion.type}">
                <i class="fas ${notificacion.icon}"></i>
            </div>
            <div class="notification-item-content">
                <strong>
                    ${notificacion.title}
                </strong>
                <p>
                    ${notificacion.message}
                </p>
                <span class="notification-time">
                    ${notificacion.date}
                </span>
            </div>
            ${!notificacion.read
                ? `
                    <span class="notification-new-dot"></span>
                  `
                : ""
            }
        `;


        elemento.addEventListener(
            "click",
            () => {
                marcarComoLeida(
                    notificacion.id
                );
            }
        );

        return elemento;
    }

    function marcarComoLeida(id) {
        const notificacion =
            notifications.find(
                item => item.id === id
            );


        if (!notificacion) {
            return;
        }

        if (notificacion.read) {
            return;
        }

        notificacion.read = true;
        guardarNotificaciones();
        mostrarNotificaciones();
    }

    if (markAllRead) {
        markAllRead.addEventListener(
            "click",
            (event) => {
                event.stopPropagation();
                notifications.forEach(
                    notificacion => {
                        notificacion.read = true;
                    }
                );

                guardarNotificaciones();
                mostrarNotificaciones();
            }
        );
    }

    notificationBtn.addEventListener(
        "click",
        (event) => {
            event.stopPropagation();
            notificationPanel.classList.toggle(
                "active"
            );
        }
    );

    notificationPanel.addEventListener(
        "click",
        (event) => {
            event.stopPropagation();
        }
    );

    document.addEventListener(
        "click",
        () => {
            notificationPanel.classList.remove(
                "active"
            );
        }
    );

    function guardarNotificaciones() {
        localStorage.setItem(
            "kronosNotifications",
            JSON.stringify(notifications)
        );
    }

    window.crearNotificacionKronos =
        function (
            titulo,
            mensaje,
            tipo = "info",
            icono = "fa-bell"
        ) {

            const nuevaNotificacion = {
                id:
                    Date.now(),
                title:
                    titulo,
                message:
                    mensaje,
                type:
                    tipo,
                icon:
                    icono,
                date:
                    "Ahora",
                read:
                    false

            };

            notifications.unshift(
                nuevaNotificacion
            );

            guardarNotificaciones();
            mostrarNotificaciones();
            notificationPanel.classList.add(
                "active"
            );
        };

    mostrarNotificaciones();
});
