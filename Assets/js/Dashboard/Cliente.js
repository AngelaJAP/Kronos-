const clienteActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
const fechaCliente = document.getElementById("fechaCliente");

if (fechaCliente) fechaCliente.textContent = new Date().toLocaleDateString("es-CO", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

if (clienteActivo) {
    const nombre = clienteActivo.fullname || clienteActivo.username || "Cliente";
    document.getElementById("saludoCliente").textContent = `Hola, ${nombre}`;
    document.getElementById("clienteNombre").textContent = nombre;
    document.getElementById("clienteCorreo").textContent = clienteActivo.email || "cliente@kronos.com";
}

document.getElementById("cerrarSesionCliente")?.addEventListener("click", (evento) => {
    evento.preventDefault();
    localStorage.removeItem("usuarioActivo");
    window.location.href = "../Login.html";
});


/* ----------------------------------------------------------=========
   SISTEMA DE NOTIFICACIONES - KRONOS
----------------------------------------------------------========= */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------------------------=====
    // ELEMENTOS DEL DOM
    // ----------------------------------------------------------=====

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");

    const notificationCount =
        document.getElementById("notificationCount");

    const notificationSubtitle =
        document.getElementById("notificationSubtitle");

    const newNotificationCount =
        document.getElementById("newNotificationCount");

    const oldNotificationCount =
        document.getElementById("oldNotificationCount");

    const newNotifications =
        document.getElementById("newNotifications");

    const oldNotifications =
        document.getElementById("oldNotifications");

    const markAllRead =
        document.getElementById("markAllRead");


    // ----------------------------------------------------------=====
    // VERIFICAR QUE EXISTAN LOS ELEMENTOS
    // ----------------------------------------------------------=====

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


    // ----------------------------------------------------------=====
    // CARGAR NOTIFICACIONES
    // ----------------------------------------------------------=====

    let notifications =
        JSON.parse(
            localStorage.getItem("kronosNotifications")
        ) || [];


    // ----------------------------------------------------------=====
    // NOTIFICACIONES DE EJEMPLO
    //
    // Solo se crean si no existen notificaciones guardadas.
    // ----------------------------------------------------------=====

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


    // ----------------------------------------------------------=====
    // MOSTRAR NOTIFICACIONES
    // ----------------------------------------------------------=====

    function mostrarNotificaciones() {

        // Limpiar contenedores

        newNotifications.innerHTML = "";

        oldNotifications.innerHTML = "";


        // Separar nuevas y viejas

        const nuevas =
            notifications.filter(
                notificacion => !notificacion.read
            );


        const viejas =
            notifications.filter(
                notificacion => notificacion.read
            );


        // ----------------------------------------------------------=
        // CONTADORES
        // ----------------------------------------------------------=

        newNotificationCount.textContent =
            nuevas.length;

        oldNotificationCount.textContent =
            viejas.length;


        notificationCount.textContent =
            nuevas.length;


        notificationSubtitle.textContent =
            nuevas.length === 1
                ? "1 nueva"
                : `${nuevas.length} nuevas`;


        // ----------------------------------------------------------=
        // OCULTAR NUMERO SI NO HAY NUEVAS
        // ----------------------------------------------------------=

        if (nuevas.length === 0) {

            notificationCount.style.display = "none";

        } else {

            notificationCount.style.display = "flex";

        }


        // ----------------------------------------------------------=
        // MOSTRAR NUEVAS
        // ----------------------------------------------------------=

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
        const elemento = document.createElement("div");
        elemento.className = `notification-item ${notificacion.read ? "old" : "new"}`;
        elemento.dataset.id = notificacion.id;
        elemento.innerHTML = `
            <div class="notification-item-icon ${notificacion.type}">

                <i class="fas ${notificacion.icon}"></i>
            </div>
            <div class="notification-item-content">
                <strong>${notificacion.title}</strong>                  
                <p>${notificacion.message}</p>
                <span class="notification-time">${notificacion.date}</span>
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
