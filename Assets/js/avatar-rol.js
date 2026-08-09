// Avatar del usuario activo para todos los paneles de rol.
const usuarioActivoAvatar = JSON.parse(localStorage.getItem("usuarioActivo"));

if (usuarioActivoAvatar) {
    const avatarPorSexo = usuarioActivoAvatar.sex === "Femenino"
        ? "../../Assets/Imagenes/Avatar 1.png"
        : usuarioActivoAvatar.sex === "Masculino"
            ? "../../Assets/Imagenes/Avatar 2.png"
            : null;

    if (avatarPorSexo) {
        document.querySelectorAll("[data-role-avatar]").forEach((imagen) => {
            imagen.src = avatarPorSexo;
        });
    }
}
