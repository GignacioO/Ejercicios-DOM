function crearContenido() {

       let nombre= prompt("Ingrese el nombre");
    let edad=prompt("Ingrese la edad");
    document.querySelector("#contenido").innerHTML+= ("<h2>Datos del usuario</h2>");
    document.querySelector("#contenido").innerHTML+= ("<p>Nombre: " + nombre+ "</p>");
    document.querySelector("#contenido").innerHTML += ("<p>Edad: " + edad + "</p>");
    

}



// Solicita el nombre del usuario por medio de un prompt
// ● Solicita la edad del usuario por medio de un prompt
// ● Muestra dentro del <div> el contenido:
// ○ <h2>Datos del usuario</h2>
// ○ <p>Nombre: Juan</p>
// ○ <p>Edad: 20</p>

// function crearContenido() {
//     const contenido = document.querySelector("#contenido");

//     let nombre = prompt("Ingrese el nombre");
//     let edad = prompt("Ingrese la edad");

//     contenido.innerHTML =
//         "<h2>Datos del usuario</h2>" +
//         "<p>Nombre: " + nombre + "</p>" +
//         "<p>Edad: " + edad + "</p>";
// }