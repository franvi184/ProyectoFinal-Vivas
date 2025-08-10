let productosEnCarrito = localStorage.getItem("productos-en-carrito")
productosEnCarrito = JSON.parse(productosEnCarrito)

const carritoVacio = document.querySelector("#carrito-vacio");
const carritoProductos = document.querySelector("#carrito-productos");
const carritoAcciones = document.querySelector("#carrito-acciones");
let botonesEliminar = document.querySelectorAll(".carrito-producto-accion-eliminar")
const botonVaciar = document.querySelector(".carrito-accion-vaciar")
const contenedorTotal = document.querySelector("#total-del-carrito")
const botonComprar = document.querySelector(".carrito-accion-comprar")


function cargarProductosCarrito() {

    if(productosEnCarrito && productosEnCarrito.length > 0) {
        carritoVacio.classList.add("disabled")
        carritoProductos.classList.remove("disabled")
        carritoAcciones.classList.remove("disabled")
    
        carritoProductos.innerHTML = ``
    
        productosEnCarrito.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("carrito-productos")
            div.innerHTML = `<div class="carrito-producto">
                        <img class="carrito-producto-imagen" src="${producto.img}" alt="${producto.nombre}">
                        <div class="carrito-producto-titulo">
                            <p>Producto</p>
                            <h3>${producto.nombre}</h3>
                        </div>
                        <div class="carrito-producto-cantidad">
                            <small>Cantidad</small>
                            <p>${producto.cantidad}</p>
                        </div>
                        <div class="carrito-producto-precio">
                            <small>Precio</small>
                            <p>${producto.precio}</p>
                        </div>
                        <div class="carrito-producto-subtotal">
                            <small>Subtotal</small>
                            <p>${producto.precio * producto.cantidad}</p>
                        </div>
                        <div class="carrito-producto-eliminar">
                            <button class="carrito-producto-accion-eliminar" id="${producto.id}">Eliminar</button>
                        </div>
                    </div>`;
                    carritoProductos.append(div)
        })
    } else {
        carritoVacio.classList.remove("disabled")
        carritoProductos.classList.add("disabled")
        carritoAcciones.classList.add("disabled")
    }
    actualizarBotonesEliminar();
    actualizarTotal();
}

cargarProductosCarrito();


function actualizarBotonesEliminar() {
    botonesEliminar = document.querySelectorAll(".carrito-producto-accion-eliminar");
    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", eliminarDelCarrito);
    });
}

function eliminarDelCarrito(e) {

Toastify({
        text: "Producto eliminado",
        duration: 3000,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "linear-gradient(to right, #4b33a8, #785ce9)",
          borderRadius: "2rem",
          textTransform: "uppercase",
          fontSize: ".75rem"
        },
        offset: {
            x: '1.5rem', // horizontal axis - can be a number or a string indicating unity. eg: '2em'
            y: '1.5rem' // vertical axis - can be a number or a string indicating unity. eg: '2em'
          },
        onClick: function(){} // Callback after click
      }).showToast();

    const idBoton = e.currentTarget.id
    const index = productosEnCarrito.findIndex(producto => producto.id === idBoton)
    productosEnCarrito.splice(index, 1);
    cargarProductosCarrito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito))
}

botonVaciar.addEventListener("click", vaciarCarrito)

function vaciarCarrito(){
    productosEnCarrito.length = 0
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito))
    cargarProductosCarrito()
}

function actualizarTotal() {
    const totalCalculado = productosEnCarrito.reduce((acc, producto) => acc + (producto.cantidad * producto.precio), 0)
    contenedorTotal.innerText = `${totalCalculado}`
}

botonComprar.addEventListener("click", comprarCarrito)

function comprarCarrito() {
    productosEnCarrito.length = 0
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito))
    carritoVacio.classList.remove("disabled")
        carritoProductos.classList.add("disabled")
        carritoAcciones.classList.add("disabled")
    carritoVacio.innerText = `Gracias por tu compra!`
}