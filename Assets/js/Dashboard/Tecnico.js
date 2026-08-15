const tecnicoActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
const fechaTecnico = document.getElementById("fechaTecnico");

if (fechaTecnico) {
    fechaTecnico.textContent = new Date().toLocaleDateString("es-CO", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
}

if (tecnicoActivo) {
    const nombre = tecnicoActivo.fullname || tecnicoActivo.username || "Técnico";
    document.getElementById("saludoTecnico").textContent = `Hola, ${nombre}`;
    document.getElementById("tecnicoNombre").textContent = nombre;
    document.getElementById("tecnicoCorreo").textContent = tecnicoActivo.email || "tecnico@kronos.com";
}

document.getElementById("cerrarSesionTecnico")?.addEventListener("click", (evento) => {
    evento.preventDefault();
    localStorage.removeItem("usuarioActivo");
    window.location.href = "../Login.html";
});


