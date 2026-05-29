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
    if (nota1 < 4){
        estado="Desaprobado, recupera el primero"
    }

    if (nota2 < 4){
        estado="Desaprobado, recupera el segundo"
    }

    if (nota1 < 4 && nota2 < 4){
        estado= "Recursa la materia"
    }

    document.querySelector("#estado").innerHTML="El alumno está: " + estado;

}



