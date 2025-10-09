let respuesta = "";

while (respuesta != "salir") {

let valor1 = parseInt(prompt("Digite valor 1: "));
let valor2 = parseInt(prompt("Digite valor 2: "));
let operacion = prompt("Digite la operación: ");

function realizarOperacion (valor1, valor2, operacion) {

    if (operacion === "*") {
        alert ("La multiplicación es: " + (valor1 * valor2))
    }
    else if (operacion === "+") {
        alert ("La suma es: " + (valor1 + valor2))
    }
    else if (operacion === "-") {
        alert ("La resta es: " + (valor1 - valor2))
    }
    else if (operacion === "/") {
        if(valor2 === 0) {
            alert ("No se puede dividir por 0")
        }
        else {
        alert ("La división es: " +  (valor1 / valor2))
        }
    }
    else {
        alert ("operacion inválida")
    }
}

realizarOperacion (valor1, valor2, operacion);

respuesta = prompt ("Si desea salir, escriba la palabra salir");

if (respuesta === "salir") {
    alert("Estas saliendo del programa")
    break;
}

}