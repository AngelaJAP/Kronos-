/* ----------------------------------------------------------=========
   KRONOS
   REPORTES - PANEL ADMINISTRATIVO
----------------------------------------------------------========= */

document.addEventListener("DOMContentLoaded", () => {

    /* ----------------------------------------------------------=====
       ELEMENTOS
    ----------------------------------------------------------===== */

    const reportType = document.getElementById("reportType");
    const startDate = document.getElementById("startDate");
    const endDate = document.getElementById("endDate");
    const reportStatus = document.getElementById("reportStatus");

    const clearFilters =
        document.getElementById("clearFilters");

    const generateReport =
        document.getElementById("generateReport");

    const globalSearch =
        document.getElementById("globalSearch");

    const reportsTableBody =
        document.getElementById("reportsTableBody");


    /* ----------------------------------------------------------=====
       FECHA ACTUAL
    ----------------------------------------------------------===== */

    const today = new Date();

    const formatDate = (date) => {

        const year = date.getFullYear();

        const month =
            String(date.getMonth() + 1).padStart(2, "0");

        const day =
            String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };


    /* ----------------------------------------------------------=====
       ESTABLECER FECHA INICIAL
    ----------------------------------------------------------===== */

    const firstDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    startDate.value = formatDate(firstDay);

    endDate.value = formatDate(today);


    /* ----------------------------------------------------------=====
       GENERAR REPORTE
    ----------------------------------------------------------===== */

    generateReport.addEventListener("click", () => {

        const type =
            reportType.value;

        const start =
            startDate.value;

        const end =
            endDate.value;

        const status =
            reportStatus.value;


        /* VALIDAR FECHAS */

        if (start && end && start > end) {

            showMessage(
                "Fecha incorrecta",
                "La fecha inicial no puede ser posterior a la fecha final.",
                "error"
            );

            return;
        }


        /* TEXTO DEL REPORTE */

        const typeText =
            reportType.options[
                reportType.selectedIndex
            ].text;


        /* SIMULAR GENERACIÓN */

        const buttonText =
            generateReport.innerHTML;


        generateReport.disabled = true;

        generateReport.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            Generando...
        `;


        setTimeout(() => {

            generateReport.disabled = false;

            generateReport.innerHTML =
                buttonText;


            showMessage(
                "Reporte generado",
                `Se generó el ${typeText.toLowerCase()} correctamente.`,
                "success"
            );


            addReportToTable(
                typeText,
                start,
                end,
                status
            );

        }, 800);

    });


    /* ----------------------------------------------------------=====
       LIMPIAR FILTROS
    ----------------------------------------------------------===== */

    clearFilters.addEventListener("click", () => {

        reportType.value = "general";

        reportStatus.value = "todos";

        startDate.value =
            formatDate(firstDay);

        endDate.value =
            formatDate(today);

        showMessage(
            "Filtros limpiados",
            "Los criterios de búsqueda fueron restablecidos.",
            "success"
        );

    });


    /* ----------------------------------------------------------=====
       BÚSQUEDA
    ----------------------------------------------------------===== */

    globalSearch.addEventListener(
        "input",
        () => {

            const search =
                globalSearch.value
                    .toLowerCase()
                    .trim();


            const rows =
                reportsTableBody.querySelectorAll("tr");


            rows.forEach(row => {

                const text =
                    row.textContent.toLowerCase();


                row.style.display =
                    text.includes(search)
                        ? ""
                        : "none";

            });

        }
    );


    /* ----------------------------------------------------------=====
       AGREGAR REPORTE
    ----------------------------------------------------------===== */

    function addReportToTable(
        type,
        start,
        end,
        status
    ) {

        const id =
            "REP-" +
            String(
                reportsTableBody.children.length + 4
            ).padStart(3, "0");


        const date =
            new Date().toLocaleDateString(
                "es-CO",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <div class="report-name">

                    <div class="report-file-icon">

                        <i class="fas fa-file-pdf"></i>

                    </div>

                    <div>

                        <strong>
                            ${type}
                        </strong>

                        <span>
                            ${id}
                        </span>

                    </div>

                </div>

            </td>


            <td>
                ${type.replace("Reporte de ", "")}
            </td>


            <td>
                ${date}
            </td>


            <td>
                Administrador
            </td>


            <td>

                <span class="format pdf">
                    PDF
                </span>

            </td>


            <td>

                <div class="table-actions">

                    <button
                        class="action-btn view"
                        title="Ver">

                        <i class="fas fa-eye"></i>

                    </button>


                    <button
                        class="action-btn download"
                        title="Descargar">

                        <i class="fas fa-download"></i>

                    </button>


                    <button
                        class="action-btn print"
                        title="Imprimir">

                        <i class="fas fa-print"></i>

                    </button>

                </div>

            </td>

        `;


        reportsTableBody.prepend(row);


        attachActionEvents(row);

    }


    /* ----------------------------------------------------------=====
       ACCIONES DE TABLA
    ----------------------------------------------------------===== */

    function attachActionEvents(row) {

        const viewButton =
            row.querySelector(".view");


        const downloadButton =
            row.querySelector(".download");


        const printButton =
            row.querySelector(".print");


        if (viewButton) {

            viewButton.addEventListener(
                "click",
                () => {

                    showMessage(
                        "Vista previa",
                        "La vista previa del reporte estará disponible cuando se conecte la base de datos.",
                        "success"
                    );

                }
            );

        }


        if (downloadButton) {

            downloadButton.addEventListener(
                "click",
                () => {

                    showMessage(
                        "Descarga",
                        "La descarga estará disponible al conectar el módulo de generación de archivos.",
                        "success"
                    );

                }
            );

        }


        if (printButton) {

            printButton.addEventListener(
                "click",
                () => {

                    window.print();

                }
            );

        }

    }


    /* ----------------------------------------------------------=====
       ACCIONES EXISTENTES
    ----------------------------------------------------------===== */

    document
        .querySelectorAll(
            ".action-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    if (
                        button.classList.contains("view")
                    ) {

                        showMessage(
                            "Vista previa",
                            "La vista previa se habilitará al conectar el sistema con la base de datos.",
                            "success"
                        );

                    }


                    if (
                        button.classList.contains("download")
                    ) {

                        showMessage(
                            "Descarga",
                            "La descarga se habilitará cuando se configure la generación del archivo.",
                            "success"
                        );

                    }


                    if (
                        button.classList.contains("print")
                    ) {

                        window.print();

                    }

                }
            );

        });


    /* ----------------------------------------------------------=====
       VER TODOS
    ----------------------------------------------------------===== */

    const viewAllReports =
        document.getElementById(
            "viewAllReports"
        );


    if (viewAllReports) {

        viewAllReports.addEventListener(
            "click",
            () => {

                showMessage(
                    "Historial de reportes",
                    "Aquí se mostrará el historial completo de reportes generados.",
                    "success"
                );

            }
        );

    }


    /* ----------------------------------------------------------=====
       MENSAJE
    ----------------------------------------------------------===== */

    function showMessage(
        title,
        message,
        type = "success"
    ) {

        const oldToast =
            document.querySelector(
                ".report-toast"
            );


        if (oldToast) {

            oldToast.remove();

        }


        const toast =
            document.createElement("div");


        toast.className =
            `report-toast report-toast-${type}`;


        const icon =
            type === "error"
                ? "fa-circle-exclamation"
                : "fa-circle-check";


        toast.innerHTML = `

            <div class="report-toast-icon">

                <i class="fas ${icon}"></i>

            </div>


            <div class="report-toast-content">

                <strong>
                    ${title}
                </strong>

                <span>
                    ${message}
                </span>

            </div>


            <button
                class="report-toast-close">

                <i class="fas fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(toast);


        /* ESTILOS DINÁMICOS */

        Object.assign(
            toast.style,
            {
                position: "fixed",
                right: "25px",
                bottom: "25px",
                width: "350px",
                minHeight: "70px",
                padding: "12px 14px",
                zIndex: "99999",
                display: "flex",
                alignItems: "center",
                gap: "11px",
                background: "#ffffff",
                border: "1px solid #e1e6eb",
                borderRadius: "11px",
                boxShadow: "0 10px 30px rgba(0,0,0,.12)",
                transform: "translateY(25px)",
                opacity: "0",
                transition: ".3s ease"
            }
        );


        const iconElement =
            toast.querySelector(
                ".report-toast-icon"
            );


        Object.assign(
            iconElement.style,
            {
                width: "36px",
                height: "36px",
                flexShrink: "0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
                background:
                    type === "error"
                        ? "#fff0f1"
                        : "#eaf8f1",
                color:
                    type === "error"
                        ? "#dc3545"
                        : "#22a06b"
            }
        );


        const content =
            toast.querySelector(
                ".report-toast-content"
            );


        Object.assign(
            content.style,
            {
                flex: "1",
                display: "flex",
                flexDirection: "column",
                gap: "2px"
            }
        );


        const strong =
            content.querySelector("strong");


        Object.assign(
            strong.style,
            {
                color: "#263238",
                fontSize: "10px",
                fontWeight: "600"
            }
        );


        const span =
            content.querySelector("span");


        Object.assign(
            span.style,
            {
                color: "#9aa3ad",
                fontSize: "8px",
                lineHeight: "1.4"
            }
        );


        const close =
            toast.querySelector(
                ".report-toast-close"
            );


        Object.assign(
            close.style,
            {
                background: "transparent",
                color: "#9aa3aa",
                cursor: "pointer",
                fontSize: "12px"
            }
        );


        setTimeout(() => {

            toast.style.transform =
                "translateY(0)";

            toast.style.opacity = "1";

        }, 20);


        close.addEventListener(
            "click",
            () => {

                removeToast(toast);

            }
        );


        setTimeout(() => {

            removeToast(toast);

        }, 4000);

    }


    /* ----------------------------------------------------------=====
       ELIMINAR MENSAJE
    ----------------------------------------------------------===== */

    function removeToast(toast) {

        toast.style.transform =
            "translateY(25px)";

        toast.style.opacity = "0";


        setTimeout(() => {

            toast.remove();

        }, 300);

    }


});