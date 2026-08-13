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

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 4
console.log(parseInt("42"));          // 42
console.log(parseFloat("42"));        // 42

console.log(parseInt("25.75"));       // 25
console.log(parseFloat("25.75"));     // 25.75

console.log(parseInt("   80   "));    // 80
console.log(parseFloat("   80   "));  // 80

console.log(parseInt("123abc"));      // 123
console.log(parseFloat("123abc"));    // 123

console.log(parseInt("abc123"));      // NaN
console.log(parseFloat("abc123"));    // NaN

console.log(parseInt("-15.8"));       // -15
console.log(parseFloat("-15.8"));     // -15.8

console.log(parseInt("3.14159"));     // 3
console.log(parseFloat("3.14159"));   // 3.14159

console.log(parseInt(""));            // NaN
console.log(parseFloat(""));          // NaN

console.log(parseInt("12.5px"));      // 12
console.log(parseFloat("12.5px"));    // 12.5

console.log(parseInt("FF", 16));      // 255
console.log(parseFloat("FF"));        // NaN

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 5

/* Codigo inicial
function construirFactura(productos) {
    let factura = "FACTURA\n";
    factura += "--------------------\n";

    productos.forEach(producto => {
        factura += producto + "\n";
    });

    factura += "--------------------\n";

    return factura;
}

const productos = ["Arroz", "Leche", "Pan"];

console.log(construirFactura(productos));
 */

// Codigo refactorizado
function construirFactura(productosTexto) {
    // Convertir el texto en un arreglo
    const productos = productosTexto.split(",");

    // Crear una línea de 40 guiones
    const separador = "-".repeat(40);

    let factura = "FACTURA\n";
    factura += separador + "\n";

    productos.forEach(producto => {
        factura += producto.trim() + "\n";
    });

    factura += separador;

    return factura;
}

const productos = "Arroz, Leche, Pan, Café, Azúcar";

console.log(construirFactura(productos));

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 6
function contarPalabras(frases) {
    const fraseLimpia = frases.trim();
    const palabras = fraseLimpia.split(/\s+/);
    return palabras.length;
}

console.log(contarPalabras(" el sol brilla hoy ")); // 4

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 7
const notas = [3, 5, 4, 8, 6];
const mayor = notas.find(nota => nota >= 6);

console.log(mayor); // 8

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 8
function esSegura(clave) {
    const tieneHash = clave.includes("#");
    const caracteres = clave.split("");
    const tieneNumero = caracteres.some(caracter => !isNaN(parseInt(caracter))
    );

    return tieneHash && tieneNumero;
}

console.log(esSegura("casa#4")); // true
console.log(esSegura("casa"));   // false

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 9
let fecha = "2025-07-24";
let anio = fecha.slice(0, 4);
let fechaFormateada = fecha.replace(/-/g, "/").slice(8) + "/" + fecha.slice(5, 7) + "/" + anio;

console.log(anio); // 2025
console.log(fechaFormateada); // 24/07/2025

// =============================================================================================
console.log("====================================================================");
// =============================================================================================

// Ejercicio 10
let texto1 = "15 unidades";
let texto3 = "3.50 kg";

let numero1 = parseInt(texto1);
let numero2 = parseFloat(texto3);
let resultado3 = numero1 + numero2;

console.log(resultado3.toString()); // "18.5"

/* 
Uso parseInt en el primer texto porque quiero obtener un número entero (15) y descartar
cualquier parte no numérica.
Uso parseFloat en el segundo texto porque quiero obtener un número decimal (3.50) y
permitir que se conserven los decimales en caso de que existan.
*/
