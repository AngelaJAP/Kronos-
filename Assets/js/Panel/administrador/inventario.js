/* ----------------------------------------------------------=========
   KRONOS
   INVENTARIO - JAVASCRIPT
----------------------------------------------------------========= */


/* ----------------------------------------------------------=========
   DATOS DEL INVENTARIO
----------------------------------------------------------========= */

let inventory = [

    {
        id: 1,
        name: "Memoria RAM 8GB DDR4",
        code: "INV-0001",
        category: "componentes",
        quantity: 12,
        minimum: 5,
        location: "Estante A1",
        description: "Memoria RAM DDR4 de 8GB"
    },

    {
        id: 2,
        name: "Disco SSD 480GB",
        code: "INV-0002",
        category: "componentes",
        quantity: 4,
        minimum: 5,
        location: "Estante A2",
        description: "Unidad SSD de 480GB"
    },

    {
        id: 3,
        name: "Cable HDMI",
        code: "INV-0003",
        category: "accesorios",
        quantity: 18,
        minimum: 5,
        location: "Estante B1",
        description: "Cable HDMI de alta velocidad"
    },

    {
        id: 4,
        name: "Teclado USB",
        code: "INV-0004",
        category: "accesorios",
        quantity: 8,
        minimum: 3,
        location: "Estante B2",
        description: "Teclado USB para equipos"
    },

    {
        id: 5,
        name: "Pasta térmica",
        code: "INV-0005",
        category: "repuestos",
        quantity: 0,
        minimum: 3,
        location: "Estante C1",
        description: "Pasta térmica para procesadores"
    }

];


/* ----------------------------------------------------------=========
   ELEMENTOS
----------------------------------------------------------========= */

const tableBody =
    document.getElementById("inventoryTableBody");

const emptyInventory =
    document.getElementById("emptyInventory");

const searchInput =
    document.getElementById("searchInventory");

const categoryFilter =
    document.getElementById("categoryFilter");

const stockFilter =
    document.getElementById("stockFilter");

const clearFilters =
    document.getElementById("clearFilters");

const totalProducts =
    document.getElementById("totalProducts");

const availableProducts =
    document.getElementById("availableProducts");

const lowStockProducts =
    document.getElementById("lowStockProducts");

const outOfStockProducts =
    document.getElementById("outOfStockProducts");

const inventoryCounter =
    document.getElementById("inventoryCounter");

const productModal =
    document.getElementById("productModal");

const newProductBtn =
    document.getElementById("newProductBtn");

const closeProductModal =
    document.getElementById("closeProductModal");

const cancelProduct =
    document.getElementById("cancelProduct");

const productForm =
    document.getElementById("productForm");


/* ----------------------------------------------------------=========
   NOMBRE CATEGORÍA
----------------------------------------------------------========= */

function getCategoryName(category) {

    const categories = {

        repuestos: "Repuestos",

        accesorios: "Accesorios",

        componentes: "Componentes",

        herramientas: "Herramientas",

        otros: "Otros"

    };

    return categories[category] || category;

}


/* ----------------------------------------------------------=========
   ESTADO DEL STOCK
----------------------------------------------------------========= */

function getStockStatus(product) {

    if (product.quantity <= 0) {

        return {

            text: "Agotado",

            className: "empty"

        };

    }

    if (product.quantity <= product.minimum) {

        return {

            text: "Stock bajo",

            className: "low"

        };

    }

    return {

        text: "Disponible",

        className: "available"

    };

}


/* ----------------------------------------------------------=========
   ICONO CATEGORÍA
----------------------------------------------------------========= */

function getCategoryIcon(category) {

    const icons = {

        repuestos: "fa-gears",

        accesorios: "fa-plug",

        componentes: "fa-microchip",

        herramientas: "fa-screwdriver-wrench",

        otros: "fa-box"

    };

    return icons[category] || "fa-box";

}


/* ----------------------------------------------------------=========
   RENDERIZAR TABLA
----------------------------------------------------------========= */

function renderInventory() {

    const search =
        searchInput.value
        .toLowerCase()
        .trim();

    const category =
        categoryFilter.value;

    const stock =
        stockFilter.value;


    const filteredInventory =
        inventory.filter(product => {

            const matchesSearch =

                product.name
                    .toLowerCase()
                    .includes(search)

                ||

                product.code
                    .toLowerCase()
                    .includes(search);


            const matchesCategory =

                category === "todos"

                ||

                product.category === category;


            const status =
                getStockStatus(product);

            const matchesStock =

                stock === "todos"

                ||

                status.className === stock;


            return (

                matchesSearch

                &&

                matchesCategory

                &&

                matchesStock

            );

        });


    tableBody.innerHTML = "";


    if (filteredInventory.length === 0) {

        emptyInventory.style.display = "block";

    } else {

        emptyInventory.style.display = "none";


        filteredInventory.forEach(product => {

            const status =
                getStockStatus(product);


            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>

                    <div class="product-cell">

                        <div class="product-icon">

                            <i class="fas ${getCategoryIcon(product.category)}"></i>

                        </div>

                        <div class="product-name">

                            <strong>
                                ${product.name}
                            </strong>

                            <span>
                                ${product.description || "Sin descripción"}
                            </span>

                        </div>

                    </div>

                </td>


                <td>

                    <span class="code">
                        ${product.code}
                    </span>

                </td>


                <td>

                    <span class="category-badge">

                        ${getCategoryName(product.category)}

                    </span>

                </td>


                <td>

                    <span class="
                        quantity
                        ${status.className === "low" ? "low" : ""}
                        ${status.className === "empty" ? "empty" : ""}
                    ">

                        ${product.quantity}

                    </span>

                </td>


                <td>

                    ${product.minimum}

                </td>


                <td>

                    <span class="
                        stock-status
                        ${status.className}
                    ">

                        ${status.text}

                    </span>

                </td>


                <td>

                    ${product.location}

                </td>


                <td>

                    <div class="table-actions">


                        <button
                            class="table-action view"
                            title="Ver producto"
                            onclick="viewProduct(${product.id})">

                            <i class="fas fa-eye"></i>

                        </button>


                        <button
                            class="table-action edit"
                            title="Editar producto"
                            onclick="editProduct(${product.id})">

                            <i class="fas fa-pen"></i>

                        </button>


                        <button
                            class="table-action delete"
                            title="Eliminar producto"
                            onclick="deleteProduct(${product.id})">

                            <i class="fas fa-trash"></i>

                        </button>


                    </div>

                </td>

            `;


            tableBody.appendChild(row);

        });

    }


    inventoryCounter.textContent =

        `Mostrando ${filteredInventory.length} producto${filteredInventory.length !== 1 ? "s" : ""}`;


    updateStatistics();

}


/* ----------------------------------------------------------=========
   ESTADÍSTICAS
----------------------------------------------------------========= */

function updateStatistics() {

    const total =
        inventory.length;


    const available =
        inventory.filter(product =>

            getStockStatus(product).className === "available"

        ).length;


    const low =
        inventory.filter(product =>

            getStockStatus(product).className === "low"

        ).length;


    const empty =
        inventory.filter(product =>

            getStockStatus(product).className === "empty"

        ).length;


    totalProducts.textContent =
        total;

    availableProducts.textContent =
        available;

    lowStockProducts.textContent =
        low;

    outOfStockProducts.textContent =
        empty;

}


/* ----------------------------------------------------------=========
   BUSCADOR
----------------------------------------------------------========= */

searchInput.addEventListener(

    "input",

    renderInventory

);


/* ----------------------------------------------------------=========
   FILTROS
----------------------------------------------------------========= */

categoryFilter.addEventListener(

    "change",

    renderInventory

);


stockFilter.addEventListener(

    "change",

    renderInventory

);


/* ----------------------------------------------------------=========
   LIMPIAR FILTROS
----------------------------------------------------------========= */

clearFilters.addEventListener(

    "click",

    () => {

        searchInput.value = "";

        categoryFilter.value = "todos";

        stockFilter.value = "todos";

        renderInventory();

    }

);


/* ----------------------------------------------------------=========
   ABRIR MODAL
----------------------------------------------------------========= */

function openProductModal() {

    productModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/* ----------------------------------------------------------=========
   CERRAR MODAL
----------------------------------------------------------========= */

function closeModal() {

    productModal.classList.remove("show");

    document.body.style.overflow = "";

}


/* ----------------------------------------------------------=========
   BOTONES MODAL
----------------------------------------------------------========= */

newProductBtn.addEventListener(

    "click",

    openProductModal

);


closeProductModal.addEventListener(

    "click",

    closeModal

);


cancelProduct.addEventListener(

    "click",

    closeModal

);


/* ----------------------------------------------------------=========
   CERRAR HACIENDO CLICK AFUERA
----------------------------------------------------------========= */

productModal.addEventListener(

    "click",

    event => {

        if (event.target === productModal) {

            closeModal();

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

            productModal.classList.contains("show")

        ) {

            closeModal();

        }

    }

);


/* ----------------------------------------------------------=========
   CREAR PRODUCTO
----------------------------------------------------------========= */

productForm.addEventListener(

    "submit",

    event => {

        event.preventDefault();


        const name =
            document.getElementById("productName").value.trim();

        const code =
            document.getElementById("productCode").value.trim();

        const category =
            document.getElementById("productCategory").value;

        const quantity =
            Number(document.getElementById("productQuantity").value);

        const minimum =
            Number(document.getElementById("productMinimum").value);

        const location =
            document.getElementById("productLocation").value.trim();

        const description =
            document.getElementById("productDescription").value.trim();


        if (!name || !code || !category) {

            alert("Completa los campos obligatorios.");

            return;

        }


        const exists =
            inventory.some(

                product =>

                    product.code.toLowerCase()
                    ===
                    code.toLowerCase()

            );


        if (exists) {

            alert("Ya existe un producto con ese código.");

            return;

        }


        const newProduct = {

            id:
                Date.now(),

            name,

            code,

            category,

            quantity,

            minimum,

            location,

            description

        };


        inventory.push(newProduct);


        renderInventory();


        productForm.reset();


        closeModal();


        alert("Producto registrado correctamente.");

    }

);


/* ----------------------------------------------------------=========
   VER PRODUCTO
----------------------------------------------------------========= */

function viewProduct(id) {

    const product =
        inventory.find(

            item => item.id === id

        );


    if (!product) return;


    const status =
        getStockStatus(product);


    alert(

        `PRODUCTO\n\n` +

        `Nombre: ${product.name}\n` +

        `Código: ${product.code}\n` +

        `Categoría: ${getCategoryName(product.category)}\n` +

        `Cantidad: ${product.quantity}\n` +

        `Stock mínimo: ${product.minimum}\n` +

        `Estado: ${status.text}\n` +

        `Ubicación: ${product.location}`

    );

}


/* ----------------------------------------------------------=========
   EDITAR PRODUCTO
----------------------------------------------------------========= */

function editProduct(id) {

    const product =
        inventory.find(

            item => item.id === id

        );


    if (!product) return;


    document.getElementById("productName").value =
        product.name;

    document.getElementById("productCode").value =
        product.code;

    document.getElementById("productCategory").value =
        product.category;

    document.getElementById("productQuantity").value =
        product.quantity;

    document.getElementById("productMinimum").value =
        product.minimum;

    document.getElementById("productLocation").value =
        product.location;

    document.getElementById("productDescription").value =
        product.description || "";


    openProductModal();


    productForm.dataset.editingId =
        id;

}


/* ----------------------------------------------------------=========
   ELIMINAR PRODUCTO
----------------------------------------------------------========= */

function deleteProduct(id) {

    const product =
        inventory.find(

            item => item.id === id

        );


    if (!product) return;


    const confirmDelete =
        confirm(

            `¿Deseas eliminar "${product.name}" del inventario?`

        );


    if (!confirmDelete) return;


    inventory =
        inventory.filter(

            item => item.id !== id

        );


    renderInventory();

}


/* ----------------------------------------------------------=========
   INICIALIZAR
----------------------------------------------------------========= */

renderInventory();