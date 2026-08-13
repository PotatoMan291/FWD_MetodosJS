// Ejercicio 1
function validarInventario(productos) {
    return productos.includes("agotado") || productos.some(producto => producto.length > 15);
}

console.log(validarInventario(["Arroz", "Leche", "agotado"])); // true
console.log(validarInventario(["Arroz", "Leche", "Pan"])); // false
console.log(validarInventario(["Arroz", "Leche", "Pan con chocolate y crema"])); // true