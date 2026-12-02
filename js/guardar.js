const listaUsuarios = [];
const formulario = document.getElementById("Miformulario");

function obtenerUsuario() {
    return {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        email: document.getElementById("email").value,
        edad: document.getElementById("edad").value,
        departamento: document.getElementById("departamento").value,
        cargo: document.getElementById("cargo").value
    };
}

function actualizarResultado() {
    document.getElementById("resultado").textContent =
        JSON.stringify(listaUsuarios, null, 2);
}

function agregarUsuario() {
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    listaUsuarios.push(obtenerUsuario());
    actualizarResultado();
    formulario.reset();
}

function descargarJSON() {
    if (listaUsuarios.length === 0) {
        alert("Añade al menos un usuario.");
        return;
    }

    const contenido = JSON.stringify(listaUsuarios, null, 2);
    const blob = new Blob([contenido], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "usuarios.json";
    enlace.click();

    URL.revokeObjectURL(url);
}

document.getElementById("AgregarUsuario")
    .addEventListener("click", agregarUsuario);

document.getElementById("DescargarJSON")
    .addEventListener("click", descargarJSON);

formulario.addEventListener("submit", evento => {
    evento.preventDefault();
});