function evaluar() {

    let materia=prompt("Ingrese una materia");
    let nota=+prompt("Ingrese la nota obtenida en el parcial")
    let condicion
    if (nota>=7){
        condicion="Aprobado"
    } else{
        condicion="Desaprobado"

    }
    document.querySelector(".materia").innerText = "La materia ingresada es: " + materia;
    document.querySelector(".nota").innerText = "La nota obtenida es: " + nota;
    document.querySelector(".estado").innerText = "La condición por la nota obtenida es: " + condicion;


}




// <h1 id="">Estado del alumno</h1>
// <div class="materia">Programación I</div>
// <div class="nota">8</div>
// <div class="estado">Aprobado</div>
// <button onclick="evaluar()"> Evaluar </button>

// Agregar la función evaluar() la cual:
// ● Solicitar el nombre de la materia por medio de prompt
// ● Solicitar la nota obtenida en el parcial
// ● Si la nota es igual o mayor que siete mostra el Estado: “Aprobado” si no
// “Desaprobado”