// KRONOS - scripts.js
//----------------------- LOGIN -----------------------

const loginForm = document.getElementById("loginForm");
const loginSuccess = document.getElementById("loginSuccess");
const loginError = document.getElementById("loginError");

const roleSelect = document.getElementById("role");
const roleIcon = document.getElementById("roleIcon");
const dynamicLogo = document.getElementById("dynamicLogo");


// ----------------- CAMBIAR ICONO Y LOGO SEGÚN EL ROL------------

if (roleSelect) {
    roleSelect.addEventListener("change", function () {
        const option =
            roleSelect.options[roleSelect.selectedIndex];

        // CAMBIAR ICONO

        if (roleIcon) {
            roleIcon.className =
                option.dataset.icon || "fas fa-user";

            roleIcon.style.color =
                "#64748b";
        }


        // -----------------------------
        // CAMBIAR LOGO
        // -----------------------------

        if (dynamicLogo && option.dataset.logo) {

            dynamicLogo.style.opacity = "0";

            setTimeout(() => {

                dynamicLogo.src =
                    option.dataset.logo;

                dynamicLogo.style.opacity = "1";

            }, 200);
        }

    });

}


// =========================================================
// LOGIN
// =========================================================

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();


        // Ocultar mensajes anteriores

        if (loginSuccess) {
            loginSuccess.classList.remove("show");
        }

        if (loginError) {
            loginError.classList.remove("show");
        }


        // Obtener datos

        const email =
            document.getElementById("loginEmail")
                .value.trim();

        const password =
            document.getElementById("loginPassword")
                .value;

        const role =
            document.getElementById("role")
                .value;


        // =================================================
        // VALIDAR CAMPOS
        // =================================================

        if (
            email === "" ||
            password === "" ||
            role === ""
        ) {

            loginError.innerHTML =
                '<i class="fas fa-exclamation-circle"></i> ' +
                'Complete todos los campos.';

            loginError.classList.add("show");

            return;
        }


        // =================================================
        // VALIDAR CORREO
        // =================================================

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            loginError.innerHTML =
                '<i class="fas fa-exclamation-circle"></i> ' +
                'Ingrese un correo electrónico válido.';

            loginError.classList.add("show");

            return;
        }


        // =================================================
        // BUSCAR USUARIOS
        // =================================================

        let usuarios =
            JSON.parse(
                localStorage.getItem("usuarios")
            ) || [];


        // =================================================
        // BUSCAR USUARIO
        // =================================================

        const usuario =
            usuarios.find(function (u) {

                return (
                    u.email === email &&
                    u.password === password &&
                    u.role === role
                );

            });


        // =================================================
        // USUARIO CORRECTO
        // =================================================

        if (usuario) {

            // Guardar usuario activo

            localStorage.setItem(
                "usuarioActivo",
                JSON.stringify(usuario)
            );


            // Mostrar mensaje

            loginSuccess.innerHTML =
                '<i class="fas fa-check-circle"></i> ' +
                'Inicio de sesión exitoso.';

            loginSuccess.classList.add("show");
            


            // =================================================
            // REDIRECCIÓN SEGÚN ROL
            // =================================================

            setTimeout(function () {

                switch (usuario.role) {

                    case "Administrador":

                        window.location.href =
                            "Dashboard/Administrador.html";

                        break;


                    case "Tecnico":

                        window.location.href =
                            "Dashboard/Tecnico.html";

                        break;


                    case "AtencionCliente":

                        window.location.href =
                            "Dashboard/AtencionCliente.html";

                        break;


                    case "Inventario":

                        window.location.href =
                            "Dashboard/Inventario.html";

                        break;


                    case "Cliente":

                        window.location.href =
                            "Dashboard/Cliente.html";

                        break;


                    default:

                        window.location.href =
                            "../Index.html";

                }

            }, 1500);

        }


        // =================================================
        // USUARIO INCORRECTO
        // =================================================

        else {

            loginError.innerHTML =
                '<i class="fas fa-exclamation-circle"></i> ' +
                'Correo, contraseña o rol incorrectos.';

            loginError.classList.add("show");

        }

    });

}