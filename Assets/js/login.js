//---------------------- LOGIN -----------------------

const loginForm = document.getElementById("loginForm");
const loginSuccess = document.getElementById("loginSuccess");
const loginError = document.getElementById("loginError");
const roleSelect = document.getElementById("role");
const roleIcon = document.getElementById("roleIcon");
const dynamicLogo = document.getElementById("dynamicLogo");

//------------------- CAMBIAR LOGO -------------------

if (roleSelect) {
    roleSelect.addEventListener("change", function () {
        const option = roleSelect.options[roleSelect.selectedIndex];
        if (roleIcon) {
            roleIcon.className = option.dataset.icon;
            roleIcon.style.color = option.dataset.color;
        }

        if (dynamicLogo) {
            dynamicLogo.style.opacity = "0";
            setTimeout(() => {
                dynamicLogo.src = option.dataset.logo;
                dynamicLogo.style.opacity = "1";
            }, 200);
        }
    });
}

//----------------- LOGIN ----------------------

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        loginSuccess.classList.remove("show");
        loginError.classList.remove("show");
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const role = document.getElementById("role").value;
        if (
            email === "" ||
            password === "" ||
            role === ""
        ) {
            loginError.innerHTML = "Complete todos los campos.";
            loginError.classList.add("show");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuario = usuarios.find(u =>
            u.email === email &&
            u.password === password &&
            u.role === role
        );
        if (usuario) {
            loginSuccess.classList.add("show");
            localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

            setTimeout(() => {
                switch (usuario.role) {

                    case "Administrador":
                        window.location.href = "Dashboard/Administrador.html";
                        break;

                    case "Tecnico":
                        window.location.href = "Dashboard/Tecnico.html";
                        break;

                    case "Inventario":
                        window.location.href = "Dashboard/Inventario.html";
                        break;

                    case "AtencionCliente":
                        window.location.href = "Dashboard/AtencionCliente.html";
                        break;

                    case "Cliente":
                        window.location.href = "Dashboard/Cliente.html";
                        break;

                    default:
                        window.location.href = "../Index.html";
                }
            }, 1500);
        }

        else {
            loginError.innerHTML = "Correo, contraseña o rol incorrectos.";
            loginError.classList.add("show");
        }
    });
}
