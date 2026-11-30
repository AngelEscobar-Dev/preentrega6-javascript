// Definición de la clase Producto (continuidad de Pre-entrega 5)
class Producto {
    constructor(id, nombre, precio, categoria, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    // Devuelve el precio con IVA (21%)
    calcularPrecioConIva() {
        return this.precio * 1.21;
    }

    // Descuenta stock si hay disponibilidad
    vender(cantidad) {
        if (cantidad > 0 && this.stock >= cantidad) {
            this.stock = this.stock - cantidad;
            return true;
        } else {
            return false;
        }
    }

    // Devuelve la descripción completa del producto
    obtenerInfo() {
        return (
            "ID: " + this.id +
            " | " + this.nombre +
            " (" + this.categoria + ")" +
            " - Precio: $" + this.precio +
            " - Stock: " + this.stock
        );
    }
}

// Instancias iniciales almacenadas en el array del catálogo
const catalogoProductos = [
    new Producto(1, "Teclado", 25000, "Periféricos", 10),
    new Producto(2, "Mouse", 15000, "Periféricos", 15),
    new Producto(3, "Monitor", 120000, "Pantallas", 5),
    new Producto(4, "Auriculares", 40000, "Audio", 8),
    new Producto(5, "Webcam", 30000, "Video", 0)
];

const carritoCompras = [];

// 1. forEach: recorre y muestra el catálogo en consola
function mostrarCatalogo(lista, titulo) {
    console.log("=== " + titulo + " ===");
    lista.forEach((producto) => {
        console.log(producto.obtenerInfo());
    });
}

// 2. map: transforma el catálogo para mostrar los precios finales con IVA incluido
function mostrarPreciosConIva(lista) {
    const listaConIva = lista.map((producto) => {
        return {
            nombre: producto.nombre,
            precioBase: producto.precio,
            precioFinal: producto.calcularPrecioConIva()
        };
    });

    console.log("=== Catálogo con IVA (21%) incluido ===");
    listaConIva.forEach((item) => {
        console.log(item.nombre + " | Sin IVA: $" + item.precioBase + " -> Con IVA: $" + item.precioFinal);
    });

    alert("Listado de precios con IVA generado. Revisá la consola (F12).");
}

// 3. find: busca un producto puntual por su nombre (validando en minúsculas)
function buscarProductoPorNombre(lista, nombreBuscado) {
    const nombreNormalizado = nombreBuscado.toLowerCase();
    return lista.find((producto) => producto.nombre.toLowerCase() === nombreNormalizado);
}

// Ejecuta la búsqueda por interacción con el usuario
function consultarProducto(lista) {
    const nombre = prompt("Ingresá el nombre del producto que querés buscar:");

    if (nombre !== null && nombre !== "") {
        const encontrado = buscarProductoPorNombre(lista, nombre);

        if (encontrado !== undefined) {
            console.log("Producto encontrado:", encontrado);
            alert("Producto encontrado:\n" + encontrado.obtenerInfo());
        } else {
            console.log("No se encontró el producto: " + nombre);
            alert("No existe un producto con el nombre '" + nombre + "'.");
        }
    }
}

// 4. some y filter: verifica disponibilidad y filtra productos por precio máximo
function filtrarPorPrecioMaximo(lista) {
    const precioMaximo = parseFloat(prompt("Ingresá el precio máximo (sin IVA) para filtrar:"));

    if (isNaN(precioMaximo) || precioMaximo <= 0) {
        alert("Ingresá un precio válido mayor a 0.");
        return;
    }

    // some comprueba si al menos un producto cumple la condición
    const existenProductos = lista.some((producto) => producto.precio <= precioMaximo);

    if (existenProductos) {
        // filter devuelve un nuevo array con todos los productos que cumplen
        const productosFiltrados = lista.filter((producto) => producto.precio <= precioMaximo);

        console.log("=== Productos con precio hasta $" + precioMaximo + " ===");
        productosFiltrados.forEach((producto) => {
            console.log(producto.obtenerInfo());
        });

        alert("Se encontraron " + productosFiltrados.length + " producto(s). Mirá el detalle en consola.");
    } else {
        console.log("No hay productos con precio menor o igual a $" + precioMaximo);
        alert("No se encontraron productos por debajo de $" + precioMaximo + ".");
    }
}

// Permite agregar productos al carrito usando find y el método vender()
function agregarAlCarrito(listaCatalogo, listaCarrito) {
    const nombreSeleccionado = prompt("Escribí el nombre del producto que querés comprar:");

    if (nombreSeleccionado !== null && nombreSeleccionado !== "") {
        const producto = buscarProductoPorNombre(listaCatalogo, nombreSeleccionado);

        if (producto !== undefined) {
            if (producto.stock === 0) {
                alert("El producto '" + producto.nombre + "' no tiene stock disponible.");
                return;
            }

            const cantidad = parseInt(
                prompt("Stock disponible de " + producto.nombre + ": " + producto.stock + "\n¿Cuántas unidades querés agregar?")
            );

            if (!isNaN(cantidad) && cantidad > 0) {
                const ventaExitosa = producto.vender(cantidad);

                if (ventaExitosa) {
                    const subtotal = producto.calcularPrecioConIva() * cantidad;
                    listaCarrito.push({
                        nombre: producto.nombre,
                        cantidad: cantidad,
                        subtotal: subtotal
                    });

                    console.log("Agregado al carrito: " + cantidad + "x " + producto.nombre + " ($" + subtotal + " c/IVA)");
                    alert("Agregaste " + cantidad + " unidad(es) de " + producto.nombre + " al carrito.");
                } else {
                    alert("Stock insuficiente. Solo quedan " + producto.stock + " unidades.");
                }
            } else {
                alert("Ingresá una cantidad válida mayor a 0.");
            }
        } else {
            alert("No se encontró ese producto en el catálogo.");
        }
    }
}

// 5. reduce: calcula el total acumulado del carrito de compras
const mostrarResumenCarrito = (listaCarrito) => {
    if (listaCarrito.length === 0) {
        console.log("El carrito está vacío.");
        alert("Todavía no agregaste productos al carrito.");
        return;
    }

    console.log("=== Resumen del Carrito ===");
    listaCarrito.forEach((item) => {
        console.log(item.nombre + " x" + item.cantidad + " - Subtotal c/IVA: $" + item.subtotal);
    });

    const totalPagar = listaCarrito.reduce((acumulador, item) => acumulador + item.subtotal, 0);

    console.log("Total general a pagar (IVA incluido): $" + totalPagar);
    alert("Total de productos en carrito: " + listaCarrito.length + "\nTotal a pagar (c/IVA): $" + totalPagar);
};

// Función principal con el menú del simulador
function iniciarSimulador() {
    alert("Bienvenido al Simulador de Tienda - Pre-entrega 6");
    mostrarCatalogo(catalogoProductos, "Catálogo Inicial de Productos");

    let opcion = "";

    while (opcion !== "0") {
        const entrada = prompt(
            "Seleccioná una opción:\n" +
            "1 - Ver catálogo en consola (forEach)\n" +
            "2 - Ver precios con IVA incluido (map)\n" +
            "3 - Buscar producto por nombre (find)\n" +
            "4 - Filtrar productos por precio máximo (some / filter)\n" +
            "5 - Agregar producto al carrito\n" +
            "6 - Ver resumen y total del carrito (reduce)\n" +
            "0 - Salir"
        );

        if (entrada === null) {
            opcion = "0";
        } else {
            opcion = entrada.toLowerCase();
        }

        switch (opcion) {
            case "1":
                mostrarCatalogo(catalogoProductos, "Catálogo Actualizado");
                alert("Catálogo impreso en consola.");
                break;
            case "2":
                mostrarPreciosConIva(catalogoProductos);
                break;
            case "3":
                consultarProducto(catalogoProductos);
                break;
            case "4":
                filtrarPorPrecioMaximo(catalogoProductos);
                break;
            case "5":
                agregarAlCarrito(catalogoProductos, carritoCompras);
                break;
            case "6":
                mostrarResumenCarrito(carritoCompras);
                break;
            case "0":
                mostrarResumenCarrito(carritoCompras);
                alert("Gracias por usar el simulador.");
                break;
            default:
                alert("Opción no válida. Elegí un número del 0 al 6.");
                break;
        }
    }
}

// Ejecución del programa
iniciarSimulador();