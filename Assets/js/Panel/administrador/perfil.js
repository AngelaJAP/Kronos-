/* ----------------------------------------------------------=========
   KRONOS
   PERFIL DE USUARIO
   Detecta automáticamente la información del usuario y rol
----------------------------------------------------------========= */

document.addEventListener("DOMContentLoaded", () => {

    /* ----------------------------------------------------------=====
       ELEMENTOS DEL PERFIL
    ----------------------------------------------------------===== */

    const profileName = document.getElementById("profileName");
    const profileUsername = document.getElementById("profileUsername");
    const profileRole = document.getElementById("profileRole");
    const profileImage = document.getElementById("profileImage");

    const infoName = document.getElementById("infoName");
    const infoDocument = document.getElementById("infoDocument");
    const infoEmail = document.getElementById("infoEmail");
    const infoPhone = document.getElementById("infoPhone");
    const infoUsername = document.getElementById("infoUsername");
    const infoRole = document.getElementById("infoRole");

    const registerDate = document.getElementById("registerDate");
    const lastAccess = document.getElementById("lastAccess");

    const editPersonalBtn =
        document.getElementById("editPersonalBtn");

    const saveProfileBtn =
        document.getElementById("saveProfileBtn");

    const changePhotoBtn =
        document.getElementById("changePhotoBtn");


    /* ----------------------------------------------------------=====
       CONFIGURACIÓN DE ROLES
    ----------------------------------------------------------===== */

    const roles = {

        Administrador: {
            nombre: "Administrador",
            icono: "fas fa-user-shield",
            imagen: "../../../Assets/Imagenes/Administrador.png"
        },

        Técnico: {
            nombre: "Técnico",
            icono: "fas fa-screwdriver-wrench",
            imagen: "../../../Assets/Imagenes/Tecnico.png"
        },

        "Atención al Cliente": {
            nombre: "Atención al Cliente",
            icono: "fas fa-headset",
            imagen: "../../../Assets/Imagenes/AtencionCliente.png"
        },

        Inventario: {
            nombre: "Inventario",
            icono: "fas fa-boxes-stacked",
            imagen: "../../../Assets/Imagenes/Inventario.png"
        }

    };


    /* ----------------------------------------------------------=====
       OBTENER USUARIO
    ----------------------------------------------------------===== */

    function obtenerUsuario() {

        /*
         * Primero intenta obtener el usuario desde
         * localStorage.
         */

        let usuario = localStorage.getItem("usuario");

        if (!usuario) {
            usuario = localStorage.getItem("usuarioActual");
        }

        if (!usuario) {
            usuario = sessionStorage.getItem("usuario");
        }


        /* -------------------------------------------------
           Si existe el usuario, intenta convertirlo a JSON
        ------------------------------------------------- */

        if (usuario) {

            try {

                return JSON.parse(usuario);

            } catch (error) {

                console.warn(
                    "El usuario guardado no está en formato JSON."
                );

            }

        }


        /* -------------------------------------------------
           También permite datos individuales
        ------------------------------------------------- */

        const nombre =
            localStorage.getItem("nombreUsuario");

        const username =
            localStorage.getItem("username");

        const rol =
            localStorage.getItem("rol");

        const documento =
            localStorage.getItem("documento");

        const correo =
            localStorage.getItem("correo");

        const telefono =
            localStorage.getItem("telefono");

        const fechaRegistro =
            localStorage.getItem("fechaRegistro");


        if (
            nombre ||
            username ||
            rol ||
            documento ||
            correo ||
            telefono
        ) {

            return {

                nombre:
                    nombre || "Usuario",

                username:
                    username || "usuario",

                rol:
                    rol || "Usuario",

                documento:
                    documento || "No registrado",

                correo:
                    correo || "No registrado",

                telefono:
                    telefono || "No registrado",

                fechaRegistro:
                    fechaRegistro || ""

            };

        }


        return null;

    }


    /* ----------------------------------------------------------=====
       OBTENER DATOS
    ----------------------------------------------------------===== */

    const usuario = obtenerUsuario();


    /* ----------------------------------------------------------=====
       USUARIO POR DEFECTO
       SOLO PARA PRUEBAS
    ----------------------------------------------------------===== */

    const usuarioDemo = {

        nombre: "Administrador",

        username: "administrador",

        rol: "Administrador",

        documento: "0000000000",

        correo: "administrador@kronos.com",

        telefono: "300 000 0000",

        fechaRegistro: "12 de agosto de 2026"

    };


    /*
     * Si no existe información guardada,
     * utilizamos datos de prueba.
     */

    const datosUsuario = usuario || usuarioDemo;


    /* ----------------------------------------------------------=====
       NORMALIZAR ROL
    ----------------------------------------------------------===== */

    function normalizarRol(rol) {

        if (!rol) {
            return "Administrador";
        }

        const valor = rol
            .toString()
            .trim()
            .toLowerCase();


        if (
            valor === "administrador" ||
            valor === "admin"
        ) {

            return "Administrador";

        }


        if (
            valor === "tecnico" ||
            valor === "técnico"
        ) {

            return "Técnico";

        }


        if (
            valor === "atencion al cliente" ||
            valor === "atención al cliente" ||
            valor === "cliente"
        ) {

            return "Atención al Cliente";

        }


        if (
            valor === "inventario" ||
            valor === "almacen"
        ) {

            return "Inventario";

        }


        return rol;

    }


    const rolUsuario =
        normalizarRol(datosUsuario.rol);


    const configuracionRol =
        roles[rolUsuario] || {

            nombre: rolUsuario,

            icono: "fas fa-user",

            imagen:
                "../../../Assets/Imagenes/Avatar 1.png"

        };


    /* ----------------------------------------------------------=====
       MOSTRAR INFORMACIÓN PRINCIPAL
    ----------------------------------------------------------===== */

    if (profileName) {

        profileName.textContent =
            datosUsuario.nombre || "Usuario";

    }


    if (profileUsername) {

        profileUsername.textContent =
            "@" +
            (
                datosUsuario.username ||
                "usuario"
            );

    }


    if (profileRole) {

        profileRole.textContent =
            configuracionRol.nombre;

    }


    /* ----------------------------------------------------------=====
       FOTO DEL PERFIL
    ----------------------------------------------------------===== */

    if (profileImage) {

        profileImage.src =
            datosUsuario.foto ||
            configuracionRol.imagen;

        profileImage.alt =
            configuracionRol.nombre;

    }


    /* ----------------------------------------------------------=====
       INFORMACIÓN PERSONAL
    ----------------------------------------------------------===== */

    if (infoName) {

        infoName.textContent =
            datosUsuario.nombre ||
            "No registrado";

    }


    if (infoDocument) {

        infoDocument.textContent =
            datosUsuario.documento ||
            "No registrado";

    }


    if (infoEmail) {

        infoEmail.textContent =
            datosUsuario.correo ||
            datosUsuario.email ||
            "No registrado";

    }


    if (infoPhone) {

        infoPhone.textContent =
            datosUsuario.telefono ||
            datosUsuario.phone ||
            "No registrado";

    }


    if (infoUsername) {

        infoUsername.textContent =
            datosUsuario.username ||
            "No registrado";

    }


    /* ----------------------------------------------------------=====
       ROL EN INFORMACIÓN PERSONAL
    ----------------------------------------------------------===== */

    if (infoRole) {

        infoRole.innerHTML = `
            <i class="${configuracionRol.icono}"></i>
            ${configuracionRol.nombre}
        `;

    }


    /* ----------------------------------------------------------=====
       FECHA DE REGISTRO
    ----------------------------------------------------------===== */

    if (registerDate) {

        if (datosUsuario.fechaRegistro) {

            registerDate.textContent =
                datosUsuario.fechaRegistro;

        } else {

            registerDate.textContent =
                "No disponible";

        }

    }


    /* ----------------------------------------------------------=====
       ÚLTIMO ACCESO
    ----------------------------------------------------------===== */

    if (lastAccess) {

        const ultimoAcceso =
            localStorage.getItem("ultimoAcceso");

        if (ultimoAcceso) {

            lastAccess.textContent =
                ultimoAcceso;

        } else {

            lastAccess.textContent =
                "Hoy";

        }

    }


    /* ----------------------------------------------------------=====
       CAMBIO DE FOTO
    ----------------------------------------------------------===== */

    if (changePhotoBtn && profileImage) {

        changePhotoBtn.addEventListener(
            "click",
            () => {

                const input =
                    document.createElement("input");

                input.type = "file";

                input.accept =
                    "image/png,image/jpeg,image/webp";


                input.addEventListener(
                    "change",
                    () => {

                        const archivo =
                            input.files[0];

                        if (!archivo) {
                            return;
                        }


                        const lector =
                            new FileReader();


                        lector.onload =
                            function (evento) {

                                profileImage.src =
                                    evento.target.result;


                                /*
                                 * Guardamos temporalmente
                                 * la imagen en localStorage.
                                 */

                                datosUsuario.foto =
                                    evento.target.result;


                                localStorage.setItem(
                                    "usuario",
                                    JSON.stringify(
                                        datosUsuario
                                    )
                                );

                            };


                        lector.readAsDataURL(archivo);

                    }
                );


                input.click();

            }
        );

    }


    /* ----------------------------------------------------------=====
       MODO EDICIÓN
    ----------------------------------------------------------===== */

    let modoEdicion = false;


    if (editPersonalBtn) {

        editPersonalBtn.addEventListener(
            "click",
            () => {

                if (!modoEdicion) {

                    activarEdicion();

                } else {

                    cancelarEdicion();

                }

            }
        );

    }


    /* ----------------------------------------------------------=====
       ACTIVAR EDICIÓN
    ----------------------------------------------------------===== */

    function activarEdicion() {

        modoEdicion = true;


        editPersonalBtn.innerHTML = `
            <i class="fas fa-xmark"></i>
            Cancelar
        `;

        editPersonalBtn.classList.add(
            "cancel-edit"
        );


        crearFormularioEdicion();

    }


    /* ----------------------------------------------------------=====
       CREAR FORMULARIO
    ----------------------------------------------------------===== */

    function crearFormularioEdicion() {

        const grid =
            document.querySelector(
                ".profile-info-grid"
            );

        if (!grid) {
            return;
        }


        grid.innerHTML = `

            <div class="edit-field">

                <label>
                    Nombre completo
                </label>

                <input
                    type="text"
                    id="editName"
                    value="${escapeHTML(
                        datosUsuario.nombre || ""
                    )}"
                >

            </div>


            <div class="edit-field">

                <label>
                    Documento
                </label>

                <input
                    type="text"
                    id="editDocument"
                    value="${escapeHTML(
                        datosUsuario.documento || ""
                    )}"
                >

            </div>


            <div class="edit-field">

                <label>
                    Correo electrónico
                </label>

                <input
                    type="email"
                    id="editEmail"
                    value="${escapeHTML(
                        datosUsuario.correo ||
                        datosUsuario.email ||
                        ""
                    )}"
                >

            </div>


            <div class="edit-field">

                <label>
                    Teléfono
                </label>

                <input
                    type="text"
                    id="editPhone"
                    value="${escapeHTML(
                        datosUsuario.telefono ||
                        datosUsuario.phone ||
                        ""
                    )}"
                >

            </div>


            <div class="edit-field">

                <label>
                    Nombre de usuario
                </label>

                <input
                    type="text"
                    id="editUsername"
                    value="${escapeHTML(
                        datosUsuario.username || ""
                    )}"
                >

            </div>


            <div class="edit-field">

                <label>
                    Rol
                </label>

                <div class="readonly-field">

                    <i class="${configuracionRol.icono}"></i>

                    ${escapeHTML(
                        configuracionRol.nombre
                    )}

                </div>

            </div>

        `;

    }


    /* ----------------------------------------------------------=====
       CANCELAR EDICIÓN
    ----------------------------------------------------------===== */

    function cancelarEdicion() {

        modoEdicion = false;


        editPersonalBtn.innerHTML = `
            <i class="fas fa-pen"></i>
            Editar
        `;

        editPersonalBtn.classList.remove(
            "cancel-edit"
        );


        restaurarInformacion();

    }


    /* ----------------------------------------------------------=====
       RESTAURAR INFORMACIÓN
    ----------------------------------------------------------===== */

    function restaurarInformacion() {

        const grid =
            document.querySelector(
                ".profile-info-grid"
            );

        if (!grid) {
            return;
        }


        grid.innerHTML = `

            <div class="info-item">

                <span class="info-label">
                    Nombre completo
                </span>

                <span
                    class="info-value"
                    id="infoName"
                >
                    ${escapeHTML(
                        datosUsuario.nombre ||
                        "No registrado"
                    )}
                </span>

            </div>


            <div class="info-item">

                <span class="info-label">
                    Documento
                </span>

                <span
                    class="info-value"
                    id="infoDocument"
                >
                    ${escapeHTML(
                        datosUsuario.documento ||
                        "No registrado"
                    )}
                </span>

            </div>


            <div class="info-item">

                <span class="info-label">
                    Correo electrónico
                </span>

                <span
                    class="info-value"
                    id="infoEmail"
                >
                    ${escapeHTML(
                        datosUsuario.correo ||
                        datosUsuario.email ||
                        "No registrado"
                    )}
                </span>

            </div>


            <div class="info-item">

                <span class="info-label">
                    Teléfono
                </span>

                <span
                    class="info-value"
                    id="infoPhone"
                >
                    ${escapeHTML(
                        datosUsuario.telefono ||
                        datosUsuario.phone ||
                        "No registrado"
                    )}
                </span>

            </div>


            <div class="info-item">

                <span class="info-label">
                    Nombre de usuario
                </span>

                <span
                    class="info-value"
                    id="infoUsername"
                >
                    ${escapeHTML(
                        datosUsuario.username ||
                        "No registrado"
                    )}
                </span>

            </div>


            <div class="info-item">

                <span class="info-label">
                    Rol
                </span>

                <span
                    class="info-value role-value"
                    id="infoRole"
                >
                    <i class="${configuracionRol.icono}"></i>
                    ${escapeHTML(
                        configuracionRol.nombre
                    )}
                </span>

            </div>

        `;

    }


    /* ----------------------------------------------------------=====
       GUARDAR CAMBIOS
    ----------------------------------------------------------===== */

    if (saveProfileBtn) {

        saveProfileBtn.addEventListener(
            "click",
            guardarCambios
        );

    }


    function guardarCambios() {

        if (!modoEdicion) {

            mostrarMensaje(
                "Información",
                "No hay cambios pendientes por guardar.",
                "info"
            );

            return;

        }


        const nuevoNombre =
            document.getElementById(
                "editName"
            )?.value.trim();


        const nuevoDocumento =
            document.getElementById(
                "editDocument"
            )?.value.trim();


        const nuevoEmail =
            document.getElementById(
                "editEmail"
            )?.value.trim();


        const nuevoTelefono =
            document.getElementById(
                "editPhone"
            )?.value.trim();


        const nuevoUsername =
            document.getElementById(
                "editUsername"
            )?.value.trim();


        if (!nuevoNombre) {

            mostrarMensaje(
                "Error",
                "El nombre completo es obligatorio.",
                "error"
            );

            return;

        }


        if (!nuevoEmail) {

            mostrarMensaje(
                "Error",
                "El correo electrónico es obligatorio.",
                "error"
            );

            return;

        }


        /* -----------------------------------------------
           Actualizar datos
        ----------------------------------------------- */

        datosUsuario.nombre =
            nuevoNombre;

        datosUsuario.documento =
            nuevoDocumento;

        datosUsuario.correo =
            nuevoEmail;

        datosUsuario.telefono =
            nuevoTelefono;

        datosUsuario.username =
            nuevoUsername;


        /* -----------------------------------------------
           Guardar usuario
        ----------------------------------------------- */

        localStorage.setItem(
            "usuario",
            JSON.stringify(
                datosUsuario
            )
        );


        /*
         * También guardamos los datos individuales
         * para compatibilidad con el Login.
         */

        localStorage.setItem(
            "nombreUsuario",
            nuevoNombre
        );

        localStorage.setItem(
            "documento",
            nuevoDocumento
        );

        localStorage.setItem(
            "correo",
            nuevoEmail
        );

        localStorage.setItem(
            "telefono",
            nuevoTelefono
        );

        localStorage.setItem(
            "username",
            nuevoUsername
        );


        /* -----------------------------------------------
           Actualizar pantalla
        ----------------------------------------------- */

        profileName.textContent =
            nuevoNombre;

        profileUsername.textContent =
            "@" + nuevoUsername;

        restaurarInformacion();


        modoEdicion = false;


        editPersonalBtn.innerHTML = `
            <i class="fas fa-pen"></i>
            Editar
        `;

        editPersonalBtn.classList.remove(
            "cancel-edit"
        );


        mostrarMensaje(
            "Cambios guardados",
            "La información de tu perfil fue actualizada correctamente.",
            "success"
        );

    }


    /* ----------------------------------------------------------=====
       CAMBIAR CONTRASEÑA
    ----------------------------------------------------------===== */

    const securityOptions =
        document.querySelectorAll(
            ".security-option"
        );


    if (securityOptions.length > 0) {

        securityOptions[0].addEventListener(
            "click",
            () => {

                mostrarMensaje(
                    "Cambiar contraseña",
                    "Aquí se abrirá el formulario para cambiar tu contraseña.",
                    "info"
                );

            }
        );


        securityOptions[1]?.addEventListener(
            "click",
            () => {

                mostrarMensaje(
                    "Seguridad",
                    "Aquí podrás administrar la seguridad de tu cuenta.",
                    "info"
                );

            }
        );

    }


    /* ----------------------------------------------------------=====
       MENSAJE
    ----------------------------------------------------------===== */

    function mostrarMensaje(
        titulo,
        mensaje,
        tipo = "info"
    ) {

        const anterior =
            document.querySelector(
                ".perfil-toast"
            );


        if (anterior) {

            anterior.remove();

        }


        const iconos = {

            success:
                "fas fa-circle-check",

            error:
                "fas fa-circle-xmark",

            info:
                "fas fa-circle-info"

        };


        const toast =
            document.createElement(
                "div"
            );


        toast.className =
            `perfil-toast perfil-toast-${tipo}`;


        toast.innerHTML = `

            <div class="perfil-toast-icon">

                <i class="${
                    iconos[tipo] ||
                    iconos.info
                }"></i>

            </div>


            <div class="perfil-toast-content">

                <strong>
                    ${escapeHTML(titulo)}
                </strong>

                <span>
                    ${escapeHTML(mensaje)}
                </span>

            </div>


            <button
                class="perfil-toast-close"
                aria-label="Cerrar"
            >

                <i class="fas fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(
            toast
        );


        requestAnimationFrame(
            () => {

                toast.classList.add(
                    "show"
                );

            }
        );


        const close =
            toast.querySelector(
                ".perfil-toast-close"
            );


        close.addEventListener(
            "click",
            () => {

                cerrarToast(toast);

            }
        );


        setTimeout(
            () => {

                cerrarToast(toast);

            },
            4000
        );

    }


    /* ----------------------------------------------------------=====
       CERRAR MENSAJE
    ----------------------------------------------------------===== */

    function cerrarToast(toast) {

        if (!toast) {
            return;
        }


        toast.classList.remove(
            "show"
        );


        setTimeout(
            () => {

                toast.remove();

            },
            300
        );

    }


    /* ----------------------------------------------------------=====
       PROTECCIÓN HTML
    ----------------------------------------------------------===== */

    function escapeHTML(valor) {

        if (valor === null ||
            valor === undefined) {

            return "";

        }


        return String(valor)

            .replaceAll("&", "&amp;")

            .replaceAll("<", "&lt;")

            .replaceAll(">", "&gt;")

            .replaceAll('"', "&quot;")

            .replaceAll("'", "&#039;");

    }


    /* ----------------------------------------------------------=====
       GUARDAR ÚLTIMO ACCESO
    ----------------------------------------------------------===== */

    localStorage.setItem(
        "ultimoAcceso",
        "Hoy"
    );


    /* ----------------------------------------------------------=====
       MOSTRAR ROL DETECTADO EN CONSOLA
       ÚTIL PARA PRUEBAS
    ----------------------------------------------------------===== */

    console.log(
        "KRONOS - Perfil cargado"
    );

    console.log(
        "Usuario:",
        datosUsuario
    );

    console.log(
        "Rol detectado:",
        rolUsuario
    );

});