// ----------------------------------------------------------============
// KRONOS
// MENÚ DINÁMICO POR ROL
// ----------------------------------------------------------============
//
// Este archivo:
// 1. Obtiene el usuario activo.
// 2. Detecta su rol.
// 3. Genera automáticamente el menú.
// 4. Muestra nombre, rol y avatar.
// 5. Marca la página actual.
// 6. Permite cerrar sesión.
//
// ----------------------------------------------------------============


document.addEventListener("DOMContentLoaded", function () {


    // ----------------------------------------------------------========
    // 1. OBTENER USUARIO ACTIVO
    // ----------------------------------------------------------========

    let usuarioActivo = null;

    try {

        const datosUsuario =
            localStorage.getItem("usuarioActivo");

        if (datosUsuario) {

            usuarioActivo =
                JSON.parse(datosUsuario);

        }

    } catch (error) {

        console.error(
            "KRONOS: Error al leer usuarioActivo.",
            error
        );

    }


    // ----------------------------------------------------------========
    // 2. VERIFICAR SI EXISTE SESIÓN
    // ----------------------------------------------------------========

    if (!usuarioActivo) {

        console.warn(
            "KRONOS: No hay un usuario activo."
        );

        window.location.href =
            obtenerRutaLogin();

        return;
    }


    // ----------------------------------------------------------========
    // 3. OBTENER ELEMENTOS DEL HTML
    // ----------------------------------------------------------========

    const menuPrincipal =
        document.getElementById("menuPrincipal");

    const nombreArea =
        document.getElementById("nombreArea");

    const headerNombre =
        document.getElementById("headerNombre");

    const headerRol =
        document.getElementById("headerRol");

    const headerAvatar =
        document.getElementById("headerAvatar");


    // ----------------------------------------------------------========
    // 4. OBTENER INFORMACIÓN DEL USUARIO
    // ----------------------------------------------------------========

    const nombreUsuario =
        usuarioActivo.fullname ||
        usuarioActivo.username ||
        "Usuario";

    const rolUsuario =
        usuarioActivo.role ||
        "Cliente";

    const sexoUsuario =
        usuarioActivo.sex ||
        "";


    // ----------------------------------------------------------========
    // 5. MOSTRAR USUARIO EN EL TOPBAR
    // ----------------------------------------------------------========

    if (headerNombre) {

        headerNombre.textContent =
            nombreUsuario;

    }


    if (headerRol) {

        headerRol.textContent =
            rolUsuario;

    }


    // ----------------------------------------------------------========
    // 6. DETERMINAR AVATAR SEGÚN SEXO
    // ----------------------------------------------------------========

    let avatarUsuario =
        "../../Assets/Imagenes/Avatar 2.png";


    if (
        sexoUsuario.toLowerCase() ===
        "femenino"
    ) {

        avatarUsuario =
            "../../Assets/Imagenes/Avatar 1.png";

    }

    else if (
        sexoUsuario.toLowerCase() ===
        "masculino"
    ) {

        avatarUsuario =
            "../../Assets/Imagenes/Avatar 2.png";

    }


    if (headerAvatar) {

        headerAvatar.src =
            avatarUsuario;

        headerAvatar.alt =
            `Avatar de ${nombreUsuario}`;

    }


    // ----------------------------------------------------------========
    // 7. CONFIGURACIÓN DE MENÚS POR ROL
    // ----------------------------------------------------------========

    const menus = {


        // ----------------------------------------------------------====
        // ADMINISTRADOR
        // ----------------------------------------------------------====

        "Administrador": {

            area: "Administración",

            items: [

                {
                    nombre: "Inicio",
                    icono: "fa-house",
                    ruta: "Dashboard/Administrador.html"
                },

                {
                    nombre: "Mi Perfil",
                    icono: "fa-user",
                    ruta: "Perfil.html"
                },

                {
                    nombre: "Usuarios",
                    icono: "fa-users",
                    ruta: "Usuarios.html"
                },

                {
                    nombre: "Equipos",
                    icono: "fa-laptop",
                    ruta: "Equipos.html"
                },

                {
                    nombre: "Inventario",
                    icono: "fa-boxes-stacked",
                    ruta: "Inventario.html"
                },

                {
                    nombre: "Órdenes de Servicio",
                    icono: "fa-clipboard-list",
                    ruta: "OrdenesServicio.html"
                },

                {
                    nombre: "Reportes",
                    icono: "fa-chart-column",
                    ruta: "Reportes.html"
                },

                {
                    nombre: "Configuración",
                    icono: "fa-gear",
                    ruta: "Configuracion.html"
                }

            ]

        },


        // ----------------------------------------------------------====
        // ATENCIÓN AL CLIENTE
        // ----------------------------------------------------------====

        "Atención al Cliente": {

            area: "Atención al Cliente",

            items: [

                {
                    nombre: "Inicio",
                    icono: "fa-house",
                    ruta: "Dashboard/AtencionCliente.html"
                },

                {
                    nombre: "Mi Perfil",
                    icono: "fa-user",
                    ruta: "Perfil.html"
                },

                {
                    nombre: "Clientes",
                    icono: "fa-users",
                    ruta: "Clientes.html"
                },

                {
                    nombre: "Equipos",
                    icono: "fa-laptop",
                    ruta: "Equipos.html"
                },

                {
                    nombre: "Órdenes de Servicio",
                    icono: "fa-clipboard-list",
                    ruta: "OrdenesServicio.html"
                },

                {
                    nombre: "Reportes",
                    icono: "fa-chart-column",
                    ruta: "Reportes.html"
                }

            ]

        },


        // ----------------------------------------------------------====
        // TÉCNICO
        // ----------------------------------------------------------====

        "Técnico": {

            area: "Área Técnica",

            items: [

                {
                    nombre: "Inicio",
                    icono: "fa-house",
                    ruta: "Dashboard/Tecnico.html"
                },

                {
                    nombre: "Mi Perfil",
                    icono: "fa-user",
                    ruta: "Perfil.html"
                },

                {
                    nombre: "Equipos",
                    icono: "fa-laptop",
                    ruta: "Equipos.html"
                },

                {
                    nombre: "Órdenes de Servicio",
                    icono: "fa-clipboard-list",
                    ruta: "OrdenesServicio.html"
                },

                {
                    nombre: "Inventario",
                    icono: "fa-boxes-stacked",
                    ruta: "Inventario.html"
                }

            ]

        },


        // ----------------------------------------------------------====
        // INVENTARIO
        // ----------------------------------------------------------====

        "Inventario": {

            area: "Inventario",

            items: [

                {
                    nombre: "Inicio",
                    icono: "fa-house",
                    ruta: "Dashboard/Inventario.html"
                },

                {
                    nombre: "Mi Perfil",
                    icono: "fa-user",
                    ruta: "Perfil.html"
                },

                {
                    nombre: "Inventario",
                    icono: "fa-boxes-stacked",
                    ruta: "Inventario.html"
                },

                {
                    nombre: "Equipos",
                    icono: "fa-laptop",
                    ruta: "Equipos.html"
                }

            ]

        },


        // ----------------------------------------------------------====
        // CLIENTE
        // ----------------------------------------------------------====

        "Cliente": {

            area: "Cliente",

            items: [

                {
                    nombre: "Inicio",
                    icono: "fa-house",
                    ruta: "Dashboard/Cliente.html"
                },

                {
                    nombre: "Mi Perfil",
                    icono: "fa-user",
                    ruta: "Perfil.html"
                },

                {
                    nombre: "Mis Equipos",
                    icono: "fa-laptop",
                    ruta: "MisEquipos.html"
                },

                {
                    nombre: "Mis Órdenes",
                    icono: "fa-clipboard-list",
                    ruta: "MisOrdenes.html"
                }

            ]

        }

    };


    // ----------------------------------------------------------========
    // 8. BUSCAR MENÚ DEL ROL
    // ----------------------------------------------------------========

    let configuracion =
        menus[rolUsuario];


    // ----------------------------------------------------------========
    // 9. SI EL ROL NO EXISTE
    // ----------------------------------------------------------========

    if (!configuracion) {

        console.warn(
            `KRONOS: El rol "${rolUsuario}" no tiene un menú configurado.`
        );

        configuracion =
            menus["Cliente"];

    }


    // ----------------------------------------------------------========
    // 10. MOSTRAR ÁREA
    // ----------------------------------------------------------========

    if (nombreArea) {

        nombreArea.textContent =
            configuracion.area;

    }


    // ----------------------------------------------------------========
    // 11. CREAR MENÚ
    // ----------------------------------------------------------========

    if (menuPrincipal) {

        // Limpiar menú existente
        menuPrincipal.replaceChildren();


        // Recorrer las opciones
        configuracion.items.forEach(function (item) {


            // ------------------------------------------------
            // CREAR LI
            // ------------------------------------------------

            const li =
                document.createElement("li");


            // ------------------------------------------------
            // CREAR ENLACE
            // ------------------------------------------------

            const enlace =
                document.createElement("a");


            // ------------------------------------------------
            // ASIGNAR RUTA
            // ------------------------------------------------

            enlace.href =
                obtenerRutaPagina(item.ruta);


            // ------------------------------------------------
            // CREAR ICONO
            // ------------------------------------------------

            const icono =
                document.createElement("i");

            icono.className =
                `fa-solid ${item.icono}`;


            // ------------------------------------------------
            // CREAR TEXTO
            // ------------------------------------------------

            const texto =
                document.createElement("span");

            texto.textContent =
                item.nombre;


            // ------------------------------------------------
            // ARMAR ENLACE
            // ------------------------------------------------

            enlace.appendChild(icono);

            enlace.appendChild(texto);


            // ------------------------------------------------
            // AGREGAR ENLACE AL LI
            // ------------------------------------------------

            li.appendChild(enlace);


            // ------------------------------------------------
            // AGREGAR LI AL UL
            // ------------------------------------------------

            menuPrincipal.appendChild(li);


            // ------------------------------------------------
            // VERIFICAR PÁGINA ACTUAL
            // ------------------------------------------------

            if (
                esPaginaActual(item.ruta)
            ) {

                enlace.classList.add(
                    "activo"
                );

            }

        });

    }


    // ----------------------------------------------------------========
    // 12. BOTONES DE CERRAR SESIÓN
    // ----------------------------------------------------------========

    const botonesCerrar =
        document.querySelectorAll(
            ".sidebar-footer, #btnCerrarSesion2"
        );


    botonesCerrar.forEach(function (boton) {

        boton.addEventListener(
            "click",
            function (evento) {

                evento.preventDefault();

                cerrarSesion();

            }
        );

    });


    // ----------------------------------------------------------========
    // 13. FUNCIÓN CERRAR SESIÓN
    // ----------------------------------------------------------========

    function cerrarSesion() {

        // -----------------------------------------------
        // Confirmación
        // -----------------------------------------------

        const confirmar =
            confirm(
                "¿Deseas cerrar tu sesión de KRONOS?"
            );


        if (!confirmar) {

            return;

        }


        // -----------------------------------------------
        // Eliminar sesión
        // -----------------------------------------------

        localStorage.removeItem(
            "usuarioActivo"
        );


        // -----------------------------------------------
        // Ir al Login
        // -----------------------------------------------

        window.location.href =
            obtenerRutaLogin();

    }


    // ----------------------------------------------------------========
    // 14. OBTENER RUTA DE UNA PÁGINA
    // ----------------------------------------------------------========

    function obtenerRutaPagina(rutaDestino) {

        const rutaActual =
            window.location.pathname;


        const partes =
            rutaActual.split("/");


        // -----------------------------------------------
        // Buscar carpeta Pages
        // -----------------------------------------------

        let posicionPages =
            -1;


        for (
            let i = 0;
            i < partes.length;
            i++
        ) {

            if (
                partes[i].toLowerCase() ===
                "pages"
            ) {

                posicionPages =
                    i;

                break;
            }

        }


        // -----------------------------------------------
        // Si no encontró Pages
        // -----------------------------------------------

        if (
            posicionPages === -1
        ) {

            return rutaDestino;

        }


        // -----------------------------------------------
        // Cantidad de carpetas después de Pages
        // -----------------------------------------------

        const cantidadCarpetas =
            partes.length -
            posicionPages -
            2;


        let prefijo = "";


        // -----------------------------------------------
        // Crear ../
        // -----------------------------------------------

        for (
            let i = 0;
            i < cantidadCarpetas;
            i++
        ) {

            prefijo += "../";

        }


        return (
            prefijo +
            rutaDestino
        );

    }


    // ----------------------------------------------------------========
    // 15. OBTENER RUTA DEL LOGIN
    // ----------------------------------------------------------========

    function obtenerRutaLogin() {

        const rutaActual =
            window.location.pathname;


        const partes =
            rutaActual.split("/");


        let posicionPages =
            -1;


        for (
            let i = 0;
            i < partes.length;
            i++
        ) {

            if (
                partes[i].toLowerCase() ===
                "pages"
            ) {

                posicionPages =
                    i;

                break;
            }

        }


        if (
            posicionPages === -1
        ) {

            return "Login.html";

        }


        const cantidadCarpetas =
            partes.length -
            posicionPages -
            2;


        let prefijo = "";


        for (
            let i = 0;
            i < cantidadCarpetas;
            i++
        ) {

            prefijo += "../";

        }


        return (
            prefijo +
            "Login.html"
        );

    }


    // ----------------------------------------------------------========
    // 16. DETECTAR PÁGINA ACTUAL
    // ----------------------------------------------------------========

    function esPaginaActual(rutaDestino) {

        const rutaActual =
            window.location.pathname;


        const partes =
            rutaActual.split("/");


        // -----------------------------------------------
        // Buscar Pages
        // -----------------------------------------------

        let posicionPages =
            -1;


        for (
            let i = 0;
            i < partes.length;
            i++
        ) {

            if (
                partes[i].toLowerCase() ===
                "pages"
            ) {

                posicionPages =
                    i;

                break;
            }

        }


        if (
            posicionPages === -1
        ) {

            return false;

        }


        // -----------------------------------------------
        // Obtener ruta desde Pages
        // -----------------------------------------------

        const rutaDesdePages =
            partes
                .slice(posicionPages + 1)
                .join("/");


        // -----------------------------------------------
        // Comparar
        // -----------------------------------------------

        return (
            normalizarRuta(
                rutaDesdePages
            ) ===
            normalizarRuta(
                rutaDestino
            )
        );

    }


    // ----------------------------------------------------------========
    // 17. NORMALIZAR RUTAS
    // ----------------------------------------------------------========

    function normalizarRuta(ruta) {

        return ruta
            .replace(/\\/g, "/")
            .replace(/^\/+/, "")
            .replace(/\/+/g, "/")
            .toLowerCase();

    }


    // ----------------------------------------------------------========
    // 18. INFORMACIÓN EN CONSOLA
    // ----------------------------------------------------------========

    console.log(
        "-----------------------------=============="
    );

    console.log(
        "KRONOS - MENÚ DINÁMICO"
    );

    console.log(
        "-----------------------------=============="
    );

    console.log(
        "Usuario:",
        nombreUsuario
    );

    console.log(
        "Rol:",
        rolUsuario
    );

    console.log(
        "Área:",
        configuracion.area
    );

    console.log(
        "Opciones:",
        configuracion.items.length
    );

    console.log(
        "-----------------------------=============="
    );

});