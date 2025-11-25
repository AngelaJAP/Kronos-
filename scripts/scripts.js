// ================= REGISTRO =================
const registerForm = document.getElementById('registerForm');
const registerSuccess = document.getElementById('successMessage');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username')?.value.trim();
        const fullname = document.getElementById('fullname')?.value.trim();
        const role = document.getElementById('roles')?.value;
        const email = document.getElementById('email')?.value.trim();
        const password = document.getElementById('password')?.value.trim();

        if (username && fullname && role && email && password) {
            registerSuccess.classList.add('show');

            setTimeout(() => {
                registerSuccess.classList.remove('show');
            }, 3000);

            registerForm.reset();
        } else {
            alert('Por favor, completa todos los campos.');
        }
    });
}

// ================= LOGIN =================
const loginForm = document.getElementById('loginForm');
const loginSuccess = document.getElementById('loginSuccess');
const loginError = document.getElementById('loginError');
const roleSelect = document.getElementById('role');
const roleIcon = document.getElementById('roleIcon');
const dynamicLogo = document.getElementById('dynamicLogo');

// Cambiar icono y logo según rol
if (roleSelect) {
    roleSelect.addEventListener('change', () => {
        const selected = roleSelect.options[roleSelect.selectedIndex];

        const iconClass = selected.dataset.icon || "fas fa-user-check";
        const iconColor = selected.dataset.color || "#000";
        const logoPath = selected.dataset.logo || "Imagenes/default.png";

        // Icono dinámico
        if (roleIcon) {
            roleIcon.className = iconClass;
            roleIcon.style.color = iconColor;
        }

        // Logo dinámico con animación
        if (dynamicLogo) {
            dynamicLogo.style.opacity = "0";
            setTimeout(() => {
                dynamicLogo.src = logoPath;
                dynamicLogo.style.opacity = "1";
            }, 200);
        }
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email')?.value.trim();
        const password = document.getElementById('password')?.value.trim();
        const role = roleSelect?.value;

        if (email && password && role) {

            // Mostrar éxito
            loginSuccess.classList.add('show');
            loginForm.reset();

            if (loginError) loginError.style.display = 'none';

            setTimeout(() => {
                loginSuccess.classList.remove('show');
            }, 3000);

        } else {

            if (loginError) {
                loginError.style.display = 'block';
                setTimeout(() => (loginError.style.display = 'none'), 3000);
            }
        }
    });
}
