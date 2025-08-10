const productos= [
    {
        id: "dog-chow",
        nombre: "Dog chow adutlos razas grandes y medianas 21kg",
        precio: 60000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ-Ld6wlvaGoFipaSb4_kIZIPfjMEe89uT7w&s"
    },
    {
        id: "dog-chow1",
        nombre: "Dog chow adultos razas pequeñas y minis 21kg",
        precio: 57000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://kangoopetfoodar.vtexassets.com/arquivos/ids/155703/dog-chow-perro-adulto-raza-mini-pequena-x-3-kg-01.jpg?v=638317984403170000"
    },
    {
        id: "cat-chow",
        nombre: "Cat chow adultos 15kg",
        precio: 67500,
        categoria: {
            nombre: "gatos",
            id: "gatos"
        },
        img: "https://acdn-us.mitiendanube.com/stores/830/783/products/cat_chow_carne1-53c0a1b6703fc458e916822816676391-1024-1024.jpg"
    },
    {
        id: "cat-chow1",
        nombre: "Cat chow gatitos 15kg",
        precio: 69000,
        categoria: {
            nombre: "gatos",
            id: "gatos"
        },
        img: "https://catycanar.vtexassets.com/arquivos/ids/160083/18714.jpg?v=637733200168230000"
    },
    {
        id: "dogui",
        nombre: "Dogui adultos 21kg",
        precio: 36000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://www.purina.com.ar/sites/default/files/styles/webp/public/2022-11/dogui-adultos-con-carne-pollo-cereales-y-vegetalles.jpg.webp?itok=mI_SO-b6"
    },
    {
        id: "dogui1",
        nombre: "Dogui cachorros 21kg",
        precio: 39000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://www.purina.com.ar/sites/default/files/styles/webp/public/2022-11/dogui-cachorros-con-carne-pollo-cereales-vegetalles-y-leche.jpg.webp?itok=Xq2JHjx2"
    },
    {
        id: "pedigree",
        nombre: "Pedigree adulto 21kg",
        precio: 57000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR02WfbLs7qwVU4rvO45bzg2NbFXulPNBeBog&s"
    },
    {
        id: "pedigree1",
        nombre: "Pedigree cachorro 21kg",
        precio: 59000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://www.pedigree.com.ar/cdn-cgi/image/format=auto,q=90/sites/g/files/fnmzdf1506/files/2022-10/7797453972529-product-image-1.png"
    },
    {
        id: "gati",
        nombre: "Gati 15kg",
        precio: 41000,
        categoria: {
            nombre: "gatos",
            id: "gatos"
        },
        img: "https://www.purina.com.ar/sites/default/files/styles/webp/public/2023-01/gati_carne_pollo_a_la_jardinera.png.webp?itok=6Bohb5zo"
    },
    {
        id: "excellent",
        nombre: "Excellent maintence 21kg",
        precio: 57000,
        categoria: {
            nombre: "perros",
            id: "perros"
        },
        img: "https://www.purina.com.ar/sites/default/files/styles/webp/public/2024-03/Excellent_Perros_AdultMantenimiento.png.webp?itok=-ih86p5V"
    },
    {
        id: "excellent1",
        nombre: "Excellent gato 15kg",
        precio: 87000,
        categoria: {
            nombre: "gatos",
            id: "gatos"
        },
        img: "http://kangoopetfoodar.vtexassets.com/arquivos/ids/157786/excellent-gato-adulto-x-1-kg-01.jpg?v=638567350111970000"
    },
    {
        id: "excellent1",
        nombre: "Excellent gatito 15kg",
        precio: 91000,
        categoria: {
            nombre: "gatos",
            id: "gatos"
        },
        img: "https://acdn-us.mitiendanube.com/stores/001/426/797/products/purina-excellent-kitten1-6ddd2673d6130aba2616106686132268-640-0.png"
    },
    {
        id: "compri",
        nombre: "Comprimido power 2,5 a 5kg",
        precio: 6000,
        categoria: {
            nombre: "comprimidos",
            id: "compri-pipe" 
        }, 
        img:"https://acdn-us.mitiendanube.com/stores/830/783/products/power_comprimidos_11-2f45d091eac10304bb16863224594725-640-0.jpg"
    },
    {
        id: "compri1",
        nombre: "Comprimido power de 5 a 10",
        precio: 6500,
        categoria: {
            nombre: "comprimido power",
            id: "compri-pipe"
        }, 
        img: "https://www.crazypet.com.ar/wp-content/uploads/2020/07/3847.jpg"
    },
    {
        id: "compri2",
        nombre: "Comprimido power de 10 a 20",
        precio: 7200,
        categoria: {
            nombre: "comprimidos power",
            id: "compri-pipe"
        }, 
        img: "https://acdn-us.mitiendanube.com/stores/830/783/products/power_comprimidos_31-c999fd10a4423cfea016863225386011-640-0.jpg"
    },
    {
        id: "compri3",
        nombre: "Comprimido power de 20 a 30kg",
        precio: 8000,
        categoria: {
            nombre: "comprimidos power",
            id: "compri-pipe"
        }, 
        img: "https://www.crazypet.com.ar/wp-content/uploads/2020/07/3849.jpg"
    },
    {
        id: "compri4",
        nombre: "Pipeta power 2 a 4kg",
        precio: 3000,
        categoria: {
            nombre: "pipeta power",
            id: "compri-pipe"
        }, 
        img: "https://catycanar.vtexassets.com/arquivos/ids/161564/7302.jpg?v=637762997706300000"
    },
    {
        id: "compri4",
        nombre: "Pipeta power 5 a 10kg",
        precio: 3800,
        categoria: {
            nombre: "pipeta power",
            id: "compri-pipe" 
        }, 
        img: "https://acdn-us.mitiendanube.com/stores/068/331/products/pipeta-power-10kg-51cb705e243b71d77817099307794120-1024-1024.jpg"
    }, 
    {
        id: "compri5",
        nombre: "Pipeta power 10 a 20",
        precio: 4500,
        categoria: {
            nombre: "pipeta power",
            id: "compri-pipe"
        }, 
        img: "https://acdn-us.mitiendanube.com/stores/068/331/products/pipeta-power-1120kg-ff544791f3f80632ba17099323693767-640-0.jpg"
    },
    {
        id: "compri6",
        nombre: "Pipeta power 20 a 30",
        precio: 5000,
        categoria: {
            nombre: "pipeta power",
            id: "compri-pipe"
        }, 
        img: "https://www.universomascota.com.ar/wp-content/uploads/2022/08/pipeta-power-20-a-40.png"
    }
]

const contenedorProductos = document.getElementById("contenedor-productos");
const botonesCategoria = document.querySelectorAll(".boton-categoria");
const titulo = document.querySelector(".titulo");
let botonesAgregar = document.querySelectorAll(".agregar-producto");
const numerito = document.querySelector("#numerito");

function mostrarProductos(productosElegidos) {
    contenedorProductos.innerHTML = ``;
    productosElegidos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="imagen-producto" src="${producto.img}" alt="">
            <div class="detalles-producto">
                <h3 class="titulo-producto">${producto.nombre}</h3>
                <p class="precio-producto">$${producto.precio}</p>
                <button class="agregar-producto" data-id="${producto.id}">Agregar</button>
            </div>
        `;
        contenedorProductos.append(div);
    });
    actualizarBotonesAgregar();
}

mostrarProductos(productos);

// Botones de categorías
botonesCategoria.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategoria.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id !== "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            titulo.innerHTML = `Productos de ${productoCategoria.categoria.nombre}`;
            const productosBotones = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            mostrarProductos(productosBotones);
        } else {
            titulo.innerHTML = `Todos los productos`;
            mostrarProductos(productos);
        }
    });
});

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".agregar-producto");
    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}
let productosEnCarrito;
const productosEnCarritoLS = JSON.parse(localStorage.getItem("productos-en-carrito"))
if(productosEnCarritoLS){
    productosEnCarrito = productosEnCarritoLS
    actualizarNumerito()
} else {
    productosEnCarrito = [];
}

function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.dataset.id; 
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if (!productoAgregado) {
        console.warn(`No se encontró producto con id ${idBoton}`);
        return;
    }

    if (productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productosEnCarrito.push({ ...productoAgregado, cantidad: 1 }); 
    }

    actualizarNumerito();
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito; 
}
