// KRONOS - scripts.js
//----------------------- REGISTRO -----------------------

const registerForm = document.getElementById("registerForm");
const registerSuccess = document.getElementById("successMessage");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const username = document.getElementById("username").value.trim();
        const fullname = document.getElementById("fullname").value.trim();
        const sex = document.getElementById("sex").value;
        const documentUser = document.getElementById("document").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const role = document.getElementById("roles").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            username === "" ||
            fullname === "" ||
            sex === "" ||
            role === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            alert("Complete todos los campos.");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Ingrese un correo válido.");
            return;
        }

        if (password.length < 8) {
            alert("La contraseña debe tener mínimo 8 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const existe = usuarios.find(u => u.email === email);
        if (existe) {
            alert("Este correo ya está registrado.");
            return;
        }

        usuarios.push({
            username,
            fullname,
            sex,
            document: documentUser,
            phone: phone,
            address: address,
            role,
            email,
            password
        });

        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        registerSuccess.classList.add("show");
        setTimeout(() => {
            registerSuccess.classList.remove("show");
            registerForm.reset();
            window.location.href = "Login.html";
        }, 2000);
    });
}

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
