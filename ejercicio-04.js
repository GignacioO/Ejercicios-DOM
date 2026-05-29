function cargarDatos(){

    let nombre=prompt("Ingrese el nombre del alumno");
    document.querySelector("#alumno").innerHTML = "<h2>El nombre del alumno es: " + nombre + "</h2>";

    let materia=prompt("Ingrese la materia en cuestión");
    document.querySelector("#materia").innerHTML = "<p>El nombre de la materia es: " + materia + "</p>";

    let nota1=+prompt("Ingrese la nota del primer parcial");
    document.querySelector("#parcial-1").innerHTML= "<p>La nota del primer parcial es: " + nota1 + "</p>";

    let nota2=+prompt("Ingrese la nota del segundo parcial");
    document.querySelector("#parcial-2").innerHTML= "<p>La nota del segundo parcial es: " + nota2 + "</p>";

    let promedio=(nota1+nota2)/2;
    document.querySelector("#promedio").innerHTML = "<p>El promedio de notas de: " + nombre + " es: " + promedio + "</p>";

    let estado;
    if (promedio >=7) {
        estado = "Promocionado";
    } else if (promedio >= 4 && promedio < 7) {
        estado = "Aprobado";
    } else {
        estado = "Desaprobado";
    }

    document.querySelector("#estado").innerHTML="El alumno está: " + estado;

}










/* <div>
<h2 id="alumno">- --- </h2>
<p id="materia"> --- </p>
<p id="parcial-1"> --- </p>
<p id="parcial-2"> --- </p>
<p id="promedio"> --- </p>
<hr>
<p id="estado"> --- </p>
</div>
<button onclick="cargarDatos()"> Cargar Datos </button>

Crear la función cargarDatos() la cual:
● Solicita por medio de un prompt el nombre del alumno
● Muestra el nombre del alumnos en el HTML
● Solicita por medio de un prompt el nombre de la materia
● Muestra el nombre de la materia en HTML
● Solicita por medio de un prompt la nota del parcial 1
● Muestra la nota del parcial 1 en el HTML
● Solicita por medio de un prompt la nota del parcial 2
● Muestra la nota del parcial 2 en el HTML
● Calcula el promedio
● Muestra el promedio de notas en el HTML
● Si el promedio de notas es:
○ Mayor o igual a Siete muestra el estado “Promocionado”
○ Es mayor o igual que cuatro y menor que siete muestra el estado
“Aprobado”
○ Es menor que cuatro muestra el estado “Desrpobado” */
