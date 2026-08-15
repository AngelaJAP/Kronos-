/* ----------------------------------------------------------=========
   KRONOS
   EQUIPOS - JAVASCRIPT
----------------------------------------------------------========= */


/* ----------------------------------------------------------=========
   CONFIGURACIÓN
----------------------------------------------------------========= */

const STORAGE_KEY = "kronos_equipos";

const ITEMS_PER_PAGE = 8;

let equipos = [];

let filteredEquipos = [];

let currentPage = 1;

let editingId = null;


/* ----------------------------------------------------------=========
   EQUIPOS INICIALES
----------------------------------------------------------========= */

const equiposIniciales = [

    {
        id: 1,
        cliente: "Carlos Rodríguez",
        documento: "100000001",
        tipo: "Portátil",
        marca: "Lenovo",
        modelo: "IdeaPad 3",
        serial: "LNV458921",
        estado: "En diagnóstico",
        tecnico: "Andrés Gómez",
        fecha: "2026-08-10",
        descripcion: "El equipo se apaga inesperadamente."
    },

    {
        id: 2,
        cliente: "Laura Martínez",
        documento: "100000002",
        tipo: "Computador",
        marca: "HP",
        modelo: "Pavilion",
        serial: "HP784521",
        estado: "En reparación",
        tecnico: "Carlos Torres",
        fecha: "2026-08-09",
        descripcion: "Problemas con el sistema operativo."
    },

    {
        id: 3,
        cliente: "Andrés Gómez",
        documento: "100000003",
        tipo: "Impresora",
        marca: "Epson",
        modelo: "L3250",
        serial: "EPS784512",
        estado: "Recibido",
        tecnico: "Laura Pérez",
        fecha: "2026-08-11",
        descripcion: "No imprime correctamente."
    },

    {
        id: 4,
        cliente: "María González",
        documento: "100000004",
        tipo: "Celular",
        marca: "Samsung",
        modelo: "Galaxy A16",
        serial: "SAM458921",
        estado: "Listo para entregar",
        tecnico: "Andrés Gómez",
        fecha: "2026-08-08",
        descripcion: "Cambio de pantalla."
    },

    {
        id: 5,
        cliente: "Pedro Ramírez",
        documento: "100000005",
        tipo: "Monitor",
        marca: "LG",
        modelo: "UltraGear",
        serial: "LG784521",
        estado: "Entregado",
        tecnico: "Carlos Torres",
        fecha: "2026-08-05",
        descripcion: "Cambio de fuente de poder."
    },

    {
        id: 6,
        cliente: "Sofía Hernández",
        documento: "100000006",
        tipo: "Tablet",
        marca: "Samsung",
        modelo: "Galaxy Tab",
        serial: "TAB458721",
        estado: "En diagnóstico",
        tecnico: "Laura Pérez",
        fecha: "2026-08-12",
        descripcion: "La pantalla táctil no responde."
    }

];


/* ----------------------------------------------------------=========
   INICIO
----------------------------------------------------------========= */

document.addEventListener("DOMContentLoaded", () => {

    cargarEquipos();

    configurarEventos();

    aplicarFiltros();

});


/* ----------------------------------------------------------=========
   CARGAR EQUIPOS
----------------------------------------------------------========= */

function cargarEquipos() {

    const guardados = localStorage.getItem(STORAGE_KEY);

    if (guardados) {

        try {

            equipos = JSON.parse(guardados);

        } catch (error) {

            equipos = [...equiposIniciales];

            guardarEquipos();

        }

    } else {

        equipos = [...equiposIniciales];

        guardarEquipos();

    }

}


/* ----------------------------------------------------------=========
   GUARDAR
----------------------------------------------------------========= */

function guardarEquipos() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(equipos)
    );

}


/* ----------------------------------------------------------=========
   EVENTOS
----------------------------------------------------------========= */

function configurarEventos() {


    /* NUEVO EQUIPO */

    document
        .getElementById("openEquipmentModal")
        .addEventListener("click", () => {

            abrirModalNuevo();

        });


    /* CERRAR MODAL */

    document
        .getElementById("closeEquipmentModal")
        .addEventListener("click", cerrarModal);


    document
        .getElementById("cancelEquipment")
        .addEventListener("click", cerrarModal);


    /* FORMULARIO */

    document
        .getElementById("equipmentForm")
        .addEventListener("submit", guardarEquipo);


    /* DETALLES */

    document
        .getElementById("closeDetailsModal")
        .addEventListener("click", () => {

            document
                .getElementById("detailsModal")
                .classList.remove("show");

        });


    /* BUSCADOR */

    document
        .getElementById("globalSearch")
        .addEventListener("input", () => {

            currentPage = 1;

            aplicarFiltros();

        });


    /* FILTRO ESTADO */

    document
        .getElementById("statusFilter")
        .addEventListener("change", () => {

            currentPage = 1;

            aplicarFiltros();

        });


    /* FILTRO TIPO */

    document
        .getElementById("typeFilter")
        .addEventListener("change", () => {

            currentPage = 1;

            aplicarFiltros();

        });


    /* LIMPIAR */

    document
        .getElementById("clearFilters")
        .addEventListener("click", limpiarFiltros);


    /* PAGINACIÓN */

    document
        .getElementById("previousPage")
        .addEventListener("click", () => {

            if (currentPage > 1) {

                currentPage--;

                renderizarTabla();

            }

        });


    document
        .getElementById("nextPage")
        .addEventListener("click", () => {

            const totalPages =
                Math.ceil(filteredEquipos.length / ITEMS_PER_PAGE);

            if (currentPage < totalPages) {

                currentPage++;

                renderizarTabla();

            }

        });


    /* CERRAR MODAL AL HACER CLICK AFUERA */

    document
        .getElementById("equipmentModal")
        .addEventListener("click", (event) => {

            if (event.target.id === "equipmentModal") {

                cerrarModal();

            }

        });


    document
        .getElementById("detailsModal")
        .addEventListener("click", (event) => {

            if (event.target.id === "detailsModal") {

                document
                    .getElementById("detailsModal")
                    .classList.remove("show");

            }

        });


    /* ESC */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            cerrarModal();

            document
                .getElementById("detailsModal")
                .classList.remove("show");

        }

    });

}


/* ----------------------------------------------------------=========
   FILTROS
----------------------------------------------------------========= */

function aplicarFiltros() {

    const search =
        document
            .getElementById("globalSearch")
            .value
            .toLowerCase()
            .trim();


    const status =
        document.getElementById("statusFilter").value;


    const type =
        document.getElementById("typeFilter").value;


    filteredEquipos = equipos.filter(equipo => {


        const coincideBusqueda =

            !search ||

            equipo.cliente.toLowerCase().includes(search) ||

            equipo.documento.toLowerCase().includes(search) ||

            equipo.tipo.toLowerCase().includes(search) ||

            equipo.marca.toLowerCase().includes(search) ||

            equipo.modelo.toLowerCase().includes(search) ||

            equipo.serial.toLowerCase().includes(search);


        const coincideEstado =

            status === "todos" ||

            equipo.estado === status;


        const coincideTipo =

            type === "todos" ||

            equipo.tipo === type;


        return (

            coincideBusqueda &&

            coincideEstado &&

            coincideTipo

        );

    });


    renderizarTabla();

    actualizarEstadisticas();

}


/* ----------------------------------------------------------=========
   RENDER TABLA
----------------------------------------------------------========= */

function renderizarTabla() {

    const tbody =
        document.getElementById("equipmentTableBody");


    const emptyState =
        document.getElementById("emptyState");


    tbody.innerHTML = "";


    const totalPages =
        Math.max(
            1,
            Math.ceil(
                filteredEquipos.length /
                ITEMS_PER_PAGE
            )
        );


    if (currentPage > totalPages) {

        currentPage = totalPages;

    }


    const start =
        (currentPage - 1) *
        ITEMS_PER_PAGE;


    const end =
        start +
        ITEMS_PER_PAGE;


    const pagina =
        filteredEquipos.slice(
            start,
            end
        );


    if (pagina.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";


        pagina.forEach(equipo => {

            tbody.appendChild(
                crearFila(equipo)
            );

        });

    }


    document.getElementById("currentPage").textContent =
        currentPage;


    document.getElementById("previousPage").disabled =
        currentPage <= 1;


    document.getElementById("nextPage").disabled =
        currentPage >= totalPages;


    document.getElementById("tableCount").textContent =

        `${filteredEquipos.length} ${filteredEquipos.length === 1
            ? "equipo"
            : "equipos"
        }`;


    document.getElementById("showingText").textContent =

        `Mostrando ${filteredEquipos.length
        } ${filteredEquipos.length === 1
            ? "equipo"
            : "equipos"
        }`;

}


/* ----------------------------------------------------------=========
   CREAR FILA
----------------------------------------------------------========= */

function crearFila(equipo) {

    const tr =
        document.createElement("tr");


    const icon =
        obtenerIconoEquipo(equipo.tipo);


    const claseEstado =
        obtenerClaseEstado(equipo.estado);


    tr.innerHTML = `

        <td>

            <div class="equipment-name">

                <div class="equipment-icon">

                    <i class="${icon}"></i>

                </div>

                <div class="equipment-name-content">

                    <strong>
                        ${escapeHTML(equipo.marca)}
                        ${escapeHTML(equipo.modelo)}
                    </strong>

                    <span>
                        S/N: ${escapeHTML(equipo.serial || "Sin registrar")}
                    </span>

                </div>

            </div>

        </td>


        <td>

            <div class="client-cell">

                <strong>
                    ${escapeHTML(equipo.cliente)}
                </strong>

                <span>
                    Cliente
                </span>

            </div>

        </td>


        <td>
            ${escapeHTML(equipo.documento)}
        </td>


        <td>

            <span class="type-badge">

                ${escapeHTML(equipo.tipo)}

            </span>

        </td>


        <td>
            ${escapeHTML(equipo.marca)}
        </td>


        <td>

            <span class="status-badge ${claseEstado}">

                ${escapeHTML(equipo.estado)}

            </span>

        </td>


        <td>
            ${formatearFecha(equipo.fecha)}
        </td>


        <td>

            <div class="table-actions">


                <button
                    class="table-action"
                    title="Ver detalles"
                    onclick="verDetalles(${equipo.id})"
                >

                    <i class="fas fa-eye"></i>

                </button>


                <button
                    class="table-action"
                    title="Editar"
                    onclick="editarEquipo(${equipo.id})"
                >

                    <i class="fas fa-pen"></i>

                </button>


                <button
                    class="table-action delete"
                    title="Eliminar"
                    onclick="eliminarEquipo(${equipo.id})"
                >

                    <i class="fas fa-trash"></i>

                </button>


            </div>

        </td>

    `;


    return tr;

}


/* ----------------------------------------------------------=========
   ICONOS
----------------------------------------------------------========= */

function obtenerIconoEquipo(tipo) {

    const iconos = {

        "Portátil": "fas fa-laptop",

        "Computador": "fas fa-desktop",

        "Impresora": "fas fa-print",

        "Monitor": "fas fa-display",

        "Celular": "fas fa-mobile-screen",

        "Tablet": "fas fa-tablet-screen-button",

        "Otro": "fas fa-microchip"

    };


    return iconos[tipo] || "fas fa-laptop";

}


/* ----------------------------------------------------------=========
   CLASE ESTADO
----------------------------------------------------------========= */

function obtenerClaseEstado(estado) {

    const clases = {

        "Recibido": "status-recibido",

        "En diagnóstico": "status-diagnostico",

        "En reparación": "status-reparacion",

        "Listo para entregar": "status-listo",

        "Entregado": "status-entregado"

    };


    return clases[estado] || "status-recibido";

}


/* ----------------------------------------------------------=========
   ESTADÍSTICAS
----------------------------------------------------------========= */

function actualizarEstadisticas() {

    document.getElementById("totalEquipment").textContent =
        equipos.length;


    document.getElementById("diagnosticEquipment").textContent =

        equipos.filter(
            equipo =>
                equipo.estado === "En diagnóstico"
        ).length;


    document.getElementById("repairEquipment").textContent =

        equipos.filter(
            equipo =>
                equipo.estado === "En reparación"
        ).length;


    document.getElementById("readyEquipment").textContent =

        equipos.filter(
            equipo =>
                equipo.estado === "Listo para entregar"
        ).length;

}


/* ----------------------------------------------------------=========
   ABRIR MODAL NUEVO
----------------------------------------------------------========= */

function abrirModalNuevo() {

    editingId = null;


    document.getElementById("modalTitle").textContent =
        "Nuevo equipo";


    document.getElementById("saveButtonText").textContent =
        "Registrar equipo";


    document
        .getElementById("equipmentForm")
        .reset();


    document
        .getElementById("equipmentModal")
        .classList.add("show");

}


/* ----------------------------------------------------------=========
   CERRAR MODAL
----------------------------------------------------------========= */

function cerrarModal() {

    document
        .getElementById("equipmentModal")
        .classList.remove("show");


    editingId = null;

}


/* ----------------------------------------------------------=========
   GUARDAR EQUIPO
----------------------------------------------------------========= */

function guardarEquipo(event) {

    event.preventDefault();


    const equipo = {

        cliente:
            document.getElementById("clientName").value.trim(),

        documento:
            document.getElementById("clientDocument").value.trim(),

        tipo:
            document.getElementById("equipmentType").value,

        marca:
            document.getElementById("equipmentBrand").value.trim(),

        modelo:
            document.getElementById("equipmentModel").value.trim(),

        serial:
            document.getElementById("equipmentSerial").value.trim(),

        estado:
            document.getElementById("equipmentStatus").value,

        tecnico:
            document.getElementById("technician").value.trim(),

        descripcion:
            document.getElementById("equipmentDescription").value.trim()

    };


    if (!equipo.cliente ||
        !equipo.documento ||
        !equipo.tipo ||
        !equipo.marca) {

        mostrarToast(
            "Campos incompletos",
            "Completa los campos obligatorios.",
            "error"
        );

        return;

    }


    if (editingId !== null) {

        const index =
            equipos.findIndex(
                item =>
                    item.id === editingId
            );


        if (index !== -1) {

            equipos[index] = {

                ...equipos[index],

                ...equipo

            };

        }


        mostrarToast(
            "Equipo actualizado",
            "La información del equipo fue actualizada correctamente.",
            "success"
        );


    } else {


        const nuevoEquipo = {

            id: Date.now(),

            ...equipo,

            fecha:
                new Date()
                    .toISOString()
                    .split("T")[0]

        };


        equipos.unshift(nuevoEquipo);


        mostrarToast(
            "Equipo registrado",
            "El nuevo equipo fue agregado correctamente.",
            "success"
        );

    }


    guardarEquipos();


    cerrarModal();


    currentPage = 1;


    aplicarFiltros();

}


/* ----------------------------------------------------------=========
   EDITAR
----------------------------------------------------------========= */

function editarEquipo(id) {

    const equipo =
        equipos.find(
            item =>
                item.id === id
        );


    if (!equipo) return;


    editingId = id;


    document.getElementById("modalTitle").textContent =
        "Editar equipo";


    document.getElementById("saveButtonText").textContent =
        "Guardar cambios";


    document.getElementById("clientName").value =
        equipo.cliente;


    document.getElementById("clientDocument").value =
        equipo.documento;


    document.getElementById("equipmentType").value =
        equipo.tipo;


    document.getElementById("equipmentBrand").value =
        equipo.marca;


    document.getElementById("equipmentModel").value =
        equipo.modelo;


    document.getElementById("equipmentSerial").value =
        equipo.serial || "";


    document.getElementById("equipmentStatus").value =
        equipo.estado;


    document.getElementById("technician").value =
        equipo.tecnico || "";


    document.getElementById("equipmentDescription").value =
        equipo.descripcion || "";


    document
        .getElementById("equipmentModal")
        .classList.add("show");

}


/* ----------------------------------------------------------=========
   ELIMINAR
----------------------------------------------------------========= */

function eliminarEquipo(id) {

    const equipo =
        equipos.find(
            item =>
                item.id === id
        );


    if (!equipo) return;


    const confirmar =
        confirm(
            `¿Deseas eliminar el equipo ${equipo.marca} ${equipo.modelo}?`
        );


    if (!confirmar) return;


    equipos =
        equipos.filter(
            item =>
                item.id !== id
        );


    guardarEquipos();


    aplicarFiltros();


    mostrarToast(
        "Equipo eliminado",
        "El equipo fue eliminado del sistema.",
        "success"
    );

}


/* ----------------------------------------------------------=========
   VER DETALLES
----------------------------------------------------------========= */

function verDetalles(id) {

    const equipo =
        equipos.find(
            item =>
                item.id === id
        );


    if (!equipo) return;


    const contenedor =
        document.getElementById("equipmentDetails");


    contenedor.innerHTML = `

        <div class="details-content">


            <div class="detail-item">

                <span>
                    Cliente
                </span>

                <strong>
                    ${escapeHTML(equipo.cliente)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Documento
                </span>

                <strong>
                    ${escapeHTML(equipo.documento)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Tipo
                </span>

                <strong>
                    ${escapeHTML(equipo.tipo)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Marca
                </span>

                <strong>
                    ${escapeHTML(equipo.marca)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Modelo
                </span>

                <strong>
                    ${escapeHTML(equipo.modelo || "No registrado")}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Número de serie
                </span>

                <strong>
                    ${escapeHTML(equipo.serial || "No registrado")}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Estado
                </span>

                <strong>
                    ${escapeHTML(equipo.estado)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Técnico
                </span>

                <strong>
                    ${escapeHTML(equipo.tecnico || "Sin asignar")}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Fecha de recepción
                </span>

                <strong>
                    ${formatearFecha(equipo.fecha)}
                </strong>

            </div>


            <div class="detail-item full">

                <span>
                    Descripción
                </span>

                <strong>
                    ${escapeHTML(
        equipo.descripcion ||
        "Sin descripción registrada."
    )}
                </strong>

            </div>


        </div>

    `;


    document
        .getElementById("detailsModal")
        .classList.add("show");

}


/* ----------------------------------------------------------=========
   LIMPIAR FILTROS
----------------------------------------------------------========= */

function limpiarFiltros() {

    document.getElementById("globalSearch").value = "";

    document.getElementById("statusFilter").value =
        "todos";

    document.getElementById("typeFilter").value =
        "todos";


    currentPage = 1;


    aplicarFiltros();

}


/* ----------------------------------------------------------=========
   FECHA
----------------------------------------------------------========= */

function formatearFecha(fecha) {

    if (!fecha) {

        return "Sin fecha";

    }


    const partes =
        fecha.split("-");


    if (partes.length !== 3) {

        return fecha;

    }


    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


/* ----------------------------------------------------------=========
   ESCAPE HTML
----------------------------------------------------------========= */

function escapeHTML(texto) {

    if (texto === null ||
        texto === undefined) {

        return "";

    }


    return String(texto)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


/* ----------------------------------------------------------=========
   TOAST
----------------------------------------------------------========= */

function mostrarToast(
    titulo,
    mensaje,
    tipo = "success"
) {

    const existente =
        document.querySelector(".equipment-toast");


    if (existente) {

        existente.remove();

    }


    const toast =
        document.createElement("div");


    toast.className =
        `equipment-toast ${tipo}`;


    const icon =
        tipo === "success"
            ? "fa-circle-check"
            : "fa-circle-exclamation";


    toast.innerHTML = `

        <div class="toast-icon">

            <i class="fas ${icon}"></i>

        </div>


        <div class="toast-content">

            <strong>
                ${escapeHTML(titulo)}
            </strong>

            <span>
                ${escapeHTML(mensaje)}
            </span>

        </div>


        <button class="toast-close">

            <i class="fas fa-xmark"></i>

        </button>

    `;


    document.body.appendChild(toast);


    requestAnimationFrame(() => {

        toast.classList.add("show");

    });


    toast
        .querySelector(".toast-close")
        .addEventListener("click", () => {

            cerrarToast(toast);

        });


    setTimeout(() => {

        cerrarToast(toast);

    }, 4000);

}


/* ----------------------------------------------------------=========
   CERRAR TOAST
----------------------------------------------------------========= */

function cerrarToast(toast) {

    if (!toast) return;


    toast.classList.remove("show");


    setTimeout(() => {

        toast.remove();

    }, 300);

}


/* ----------------------------------------------------------=========
   ESTILOS DEL TOAST DESDE JS
----------------------------------------------------------========= */

const toastStyles = document.createElement("style");

toastStyles.textContent = `

.equipment-toast {

    position: fixed;

    right: 25px;

    bottom: 25px;

    width: 330px;

    min-height: 65px;

    padding: 12px 14px;

    display: flex;

    align-items: center;

    gap: 10px;

    z-index: 99999;

    background: white;

    border: 1px solid #dfe6eb;

    border-radius: 10px;

    box-shadow: 0 12px 35px rgba(0,0,0,.14);

    transform: translateY(20px);

    opacity: 0;

    transition: .3s ease;

}


.equipment-toast.show {

    transform: translateY(0);

    opacity: 1;

}


.toast-icon {

    width: 35px;

    height: 35px;

    display: flex;

    align-items: center;

    justify-content: center;

    border-radius: 8px;

    background: #e9f8f1;

    color: #22a06b;

}


.equipment-toast.error .toast-icon {

    background: #fff0f1;

    color: #dc3545;

}


.toast-content {

    flex: 1;

    display: flex;

    flex-direction: column;

    gap: 2px;

}


.toast-content strong {

    color: #263238;

    font-size: 9px;

}


.toast-content span {

    color: #929da6;

    font-size: 8px;

}


.toast-close {

    background: transparent;

    color: #9aa3aa;

    cursor: pointer;

    font-size: 11px;

}

`;

document.head.appendChild(toastStyles);