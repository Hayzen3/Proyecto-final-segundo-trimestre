//Creacion de catalogo de productos tipos JSON del carrito de compras

const productos=[
    //Seccion equipos y accesorios
    {
        id:"1",
        titulo:"Kit Teclado Gamer",
        imagen:"../static/img/combo_teclado.png",
        categoria:{
            nombre:"Equipos y accesorios",
            id:"equipos y accesorios"  //Esta es la palabra clave, debe ser igual al button id de index_car
        },
        precio:189900
    },
    {
        id:"2",
        titulo:"Silla para gaming",
        imagen:"../static/img/silla_gaming.png",
        categoria:{
            nombre:"Equipos y accesorios",
            id:"equipos y accesorios" 
        },
        precio:1200000
    },
    {
        id:"3",
        titulo:"Audífonos Gamer",
        imagen:"../static/img/audifonos_gamer.jpg",
        categoria:{
            nombre:"Equipos y accesorios",
            id:"equipos y accesorios" 
        },
        precio:399000
    },
    {
        id:"4",
        titulo:"Controles Xbox",
        imagen:"../static/img/control.png",
        categoria:{
            nombre:"Equipos y accesorios",
            id:"equipos y accesorios" 
        },
        precio:159900
    },
    //Seccion Juegos
    {
        id:"5",
        titulo:"Assassin's Creed",
        imagen:"../static/img/assassin-s-creed-ii-pc-ubisoft-connect-cover.jpg",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"6",
        titulo:"GTA V",
        imagen:"../static/img/Gta5V 1 oct 2025, 05_21_45 p.m..png",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"7",
        titulo:"Call of Duty",
        imagen:"../static/img/Logo_CoD.jpg",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"8",
        titulo:"League of Legends",
        imagen:"../static/img/league-of-legends-pc-juego-cover.jpg",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"9",
        titulo:"Fifa 25",
        imagen:"../static/img/01j1wg531pgeh02nkckz.webp",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"10",
        titulo:"Minecraft",
        imagen:"../static/img/Minecraft oct 2025, 05_55_34 p.m..png",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"11",
        titulo:"Resident Evil 4",
        imagen:"../static/img/Resident Evil oct 2025, 06_28_58 p.m..png",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"12",
        titulo:"Fortnite",
        imagen:"../static/img/1033405-fortnite-mythes-et-mortels-map-skins-passe-de-combat-le-point-sur-les-nouveautes.jpg",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"13",
        titulo:"Euro Truck Simulator 2",
        imagen:"../static/img/images.jpeg",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"14",
        titulo:"Forza Horizon 5",
        imagen:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Forza_Horizon_logo.svg/2498px-Forza_Horizon_logo.svg.png",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
    {
        id:"15",
        titulo:"Roblox",
        imagen:"../static/img/Roblox_Logo_2025.png",
        categoria:{
            nombre:"Juegos",
            id:"juegos"
        },
        precio:120000
    },
];
//Seccion de codigo JS carrito de compras con LOCALSTORAGE
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");


function cargarProductos(productosElegidos) {


    contenedorProductos.innerHTML = "";


    productosElegidos.forEach(producto => {


        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;


        contenedorProductos.append(div);
    })


    actualizarBotonesAgregar();
}


cargarProductos(productos);


botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {


        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");


        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }


    })
});


function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");


    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}


let productosEnCarrito;


let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");


if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}


function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);


    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }


    actualizarNumerito();


    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}


function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
