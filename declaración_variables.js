//ejercicio 1
let nombre = "Mariana";
let edad = "20";
const pais = "Colombia";

console.log(nombre);
console.log(edad);
console.log(pais);

//ejercicio 2
let numeroDecimal = 20.1;
let mensaje = "esto es un texto";
let esMayor = true;
let valor;
let datoNulo = null;

console.log(numeroDecimal);
console.log(mensaje);
console.log(esMayor);
console.log(valor);
console.log(datoNulo);

//ejercicio 3
console.log(typeof edad);
console.log(typeof mensaje);
console.log(typeof activo);
console.log(typeof valor);

//ejercicio 4
let precio = 25.99;   
let cantidad = 3;    

let total = precio * cantidad;

console.log("El total a pagar es: $ ${total}");

//ejercicio 5
let persona = {
    nombre: "Mariana",
    edad: 20,
    ciudad: "Medellín"
};
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

//ejercicio 6
let name = "Mariana";
let nota1 = 4.0;
let nota2 = 3.5;
let nota3 = 4.5;

let promedio = (nota1 + nota2 + nota3) / 3;
console.log("El estudiante ${nombre} tiene promedio ${promedio.toFixed(2)}");
