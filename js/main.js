// Simulador: "Carrito de Compras Básico de Lencería"

// Lista de productos como objetos literales
const listadoDeProductos = [
  { id: 1, nombre: "Remera básica", precio: 5000 },
  { id: 2, nombre: "Pantalón jogger", precio: 8500 },
  { id: 3, nombre: "Campera de jean", precio: 12500 },
  { id: 4, nombre: "Zapatillas urbanas", precio: 18000 },
  { id: 5, nombre: "Camisa cuadros", precio: 7500 },
  { id: 6, nombre: "Short deportivo", precio: 4500 },
  { id: 7, nombre: "Buzo oversize", precio: 9500 },
  { id: 8, nombre: "Gorra trucker", precio: 3200 },
  { id: 9, nombre: "Campera rompeviento", precio: 10200 },
  { id: 10, nombre: "Pantalón cargo", precio: 9700 }
];

// Mensaje de bienvenida
function simuladorDeTienda() {
  alert("¡Bienvenido a la tienda de ropa Entre Encajes!\nAcá vas a poder elegir productos y armar tu carrito.");
}
simuladorDeTienda();

// Mostrar productos disponibles
let mensaje = "🛍️ Lista de productos disponibles:\n\n";
for (let producto of listadoDeProductos) {
  mensaje += `${producto.id} - ${producto.nombre} - $${producto.precio}\n`;
}
alert(mensaje);

// Carrito vacío
let carrito = [];

// Variable para controlar si sigue comprando
let sigueComprando = true;

while (sigueComprando) {
  let numeroDeProductoElegido = parseInt(prompt("Ingrese el número del producto que desea comprar (1 al 10):"));
  let productoElegido = listadoDeProductos.find(producto => producto.id === numeroDeProductoElegido);

  if (productoElegido) {
    let cantidad = parseInt(prompt(`¿Cuántas unidades de "${productoElegido.nombre}" querés comprar?`));

    if (!isNaN(cantidad) && cantidad > 0) {
      carrito.push({
        nombre: productoElegido.nombre,
        precio: productoElegido.precio,
        cantidad: cantidad,
        subtotal: productoElegido.precio * cantidad
      });

      alert(` Agregaste ${cantidad} x ${productoElegido.nombre} a tu carrito.\nSubtotal: $${productoElegido.precio * cantidad}`);
    } else {
      alert(" Cantidad no válida.");
    }

  } else {
    alert(" Producto no encontrado.");
  }

  // Preguntar si desea seguir comprando
  sigueComprando = confirm("¿Desea continuar comprando?");
}

// Preguntar si tiene cupón (una sola vez)
let tieneCupon = confirm("¿Tenés un cupón de descuento?");
let codigoCupon = "";
let descuento = 0;
let totalConDescuento = 0;

if (tieneCupon) {
  codigoCupon = prompt("Ingresá tu código de descuento:");

  if (codigoCupon.toLowerCase() === "entrega 1") {
    descuento = 0.2; // 20%
    alert(" ¡Felicitaciones! Tenés un 20% de descuento.");
  } else {
    alert("El cupón ingresado no es válido.");
  }
} else {
  alert("No se aplicó ningún descuento.");
}

// Mostrar resumen del carrito
let resumen = "Detalle de tu compra:\n\n";
let total = 0;

for (let i = 0; i < carrito.length; i++) {
  let item = carrito[i];
  resumen += ` ${item.cantidad} x ${item.nombre} - $${item.precio} c/u = $${item.subtotal}\n`;
  total += item.subtotal;
}

resumen += `\n Total sin descuento: $${total}`;

// Si se aplicó descuento, calcular y mostrar
if (descuento > 0) {
  let descuentoCalculado = total * descuento;
  totalConDescuento = total - descuentoCalculado;
  resumen += `\n Cupón aplicado: -$${descuentoCalculado.toFixed(2)} (20% OFF)`;
  resumen += `\n Total con descuento: $${totalConDescuento.toFixed(2)}`;
} else {
  resumen += `\n(No se aplicó ningún cupón)`;
}

// Mostrar todo
alert(resumen);
alert("Gracias por tu compra ");

// Mostrar el carrito en consola
console.log(" Carrito final:", carrito);
