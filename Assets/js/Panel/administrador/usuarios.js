/* ----------------------------------------------------------=========
   KRONOS
   GESTIÓN DE USUARIOS
----------------------------------------------------------========= */


/* ----------------------------------------------------------=========
   CONFIGURACIÓN
----------------------------------------------------------========= */

const STORAGE_KEY = "kronosUsuarios";


/* ----------------------------------------------------------=========
   USUARIOS INICIALES
----------------------------------------------------------========= */

const usuariosIniciales = [

    {
        id: 1,

        nombre: "Administrador",

        usuario: "administrador",

        documento: "1020304050",

        correo: "administrador@kronos.com",

        telefono: "3000000000",

        rol: "Administrador",

        estado: "Activo",

        fechaRegistro: "12/08/2026"
    },


    {
        id: 2,

        nombre: "Carlos Rodríguez",

        usuario: "crodriguez",

        documento: "1020304051",

        correo: "carlos@kronos.com",

        telefono: "3000000001",

        rol: "Técnico",

        estado: "Activo",

        fechaRegistro: "12/08/2026"
    },


    {
        id: 3,

        nombre: "Laura Martínez",

        usuario: "lmartinez",

        documento: "1020304052",

        correo: "laura@kronos.com",

        telefono: "3000000002",

        rol: "Atención al Cliente",

        estado: "Activo",

        fechaRegistro: "12/08/2026"
    },


    {
        id: 4,

        nombre: "Andrés Gómez",

        usuario: "agomez",

        documento: "1020304053",

        correo: "andres@kronos.com",

        telefono: "3000000003",

        rol: "Inventario",

        estado: "Inactivo",

        fechaRegistro: "12/08/2026"
    }

];


/* ----------------------------------------------------------=========
   ELEMENTOS
----------------------------------------------------------========= */

const tableBody =
    document.getElementById("usersTableBody");

const searchInput =
    document.getElementById("searchInput");

const roleFilter =
    document.getElementById("roleFilter");

const statusFilter =
    document.getElementById("statusFilter");

const clearFilters =
    document.getElementById("clearFilters");

const newUserBtn =
    document.getElementById("newUserBtn");

const userModal =
    document.getElementById("userModal");

const closeModal =
    document.getElementById("closeModal");

const cancelModal =
    document.getElementById("cancelModal");

const userForm =
    document.getElementById("userForm");

const emptyState =
    document.getElementById("emptyState");

const tableCounter =
    document.getElementById("tableCounter");


/* ----------------------------------------------------------=========
   OBTENER USUARIOS
----------------------------------------------------------========= */

function obtenerUsuarios() {

    const datos =
        localStorage.getItem(STORAGE_KEY);


    if (datos) {

        try {

            return JSON.parse(datos);

        } catch (error) {

            console.error(
                "Error leyendo usuarios:",
                error
            );

        }

    }


    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(usuariosIniciales)
    );


    return usuariosIniciales;

}


/* ----------------------------------------------------------=========
   GUARDAR USUARIOS
----------------------------------------------------------========= */

function guardarUsuarios(usuarios) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(usuarios)
    );

}


/* ----------------------------------------------------------=========
   FILTRAR USUARIOS
----------------------------------------------------------========= */

function filtrarUsuarios() {

    const usuarios =
        obtenerUsuarios();


    const texto =
        searchInput.value
            .trim()
            .toLowerCase();


    const rol =
        roleFilter.value;


    const estado =
        statusFilter.value;


    return usuarios.filter(usuario => {


        const coincideTexto =

            usuario.nombre
                .toLowerCase()
                .includes(texto)

            ||

            usuario.usuario
                .toLowerCase()
                .includes(texto)

            ||

            usuario.correo
                .toLowerCase()
                .includes(texto)

            ||

            usuario.documento
                .toLowerCase()
                .includes(texto);


        const coincideRol =

            rol === "todos"

            ||

            usuario.rol === rol;


        const coincideEstado =

            estado === "todos"

            ||

            usuario.estado === estado;


        return (

            coincideTexto

            &&

            coincideRol

            &&

            coincideEstado

        );

    });

}


/* ----------------------------------------------------------=========
   MOSTRAR USUARIOS
----------------------------------------------------------========= */

function mostrarUsuarios() {

    const usuarios =
        filtrarUsuarios();


    tableBody.innerHTML = "";


    if (usuarios.length === 0) {

        emptyState.hidden = false;

    } else {

        emptyState.hidden = true;

    }


    usuarios.forEach(usuario => {

        const fila =
            document.createElement("tr");


        const inicial =
            usuario.nombre
                .charAt(0)
                .toUpperCase();


        fila.innerHTML = `

            <td>

                <div class="user-cell">

                    <div class="user-avatar">

                        ${inicial}

                    </div>


                    <div class="user-data">

                        <strong>
                            ${usuario.nombre}
                        </strong>

                        <span>
                            @${usuario.usuario}
                        </span>

                    </div>

                </div>

            </td>


            <td>
                ${usuario.documento}
            </td>


            <td>
                ${usuario.correo}
            </td>


            <td>

                <span class="role-badge">

                    ${usuario.rol}

                </span>

            </td>


            <td>

                <span class="
                    status-badge
                    ${usuario.estado === "Activo"
                        ? "status-active"
                        : "status-inactive"}
                ">

                    <span></span>

                    ${usuario.estado}

                </span>

            </td>


            <td>
                ${usuario.fechaRegistro}
            </td>


            <td>

                <div class="table-actions">


                    <button
                        class="action-btn view"
                        title="Ver usuario"
                        data-id="${usuario.id}">

                        <i class="fas fa-eye"></i>

                    </button>


                    <button
                        class="action-btn edit"
                        title="Editar usuario"
                        data-id="${usuario.id}">

                        <i class="fas fa-pen"></i>

                    </button>


                    <button
                        class="action-btn delete"
                        title="Eliminar usuario"
                        data-id="${usuario.id}">

                        <i class="fas fa-trash"></i>

                    </button>


                </div>

            </td>

        `;


        tableBody.appendChild(fila);

    });


    actualizarEstadisticas();

    actualizarContador(usuarios.length);

}


/* ----------------------------------------------------------=========
   ESTADÍSTICAS
----------------------------------------------------------========= */

function actualizarEstadisticas() {

    const usuarios =
        obtenerUsuarios();


    const total =
        usuarios.length;


    const activos =
        usuarios.filter(
            usuario =>
                usuario.estado === "Activo"
        ).length;


    const inactivos =
        usuarios.filter(
            usuario =>
                usuario.estado === "Inactivo"
        ).length;


    const roles =
        new Set(
            usuarios.map(
                usuario => usuario.rol
            )
        ).size;


    document.getElementById(
        "totalUsers"
    ).textContent = total;


    document.getElementById(
        "activeUsers"
    ).textContent = activos;


    document.getElementById(
        "inactiveUsers"
    ).textContent = inactivos;


    document.getElementById(
        "totalRoles"
    ).textContent = roles;

}


/* ----------------------------------------------------------=========
   CONTADOR TABLA
----------------------------------------------------------========= */

function actualizarContador(cantidad) {

    tableCounter.textContent =

        `${cantidad} ${
            cantidad === 1
                ? "usuario"
                : "usuarios"
        }`;

}


/* ----------------------------------------------------------=========
   ABRIR MODAL
----------------------------------------------------------========= */

function abrirModal() {

    userModal.hidden = false;

    document.body.style.overflow = "hidden";

    setTimeout(() => {

        document.getElementById(
            "userName"
        ).focus();

    }, 100);

}


/* ----------------------------------------------------------=========
   CERRAR MODAL
----------------------------------------------------------========= */

function cerrarModal() {

    userModal.hidden = true;

    document.body.style.overflow = "";

    userForm.reset();

}


/* ----------------------------------------------------------=========
   REGISTRAR USUARIO
----------------------------------------------------------========= */

function registrarUsuario(event) {

    event.preventDefault();


    const nombre =
        document.getElementById(
            "userName"
        ).value.trim();


    const documento =
        document.getElementById(
            "userDocument"
        ).value.trim();


    const correo =
        document.getElementById(
            "userEmail"
        ).value.trim();


    const telefono =
        document.getElementById(
            "userPhone"
        ).value.trim();


    const usuario =
        document.getElementById(
            "userUsername"
        ).value.trim();


    const rol =
        document.getElementById(
            "userRole"
        ).value;


    const password =
        document.getElementById(
            "userPassword"
        ).value;


    const estado =
        document.getElementById(
            "userStatus"
        ).value;


    const usuarios =
        obtenerUsuarios();


    /* VALIDAR USUARIO */

    const existeUsuario =
        usuarios.some(
            item =>
                item.usuario.toLowerCase()
                === usuario.toLowerCase()
        );


    if (existeUsuario) {

        mostrarToast(
            "Usuario existente",
            "Ese nombre de usuario ya está registrado."
        );

        return;

    }


    /* CREAR */

    const nuevoUsuario = {

        id: Date.now(),

        nombre,

        documento,

        correo,

        telefono,

        usuario,

        rol,

        password,

        estado,

        fechaRegistro:
            new Date().toLocaleDateString(
                "es-CO"
            )

    };


    usuarios.push(nuevoUsuario);


    guardarUsuarios(usuarios);


    cerrarModal();


    mostrarUsuarios();


    mostrarToast(
        "Usuario registrado",
        `${nombre} fue registrado correctamente.`
    );

}


/* ----------------------------------------------------------=========
   VER USUARIO
----------------------------------------------------------========= */

function verUsuario(id) {

    const usuarios =
        obtenerUsuarios();


    const usuario =
        usuarios.find(
            item => item.id === id
        );


    if (!usuario) return;


    alert(

        `INFORMACIÓN DEL USUARIO\n\n` +

        `Nombre: ${usuario.nombre}\n` +

        `Usuario: @${usuario.usuario}\n` +

        `Documento: ${usuario.documento}\n` +

        `Correo: ${usuario.correo}\n` +

        `Teléfono: ${usuario.telefono}\n` +

        `Rol: ${usuario.rol}\n` +

        `Estado: ${usuario.estado}\n` +

        `Registro: ${usuario.fechaRegistro}`

    );

}


/* ----------------------------------------------------------=========
   EDITAR USUARIO
----------------------------------------------------------========= */

function editarUsuario(id) {

    const usuarios =
        obtenerUsuarios();


    const usuario =
        usuarios.find(
            item => item.id === id
        );


    if (!usuario) return;


    const nuevoNombre =
        prompt(
            "Nombre completo:",
            usuario.nombre
        );


    if (
        nuevoNombre === null
        ||
        nuevoNombre.trim() === ""
    ) {

        return;

    }


    usuario.nombre =
        nuevoNombre.trim();


    guardarUsuarios(usuarios);


    mostrarUsuarios();


    mostrarToast(
        "Usuario actualizado",
        "La información fue actualizada correctamente."
    );

}


/* ----------------------------------------------------------=========
   ELIMINAR USUARIO
----------------------------------------------------------========= */

function eliminarUsuario(id) {

    const usuarios =
        obtenerUsuarios();


    const usuario =
        usuarios.find(
            item => item.id === id
        );


    if (!usuario) return;


    const confirmar =
        confirm(
            `¿Estás segura de eliminar a ${usuario.nombre}?`
        );


    if (!confirmar) return;


    const nuevosUsuarios =
        usuarios.filter(
            item => item.id !== id
        );


    guardarUsuarios(nuevosUsuarios);


    mostrarUsuarios();


    mostrarToast(
        "Usuario eliminado",
        "El usuario fue eliminado correctamente."
    );

}


/* ----------------------------------------------------------=========
   TOAST
----------------------------------------------------------========= */

let toastTimer;


function mostrarToast(titulo, mensaje) {

    const toast =
        document.getElementById("toast");


    const toastTitle =
        document.getElementById("toastTitle");


    const toastMessage =
        document.getElementById("toastMessage");


    toastTitle.textContent =
        titulo;


    toastMessage.textContent =
        mensaje;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 3500);

}


/* ----------------------------------------------------------=========
   EVENTOS
----------------------------------------------------------========= */

newUserBtn.addEventListener(
    "click",
    abrirModal
);


closeModal.addEventListener(
    "click",
    cerrarModal
);


cancelModal.addEventListener(
    "click",
    cerrarModal
);


userForm.addEventListener(
    "submit",
    registrarUsuario
);


searchInput.addEventListener(
    "input",
    mostrarUsuarios
);


roleFilter.addEventListener(
    "change",
    mostrarUsuarios
);


statusFilter.addEventListener(
    "change",
    mostrarUsuarios
);


clearFilters.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        roleFilter.value = "todos";

        statusFilter.value = "todos";

        mostrarUsuarios();

    }
);


/* ----------------------------------------------------------=========
   ACCIONES TABLA
----------------------------------------------------------========= */

tableBody.addEventListener(
    "click",
    event => {

        const boton =
            event.target.closest(
                ".action-btn"
            );


        if (!boton) return;


        const id =
            Number(
                boton.dataset.id
            );


        if (
            boton.classList.contains(
                "view"
            )
        ) {

            verUsuario(id);

        }


        if (
            boton.classList.contains(
                "edit"
            )
        ) {

            editarUsuario(id);

        }


        if (
            boton.classList.contains(
                "delete"
            )
        ) {

            eliminarUsuario(id);

        }

    }
);


/* ----------------------------------------------------------=========
   CERRAR TOAST
----------------------------------------------------------========= */

document
    .getElementById("closeToast")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById("toast")
                .classList.remove("show");

        }
    );


/* ----------------------------------------------------------=========
   CERRAR MODAL HACIENDO CLICK AFUERA
----------------------------------------------------------========= */

userModal.addEventListener(
    "click",
    event => {

        if (
            event.target === userModal
        ) {

            cerrarModal();

        }

    }
);


/* ----------------------------------------------------------=========
   ESCAPE
----------------------------------------------------------========= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
            &&
            !userModal.hidden
        ) {

            cerrarModal();

        }

    }
);


/* ----------------------------------------------------------=========
   INICIAR
----------------------------------------------------------========= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        obtenerUsuarios();

        mostrarUsuarios();

    }
);