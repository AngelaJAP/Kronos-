// ----------------------------------------------------------============
// KRONOS - DASHBOARD.JS
// PERFIL + SESIÓN + BIENVENIDA SEGÚN ROL
// ----------------------------------------------------------============


document.addEventListener("DOMContentLoaded", () => {
    const s = window.KRONOS?.sesion;
    if (!s) return;
    const campos = ["nombre", "usuario", "correo", "documento", "telefono", "direccion", "sexo", "rol", "estado", "fechaRegistro", "ultimoAcceso", "id"];
    campos.forEach(c => {
        const el = document.querySelector(`[data-profile="${c}"]`);
        if (el) el.textContent = s[c] ?? "No registrado";
    });

    const editor = document.getElementById("editorPerfil");
    document.getElementById("editarPerfil").onclick = () => {
        editor.style.display = editor.style.display === "none" ? "block" : "none";
        ["nombre", "usuario", "correo", "telefono", "documento", "sexo", "direccion"].forEach(c => {
            const input = document.getElementById("p" + c.charAt(0).toUpperCase() + c.slice(1));
            if (input) input.value = s[c] || "";
        });
    };

    document.getElementById("perfilForm").addEventListener("submit", e => {
        e.preventDefault();
        const data = window.KRONOS.usuarios;
        const i = data.findIndex(u => u.id === s.id);
        if (i < 0) return alert("No se encontró el usuario.");
        const nuevo = {
            ...data[i],
            nombre: document.getElementById("pNombre").value.trim(),
            usuario: document.getElementById("pUsuario").value.trim(),
            correo: document.getElementById("pCorreo").value.trim(),
            telefono: document.getElementById("pTelefono").value.trim(),
            documento: document.getElementById("pDocumento").value.trim(),
            sexo: document.getElementById("pSexo").value,
            direccion: document.getElementById("pDireccion").value.trim()
        };
        window.KRONOS.guardarUsuarios(data.map((u, idx) => idx === i ? nuevo : u));
        localStorage.setItem("kronosSesion", JSON.stringify(nuevo));
        alert("Perfil actualizado correctamente.");
        location.reload();
    });
});




document.addEventListener("DOMContentLoaded", function () {

    console.log("-----------------------------=========");
    console.log("KRONOS - DASHBOARD CARGADO");
    console.log("-----------------------------=========");


    // ----------------------------------------------------------========
    // OBTENER SESIÓN ACTUAL
    // ----------------------------------------------------------========

    let usuario = null;


    // --------------------------------------------------------
    // 1. Intentar obtener la sesión guardada
    // --------------------------------------------------------

    try {

        const sesionGuardada =
            localStorage.getItem("kronosSesion");

        if (sesionGuardada) {

            usuario = JSON.parse(sesionGuardada);

        }

    } catch (error) {

        console.error(
            "Error leyendo kronosSesion:",
            error
        );

    }


    // ----------------------------------------------------------========
    // SI NO EXISTE SESIÓN
    // ----------------------------------------------------------========

    if (!usuario) {

        console.warn(
            "No existe una sesión activa."
        );

        // Redirigir al login
        window.location.href = "../../pages/Login.html";

        return;
    }


    console.log(
        "Usuario de la sesión:",
        usuario
    );


    // ----------------------------------------------------------========
    // NORMALIZAR DATOS
    // ----------------------------------------------------------========

    const datosUsuario = {

        id: usuario.id || "",

        usuario:
            usuario.usuario ||
            usuario.username ||
            "",

        nombre:
            usuario.nombre ||
            usuario.fullname ||
            "",

        sexo:
            usuario.sexo ||
            usuario.sex ||
            "",

        documento:
            usuario.documento ||
            usuario.document ||
            "",

        correo:
            usuario.correo ||
            usuario.email ||
            "",

        telefono:
            usuario.telefono ||
            usuario.phone ||
            "",

        direccion:
            usuario.direccion ||
            usuario.address ||
            "",

        rol:
            usuario.rol ||
            usuario.role ||
            "",

        estado:
            usuario.estado ||
            "Activo",

        fechaRegistro:
            usuario.fechaRegistro ||
            "No disponible",

        ultimoAcceso:
            usuario.ultimoAcceso ||
            "No disponible"

    };


    console.log(
        "Datos normalizados:",
        datosUsuario
    );


    // ----------------------------------------------------------========
    // BIENVENIDA
    // ----------------------------------------------------------========

    mostrarBienvenida(datosUsuario);


    // ----------------------------------------------------------========
    // MOSTRAR DATOS DEL PERFIL
    // ----------------------------------------------------------========

    mostrarPerfil(datosUsuario);


    // ----------------------------------------------------------========
    // MOSTRAR INFORMACIÓN DEL PANEL
    // ----------------------------------------------------------========

    mostrarInformacionRol(datosUsuario);


    // ----------------------------------------------------------========
    // CONFIGURAR BOTÓN CERRAR SESIÓN
    // ----------------------------------------------------------========

    configurarCerrarSesion();

});


// ----------------------------------------------------------============
// NORMALIZAR TEXTO
// ----------------------------------------------------------============

function normalizarTexto(texto) {

    return String(texto || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}


// ----------------------------------------------------------============
// BIENVENIDA SEGÚN EL ROL
// ----------------------------------------------------------============

function mostrarBienvenida(usuario) {

    const nombre =
        usuario.nombre ||
        usuario.usuario ||
        "Usuario";


    const rol =
        normalizarTexto(usuario.rol);


    let mensaje = "Bienvenido";


    switch (rol) {

        case "administrador":

            mensaje =
                "Bienvenido, Administrador";

            break;


        case "tecnico":

            mensaje =
                "Bienvenido, Técnico";

            break;


        case "atencion al cliente":

            mensaje =
                "Bienvenido, Atención al Cliente";

            break;


        case "inventario":

            mensaje =
                "Bienvenido, encargado de Inventario";

            break;


        case "cliente":

            mensaje =
                "Bienvenido, Cliente";

            break;


        default:

            mensaje =
                "Bienvenido a KRONOS";

            break;

    }


    // --------------------------------------------------------
    // Título principal
    // --------------------------------------------------------

    const elementosBienvenida = [

        document.getElementById("welcomeTitle"),

        document.getElementById("bienvenida"),

        document.getElementById("welcomeMessage")

    ];


    const elementoTitulo =
        elementosBienvenida.find(
            elemento => elemento
        );


    if (elementoTitulo) {

        elementoTitulo.textContent =
            `${mensaje}, ${nombre}`;

    }


    // --------------------------------------------------------
    // Subtítulo
    // --------------------------------------------------------

    const subtitulo =
        document.getElementById(
            "welcomeSubtitle"
        );


    if (subtitulo) {

        subtitulo.textContent =
            `Has iniciado sesión como ${usuario.rol}.`;

    }

}


// ----------------------------------------------------------============
// MOSTRAR PERFIL
// ----------------------------------------------------------============

function mostrarPerfil(usuario) {


    // ----------------------------------------------------------========
    // NOMBRE
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileName",
            "nombrePerfil",
            "nombreUsuario",
            "userName"
        ],
        usuario.nombre
    );


    // ----------------------------------------------------------========
    // NOMBRE DE USUARIO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileUsername",
            "usuarioPerfil",
            "usernamePerfil"
        ],
        usuario.usuario
    );


    // ----------------------------------------------------------========
    // CORREO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileEmail",
            "correoPerfil",
            "emailPerfil"
        ],
        usuario.correo
    );


    // ----------------------------------------------------------========
    // TELÉFONO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profilePhone",
            "telefonoPerfil",
            "phonePerfil"
        ],
        usuario.telefono
    );


    // ----------------------------------------------------------========
    // DOCUMENTO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileDocument",
            "documentoPerfil",
            "documentPerfil"
        ],
        usuario.documento
    );


    // ----------------------------------------------------------========
    // SEXO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileSex",
            "sexoPerfil",
            "sexPerfil"
        ],
        usuario.sexo
    );


    // ----------------------------------------------------------========
    // DIRECCIÓN
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileAddress",
            "direccionPerfil",
            "addressPerfil"
        ],
        usuario.direccion
    );


    // ----------------------------------------------------------========
    // ROL
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileRole",
            "rolPerfil",
            "rolePerfil"
        ],
        usuario.rol
    );


    // ----------------------------------------------------------========
    // ESTADO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileStatus",
            "estadoPerfil",
            "statusPerfil"
        ],
        usuario.estado
    );


    // ----------------------------------------------------------========
    // FECHA DE REGISTRO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileRegisterDate",
            "fechaRegistro",
            "registerDate"
        ],
        usuario.fechaRegistro
    );


    // ----------------------------------------------------------========
    // ÚLTIMO ACCESO
    // ----------------------------------------------------------========

    colocarTexto(
        [
            "profileLastAccess",
            "ultimoAcceso",
            "lastAccess"
        ],
        usuario.ultimoAcceso
    );


    // ----------------------------------------------------------========
    // AVATAR
    // ----------------------------------------------------------========

    const avatar =
        document.getElementById(
            "profileAvatar"
        );


    if (avatar) {

        const inicial =
            obtenerInicial(
                usuario.nombre ||
                usuario.usuario
            );


        avatar.textContent =
            inicial;

    }


}


// ----------------------------------------------------------============
// COLOCAR TEXTO EN ELEMENTOS
// ----------------------------------------------------------============

function colocarTexto(ids, valor) {

    const elemento =
        ids
            .map(id =>
                document.getElementById(id)
            )
            .find(elemento =>
                elemento
            );


    if (!elemento) {

        return;

    }


    elemento.textContent =
        valor || "No registrado";

}


// ----------------------------------------------------------============
// OBTENER INICIAL
// ----------------------------------------------------------============

function obtenerInicial(nombre) {

    if (!nombre) {

        return "U";

    }


    return String(nombre)
        .trim()
        .charAt(0)
        .toUpperCase();

}


// ----------------------------------------------------------============
// INFORMACIÓN SEGÚN EL ROL
// ----------------------------------------------------------============

function mostrarInformacionRol(usuario) {

    const elemento =
        document.getElementById(
            "roleDescription"
        );


    if (!elemento) {

        return;

    }


    const rol =
        normalizarTexto(
            usuario.rol
        );


    let descripcion = "";


    switch (rol) {

        case "administrador":

            descripcion =
                "Tienes permisos para administrar usuarios, equipos, inventario, servicios y reportes de la plataforma KRONOS.";

            break;


        case "tecnico":

            descripcion =
                "Puedes consultar equipos, registrar diagnósticos, actualizar estados y gestionar servicios técnicos.";

            break;


        case "atencion al cliente":

            descripcion =
                "Puedes gestionar la atención de los clientes, consultar servicios y realizar seguimiento a los equipos.";

            break;


        case "inventario":

            descripcion =
                "Puedes gestionar productos, existencias, movimientos de inventario y alertas de stock.";

            break;


        case "cliente":

            descripcion =
                "Puedes consultar tus servicios, equipos registrados y el estado de tus solicitudes.";

            break;


        default:

            descripcion =
                "Bienvenido al sistema de gestión de servicios KRONOS.";

            break;

    }


    elemento.textContent =
        descripcion;

}


// ----------------------------------------------------------============
// CERRAR SESIÓN
// ----------------------------------------------------------============

function configurarCerrarSesion() {

    const botones = [

        document.getElementById(
            "logoutButton"
        ),

        document.getElementById(
            "cerrarSesion"
        ),

        document.querySelector(
            ".logout-btn"
        ),

        document.querySelector(
            "[data-action='logout']"
        )

    ];


    const boton =
        botones.find(
            elemento =>
                elemento
        );


    if (!boton) {

        console.warn(
            "No se encontró el botón de cerrar sesión."
        );

        return;

    }


    boton.addEventListener(
        "click",
        function (e) {

            e.preventDefault();


            const confirmar =
                confirm(
                    "¿Deseas cerrar la sesión?"
                );


            if (!confirmar) {

                return;

            }


            // ------------------------------------------------
            // ELIMINAR DATOS DE SESIÓN
            // ------------------------------------------------

            localStorage.removeItem(
                "kronosSesion"
            );

            localStorage.removeItem(
                "kronosUsuario"
            );

            localStorage.removeItem(
                "kronosNombre"
            );

            localStorage.removeItem(
                "kronosCorreo"
            );

            localStorage.removeItem(
                "kronosRol"
            );

            localStorage.removeItem(
                "kronosDocumento"
            );

            localStorage.removeItem(
                "kronosTelefono"
            );


            // ------------------------------------------------
            // VOLVER AL LOGIN
            // ------------------------------------------------

            window.location.href =
                "../../pages/Login.html";

        }
    );

}


// ----------------------------------------------------------============
// FUNCIONES EXTRA PARA ACTUALIZAR PERFIL
// ----------------------------------------------------------============

// Esta función permite obtener nuevamente
// el usuario actualmente conectado.

function obtenerUsuarioActual() {

    try {

        const sesion =
            localStorage.getItem(
                "kronosSesion"
            );


        if (!sesion) {

            return null;

        }


        return JSON.parse(
            sesion
        );

    } catch (error) {

        console.error(
            "No se pudo obtener el usuario:",
            error
        );

        return null;

    }

}


// ----------------------------------------------------------============
// ACTUALIZAR SESIÓN
// ----------------------------------------------------------============

function actualizarSesion(nuevosDatos) {

    const usuario =
        obtenerUsuarioActual();


    if (!usuario) {

        return false;

    }


    const usuarioActualizado = {

        ...usuario,

        ...nuevosDatos

    };


    localStorage.setItem(
        "kronosSesion",
        JSON.stringify(
            usuarioActualizado
        )
    );


    // --------------------------------------------------------
    // Actualizar también la lista general
    // --------------------------------------------------------

    try {

        const usuarios =
            JSON.parse(
                localStorage.getItem(
                    "kronosUsuarios"
                )
            ) || [];


        const indice =
            usuarios.findIndex(
                item =>
                    item.id === usuario.id
            );


        if (indice !== -1) {

            usuarios[indice] =
                usuarioActualizado;


            localStorage.setItem(
                "kronosUsuarios",
                JSON.stringify(
                    usuarios
                )
            );

        }

    } catch (error) {

        console.error(
            "Error actualizando usuarios:",
            error
        );

    }


    return true;

}