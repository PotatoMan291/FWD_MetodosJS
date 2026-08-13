// Ejercicio 1
function validarInventario(productos) {
    return productos.includes("agotado") || productos.some(producto => producto.length > 15);
}

console.log(validarInventario(["Arroz", "Leche", "agotado"])); // true
console.log(validarInventario(["Arroz", "Leche", "Pan"])); // false
console.log(validarInventario(["Arroz", "Leche", "Pan con chocolate y crema"])); // true

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 2
// Codigo base
const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Carlos", edad: 17 },
    { nombre: "María", edad: 30 },
    { nombre: "Pedro", edad: 22 }
];

/* Codigo con errores

// Tanto find como slice no guardan el resultado en una variable
find(usuario => usuario.edad > 18);
slice(0, 3);

console.log(usuarios);
*/

// Corrección del código con IA
const usuarioMayorEdad = usuarios.find(usuario => usuario.edad > 18);
const primerosTresUsuarios = usuarios.slice(0, 3);

console.log(usuarioMayorEdad); // Muestra el primer usuario mayor de edad
console.log(primerosTresUsuarios); // Muestra los tres primeros usuarios

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 3

// Primer método
let texto = " Hola, MUNDO!! ";

let resultado = texto
    .trim()
    .toLowerCase()
    .replace(",", "")
    .replace("!!", "");

console.log(resultado);

// Segundo método
let texto2 = " Hola, MUNDO!! ";

let resultado2 = texto2
    .trim()
    .toLowerCase()
    .replace(/[,!]/g, "");

console.log(resultado2);