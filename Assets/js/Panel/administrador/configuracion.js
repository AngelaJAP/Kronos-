/* ----------------- KRONOS CONFIGURACIÓN - JAVASCRIPT --------------------- */

document.addEventListener("DOMContentLoaded", () => {

    /* ------------ ELEMENTOS ------------------*/

    const menuItems = document.querySelectorAll(".settings-menu-item");
    const sections = document.querySelectorAll(".settings-section");
    const saveButton = document.getElementById("saveSettings");
    const resetButton = document.getElementById("resetSettings");

    /* ----------------- CAMBIO DE SECCIÓN ----------------------*/

    menuItems.forEach(item => {

        item.addEventListener("click", () => {
            const sectionId =
                item.dataset.section;

            /* QUITAR ACTIVE DEL MENÚ */

            menuItems.forEach(menu => {
                menu.classList.remove("active");
            });

            /* AGREGAR ACTIVE */

            item.classList.add("active");

            /* OCULTAR SECCIONES */

            sections.forEach(section => {
                section.classList.remove("active");
            });

            /* MOSTRAR SECCIÓN */

            const selectedSection =
                document.getElementById(sectionId);

            if (selectedSection) {
                selectedSection.classList.add("active");
            }
        });
    });

    /* ----------------------------------------------------------=====
       GUARDAR CONFIGURACIÓN
    ----------------------------------------------------------====== */

    if (saveButton) {
        saveButton.addEventListener("click", () => {
            const settings = {
                systemName:
                    document.getElementById("systemName")?.value || "",
                companyName:
                    document.getElementById("companyName")?.value || "",
                adminEmail:
                    document.getElementById("adminEmail")?.value || "",
                companyPhone:
                    document.getElementById("companyPhone")?.value || "",
                description:
                    document.getElementById("systemDescription")?.value || "",
                theme:
                    document.getElementById("themeSelect")?.value || "light",
                animations:
                    document.getElementById("animationsToggle")?.checked ?? true,
                notifications:
                    document.getElementById("notificationsToggle")?.checked ?? true,
                inventory:
                    document.getElementById("inventoryToggle")?.checked ?? true,
                services:
                    document.getElementById("servicesToggle")?.checked ?? true,
                sessionSecurity:
                    document.getElementById("sessionSecurity")?.checked ?? true
            };

            /* GUARDAR EN LOCALSTORAGE */

            localStorage.setItem(
                "kronosSettings",
                JSON.stringify(settings)
            );


            showMessage(
                "Configuración guardada",
                "Los cambios se guardaron correctamente.",
                "success"
            );

        });

    }



    /* ----------------------------------------------------------=====
       RESTABLECER
    ----------------------------------------------------------====== */

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            const confirmReset =
                confirm(
                    "¿Deseas restablecer la configuración?"
                );


            if (!confirmReset) {

                return;

            }


            localStorage.removeItem(
                "kronosSettings"
            );


            loadDefaultSettings();


            showMessage(
                "Configuración restablecida",
                "Se restauraron los valores predeterminados.",
                "success"
            );

        });

    }



    /* ----------------------------------------------------------=====
       CARGAR CONFIGURACIÓN
    ----------------------------------------------------------====== */

    loadSettings();



    /* ----------------------------------------------------------=====
       FUNCIONES
    ----------------------------------------------------------====== */

    function loadSettings() {

        const saved =
            localStorage.getItem("kronosSettings");


        if (!saved) {

            loadDefaultSettings();

            return;

        }


        try {

            const settings =
                JSON.parse(saved);


            setValue(
                "systemName",
                settings.systemName
            );

            setValue(
                "companyName",
                settings.companyName
            );

            setValue(
                "adminEmail",
                settings.adminEmail
            );

            setValue(
                "companyPhone",
                settings.companyPhone
            );

            setValue(
                "systemDescription",
                settings.description
            );

            setValue(
                "themeSelect",
                settings.theme
            );


            setChecked(
                "animationsToggle",
                settings.animations
            );

            setChecked(
                "notificationsToggle",
                settings.notifications
            );

            setChecked(
                "inventoryToggle",
                settings.inventory
            );

            setChecked(
                "servicesToggle",
                settings.services
            );

            setChecked(
                "sessionSecurity",
                settings.sessionSecurity
            );


            applyTheme(settings.theme);

        } catch (error) {

            console.error(
                "Error cargando configuración:",
                error
            );

            loadDefaultSettings();

        }

    }



    function loadDefaultSettings() {

        setValue(
            "systemName",
            "KRONOS"
        );

        setValue(
            "companyName",
            ""
        );

        setValue(
            "adminEmail",
            ""
        );

        setValue(
            "companyPhone",
            ""
        );

        setValue(
            "systemDescription",
            ""
        );

        setValue(
            "themeSelect",
            "light"
        );


        setChecked(
            "animationsToggle",
            true
        );

        setChecked(
            "notificationsToggle",
            true
        );

        setChecked(
            "inventoryToggle",
            true
        );

        setChecked(
            "servicesToggle",
            true
        );

        setChecked(
            "sessionSecurity",
            true
        );

    }



    function setValue(id, value) {

        const element =
            document.getElementById(id);


        if (element && value !== undefined) {

            element.value = value;

        }

    }



    function setChecked(id, value) {

        const element =
            document.getElementById(id);


        if (element && value !== undefined) {

            element.checked = Boolean(value);

        }

    }



    /* ----------------------------------------------------------=====
       TEMA
    ----------------------------------------------------------====== */

    const themeSelect =
        document.getElementById("themeSelect");


    if (themeSelect) {

        themeSelect.addEventListener(
            "change",
            () => {

                applyTheme(
                    themeSelect.value
                );

            }
        );

    }


    function applyTheme(theme) {

        /*
         * Por ahora el diseño principal de KRONOS
         * utiliza el tema claro.
         *
         * El valor queda guardado para poder
         * implementar posteriormente el tema oscuro.
         */

        if (theme === "dark") {

            console.log(
                "Tema oscuro seleccionado."
            );

        }

    }



    /* ----------------------------------------------------------=====
       MENSAJE
    ----------------------------------------------------------====== */

    function showMessage(
        title,
        message,
        type = "success"
    ) {


        const oldToast =
            document.querySelector(".settings-toast");


        if (oldToast) {

            oldToast.remove();

        }


        const toast =
            document.createElement("div");


        toast.className =
            `settings-toast ${type}`;


        toast.innerHTML = `

            <div class="settings-toast-icon">

                <i class="fas ${
                    type === "success"
                        ? "fa-circle-check"
                        : "fa-circle-exclamation"
                }"></i>

            </div>

            <div class="settings-toast-content">

                <strong>
                    ${title}
                </strong>

                <span>
                    ${message}
                </span>

            </div>

            <button class="settings-toast-close">

                <i class="fas fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(toast);


        requestAnimationFrame(() => {

            toast.classList.add("show");

        });


        const closeButton =
            toast.querySelector(
                ".settings-toast-close"
            );


        closeButton.addEventListener(
            "click",
            () => removeToast(toast)
        );


        setTimeout(() => {

            removeToast(toast);

        }, 3500);

    }



    function removeToast(toast) {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }



    /* ----------------------------------------------------------=====
       TOAST CSS DINÁMICO
    ----------------------------------------------------------====== */

    const toastStyle =
        document.createElement("style");


    toastStyle.textContent = `

        .settings-toast {

            position: fixed;

            right: 25px;

            bottom: 25px;

            width: 350px;

            min-height: 68px;

            padding: 12px 14px;

            display: flex;

            align-items: center;

            gap: 11px;

            background: white;

            border: 1px solid #e2e7eb;

            border-radius: 11px;

            box-shadow:
                0 10px 30px rgba(0,0,0,.12);

            z-index: 99999;

            transform: translateY(20px);

            opacity: 0;

            transition: .3s ease;

        }


        .settings-toast.show {

            transform: translateY(0);

            opacity: 1;

        }


        .settings-toast-icon {

            width: 36px;

            height: 36px;

            flex-shrink: 0;

            display: flex;

            align-items: center;

            justify-content: center;

            border-radius: 8px;

            background: #eaf8f1;

            color: #22a06b;

        }


        .settings-toast-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .settings-toast-content strong {
            color: #263238;
            font-size: 10px;
        }

        .settings-toast-content span {
            color: #9aa3ad;
            font-size: 8px;
        }

        .settings-toast-close {
            background: transparent;
            color: #9aa3aa;
            cursor: pointer;
            font-size: 12px;
        }

        @media(max-width:550px) {
            .settings-toast {
                left: 15px;
                right: 15px;
                bottom: 15px;
                width: auto;

            }

        }

    `;

    document.head.appendChild(toastStyle);

});