function cambiarTitulo() {

    let nombre = prompt("Ingrese su nombre");

    document.querySelector("#titulo").innerText = "Hola " + nombre;

}

// Agregar la función cambiarTitulo() la cual:
// ● Solicita el nombre del usuario por medio de un prompt
// ● Cambia el texto del <h1> mostrando: “Bienvenido Juan “