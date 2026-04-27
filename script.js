// ===============================
// CAMBIAR TEXTO SOBRE MI
// ===============================

const texto = document.getElementById("texto-sobre-mi");
const botonTexto = document.getElementById("btn-texto");

let cambiado = false;

botonTexto.addEventListener("click", () => {
    if (!cambiado) {
        texto.textContent = "👋 Bienvenido a mi portafolio. Gracias por visitar mi página.";
        cambiado = true;
    } else {
        texto.textContent = "Mi nombre es Juan Vargas, nací en 2004 en Barranquilla. Soy futbolista polifuncional (jugador que se desempeña en diferentes posiciones dentro del campo) y deportista de alto rendimiento. Me gusta la actividad física, escuchar música y actualmente estoy aprendiendo desarrollo de software.";
        cambiado = false;
    }
});


// ===============================
// MOSTRAR / OCULTAR PROYECTOS
// ===============================

const botonProyectos = document.getElementById("btn-proyectos");
const listaProyectos = document.getElementById("lista-proyectos");

botonProyectos.addEventListener("click", () => {
    if (listaProyectos.style.display === "none") {
        listaProyectos.style.display = "grid";
    } else {
        listaProyectos.style.display = "none";
    }
});


// ===============================
// MENSAJE DE BIENVENIDA AL CARGAR
// ===============================

window.addEventListener("load", () => {
    alert("Bienvenido a mi portafolio 🚀");
});