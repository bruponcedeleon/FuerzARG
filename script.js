let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const botones = document.querySelectorAll(".agregar-carrito");//todos los botones agregar carrrito
const contador = document.getElementById("contador-carrito");//agarra solo el contador 

contador.textContent = carrito.length; //aumenta el contador

botones.forEach(boton => {
        boton.addEventListener("click", () =>{ //para "escuchar" cuando hacemos click en el boton
        const tarjeta = boton.closest(".producto");
        const producto = {
            nombre: tarjeta.querySelector("h4").textContent,
            marca:  tarjeta.querySelector("h3").textContent,
            precio: tarjeta.querySelector("h5").textContent,
            peso:   tarjeta.querySelector("p").textContent
        };
        
        carrito.push(producto); //push agrega todo el objeto al carrito
        localStorage.setItem("carrito", JSON.stringify(carrito));
        contador.textContent = carrito.length //actualiza el numero de objetos en el carrito
        boton.style.background = "#4ade80";
        boton.textContent = "Producto agregado"
        setTimeout(()=>{
            boton.style.background = "";
            boton.textContent = "🛒 Agregar al carrito";
        },1000);
        })
})

