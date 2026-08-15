/* ----------------------------------------------------------=========
   KRONOS
   ÓRDENES DE SERVICIO
----------------------------------------------------------========= */


document.addEventListener("DOMContentLoaded", () => {


    /* ----------------------------------------------------------=====
       DATOS DE EJEMPLO
    ----------------------------------------------------------===== */

    let orders = [

        {
            id: "OS-0001",
            client: "Carlos Rodríguez",
            equipment: "Computador portátil",
            technician: "Andrés Gómez",
            priority: "Alta",
            status: "En reparación",
            date: "12/08/2026",
            description: "El equipo presenta problemas de encendido."
        },

        {
            id: "OS-0002",
            client: "Laura Martínez",
            equipment: "Impresora",
            technician: "Carlos Rodríguez",
            priority: "Media",
            status: "En diagnóstico",
            date: "12/08/2026",
            description: "La impresora presenta problemas de impresión."
        },

        {
            id: "OS-0003",
            client: "Andrés Gómez",
            equipment: "Computador de escritorio",
            technician: "Carlos Rodríguez",
            priority: "Baja",
            status: "Recibida",
            date: "11/08/2026",
            description: "Mantenimiento preventivo."
        },

        {
            id: "OS-0004",
            client: "Administración KRONOS",
            equipment: "Monitor",
            technician: "Andrés Gómez",
            priority: "Alta",
            status: "Lista para entregar",
            date: "10/08/2026",
            description: "Cambio de componente interno."
        },

        {
            id: "OS-0005",
            client: "Laura Martínez",
            equipment: "Computador portátil",
            technician: "Carlos Rodríguez",
            priority: "Media",
            status: "Entregada",
            date: "08/08/2026",
            description: "Limpieza y mantenimiento general."
        }

    ];



    /* ----------------------------------------------------------=====
       ELEMENTOS
    ----------------------------------------------------------===== */

    const table = document.getElementById("ordersTable");

    const emptyState = document.getElementById("emptyState");

    const orderSearch = document.getElementById("orderSearch");

    const statusFilter = document.getElementById("statusFilter");

    const priorityFilter = document.getElementById("priorityFilter");

    const clearFilters = document.getElementById("clearFilters");

    const newOrderBtn = document.getElementById("newOrderBtn");

    const orderModal = document.getElementById("orderModal");

    const detailsModal = document.getElementById("detailsModal");

    const closeModal = document.getElementById("closeModal");

    const cancelModal = document.getElementById("cancelModal");

    const closeDetails = document.getElementById("closeDetails");

    const orderForm = document.getElementById("orderForm");

    const tableCount = document.getElementById("tableCount");

    const showingText = document.getElementById("showingText");



    /* ----------------------------------------------------------=====
       ESTADÍSTICAS
    ----------------------------------------------------------===== */

    function updateStatistics() {

        const total = orders.length;

        const process = orders.filter(order =>

            order.status === "En diagnóstico" ||
            order.status === "En reparación"

        ).length;


        const ready = orders.filter(order =>

            order.status === "Lista para entregar"

        ).length;


        const high = orders.filter(order =>

            order.priority === "Alta"

        ).length;


        document.getElementById("totalOrders").textContent = total;

        document.getElementById("processOrders").textContent = process;

        document.getElementById("readyOrders").textContent = ready;

        document.getElementById("highOrders").textContent = high;

    }



    /* ----------------------------------------------------------=====
       CLASE ESTADO
    ----------------------------------------------------------===== */

    function getStatusClass(status) {

        switch (status) {

            case "Recibida":
                return "status-recibida";

            case "En diagnóstico":
                return "status-diagnostico";

            case "En reparación":
                return "status-reparacion";

            case "Lista para entregar":
                return "status-lista";

            case "Entregada":
                return "status-entregada";

            default:
                return "";

        }

    }



    /* ----------------------------------------------------------=====
       CLASE PRIORIDAD
    ----------------------------------------------------------===== */

    function getPriorityClass(priority) {

        switch (priority) {

            case "Alta":
                return "priority-alta";

            case "Media":
                return "priority-media";

            case "Baja":
                return "priority-baja";

            default:
                return "";

        }

    }



    /* ----------------------------------------------------------=====
       FILTRAR
    ----------------------------------------------------------===== */

    function getFilteredOrders() {

        const search = orderSearch.value
            .toLowerCase()
            .trim();

        const status = statusFilter.value;

        const priority = priorityFilter.value;


        return orders.filter(order => {


            const matchesSearch =

                order.id.toLowerCase().includes(search) ||

                order.client.toLowerCase().includes(search) ||

                order.equipment.toLowerCase().includes(search) ||

                order.technician.toLowerCase().includes(search);


            const matchesStatus =

                status === "todos" ||
                order.status === status;


            const matchesPriority =

                priority === "todas" ||
                order.priority === priority;


            return (

                matchesSearch &&
                matchesStatus &&
                matchesPriority

            );

        });

    }



    /* ----------------------------------------------------------=====
       RENDER TABLA
    ----------------------------------------------------------===== */

    function renderOrders() {

        const filteredOrders = getFilteredOrders();


        table.innerHTML = "";


        if (filteredOrders.length === 0) {

            emptyState.classList.add("show");

        } else {

            emptyState.classList.remove("show");


            filteredOrders.forEach(order => {


                const row = document.createElement("tr");


                row.innerHTML = `

                    <td>

                        <span class="order-number">

                            ${order.id}

                        </span>

                    </td>


                    <td>

                        <span class="client-name">

                            ${order.client}

                        </span>

                    </td>


                    <td>

                        ${order.equipment}

                    </td>


                    <td>

                        ${order.technician}

                    </td>


                    <td>

                        <span class="priority-badge ${getPriorityClass(order.priority)}">

                            ${order.priority}

                        </span>

                    </td>


                    <td>

                        <span class="status-badge ${getStatusClass(order.status)}">

                            ${order.status}

                        </span>

                    </td>


                    <td>

                        ${order.date}

                    </td>


                    <td>

                        <div class="table-actions">


                            <button

                                class="table-action"

                                title="Ver detalles"

                                data-action="view"

                                data-id="${order.id}">

                                <i class="fas fa-eye"></i>

                            </button>


                            <button

                                class="table-action"

                                title="Editar"

                                data-action="edit"

                                data-id="${order.id}">

                                <i class="fas fa-pen"></i>

                            </button>


                            <button

                                class="table-action delete"

                                title="Eliminar"

                                data-action="delete"

                                data-id="${order.id}">

                                <i class="fas fa-trash"></i>

                            </button>


                        </div>

                    </td>

                `;


                table.appendChild(row);

            });

        }


        const count = filteredOrders.length;


        tableCount.textContent =

            `${count} ${count === 1 ? "orden" : "órdenes"}`;


        showingText.textContent =

            `Mostrando ${count} ${count === 1 ? "orden" : "órdenes"}`;


        updateStatistics();

    }



    /* ----------------------------------------------------------=====
       BUSCADORES
    ----------------------------------------------------------===== */

    orderSearch.addEventListener(

        "input",

        renderOrders

    );


    statusFilter.addEventListener(

        "change",

        renderOrders

    );


    priorityFilter.addEventListener(

        "change",

        renderOrders

    );



    /* ----------------------------------------------------------=====
       LIMPIAR FILTROS
    ----------------------------------------------------------===== */

    clearFilters.addEventListener("click", () => {

        orderSearch.value = "";

        statusFilter.value = "todos";

        priorityFilter.value = "todas";

        renderOrders();

    });



    /* ----------------------------------------------------------=====
       ABRIR MODAL
    ----------------------------------------------------------===== */

    function openModal() {

        orderModal.classList.add("show");

        document.body.style.overflow = "hidden";

    }


    function closeOrderModal() {

        orderModal.classList.remove("show");

        document.body.style.overflow = "";

    }


    newOrderBtn.addEventListener(

        "click",

        openModal

    );


    closeModal.addEventListener(

        "click",

        closeOrderModal

    );


    cancelModal.addEventListener(

        "click",

        closeOrderModal

    );



    /* ----------------------------------------------------------=====
       CERRAR MODAL DETALLES
    ----------------------------------------------------------===== */

    closeDetails.addEventListener("click", () => {

        detailsModal.classList.remove("show");

        document.body.style.overflow = "";

    });



    /* ----------------------------------------------------------=====
       CERRAR HACIENDO CLICK AFUERA
    ----------------------------------------------------------===== */

    orderModal.addEventListener("click", event => {

        if (event.target === orderModal) {

            closeOrderModal();

        }

    });


    detailsModal.addEventListener("click", event => {

        if (event.target === detailsModal) {

            detailsModal.classList.remove("show");

            document.body.style.overflow = "";

        }

    });



    /* ----------------------------------------------------------=====
       CREAR ORDEN
    ----------------------------------------------------------===== */

    orderForm.addEventListener("submit", event => {

        event.preventDefault();


        const client = document.getElementById("client").value;

        const technician = document.getElementById("technician").value;

        const equipment = document.getElementById("equipment").value;

        const priority = document.getElementById("priority").value;

        const description = document.getElementById("description").value;


        if (

            !client ||
            !technician ||
            !equipment ||
            !description

        ) {

            alert("Por favor complete todos los campos.");

            return;

        }


        const number =

            String(orders.length + 1).padStart(4, "0");


        const newOrder = {

            id: `OS-${number}`,

            client,

            equipment,

            technician,

            priority,

            status: "Recibida",

            date: new Date().toLocaleDateString("es-CO"),

            description

        };


        orders.unshift(newOrder);


        orderForm.reset();


        closeOrderModal();


        renderOrders();


        alert("La orden de servicio fue registrada correctamente.");

    });



    /* ----------------------------------------------------------=====
       ACCIONES DE TABLA
    ----------------------------------------------------------===== */

    table.addEventListener("click", event => {


        const button = event.target.closest(

            "[data-action]"

        );


        if (!button) return;


        const action = button.dataset.action;

        const id = button.dataset.id;


        const order = orders.find(

            item => item.id === id

        );


        if (!order) return;



        /* VER */

        if (action === "view") {

            showDetails(order);

        }



        /* EDITAR */

        if (action === "edit") {

            editOrder(order);

        }



        /* ELIMINAR */

        if (action === "delete") {

            deleteOrder(order);

        }

    });



    /* ----------------------------------------------------------=====
       DETALLES
    ----------------------------------------------------------===== */

    function showDetails(order) {

        const container = document.getElementById(

            "orderDetails"

        );


        container.innerHTML = `

            <div class="details-content">

                <div class="details-grid">


                    <div class="detail-item">

                        <label>
                            Número de orden
                        </label>

                        <strong>
                            ${order.id}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Fecha
                        </label>

                        <strong>
                            ${order.date}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Cliente
                        </label>

                        <strong>
                            ${order.client}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Técnico
                        </label>

                        <strong>
                            ${order.technician}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Equipo
                        </label>

                        <strong>
                            ${order.equipment}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Prioridad
                        </label>

                        <strong>
                            ${order.priority}
                        </strong>

                    </div>


                    <div class="detail-item">

                        <label>
                            Estado
                        </label>

                        <strong>
                            ${order.status}
                        </strong>

                    </div>


                    <div class="detail-item full">

                        <label>
                            Descripción
                        </label>

                        <strong>
                            ${order.description}
                        </strong>

                    </div>


                </div>

            </div>

        `;


        detailsModal.classList.add("show");

        document.body.style.overflow = "hidden";

    }



    /* ----------------------------------------------------------=====
       EDITAR
    ----------------------------------------------------------===== */

    function editOrder(order) {

        const newStatus = prompt(

            `Estado actual: ${order.status}\n\n` +

            `Escriba el nuevo estado:\n` +

            `Recibida\n` +

            `En diagnóstico\n` +

            `En reparación\n` +

            `Lista para entregar\n` +

            `Entregada`,

            order.status

        );


        if (!newStatus) return;


        const validStatuses = [

            "Recibida",

            "En diagnóstico",

            "En reparación",

            "Lista para entregar",

            "Entregada"

        ];


        if (!validStatuses.includes(newStatus)) {

            alert("El estado ingresado no es válido.");

            return;

        }


        order.status = newStatus;


        renderOrders();

    }



    /* ----------------------------------------------------------=====
       ELIMINAR
    ----------------------------------------------------------===== */

    function deleteOrder(order) {

        const confirmation = confirm(

            `¿Está seguro de eliminar la orden ${order.id}?`

        );


        if (!confirmation) return;


        orders = orders.filter(

            item => item.id !== order.id

        );


        renderOrders();

    }



    /* ----------------------------------------------------------=====
       ESC
    ----------------------------------------------------------===== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeOrderModal();

            detailsModal.classList.remove("show");

            document.body.style.overflow = "";

        }

    });



    /* ----------------------------------------------------------=====
       INICIALIZAR
    ----------------------------------------------------------===== */

    renderOrders();

});