// Cargar carrito desde localStorage [cite: 159]
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function agregarProducto(nombre, precio) {
    let producto = { nombre, precio }; 
    carrito.push(producto); 
    
    // Guardar persistencia [cite: 161]
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    actualizarContador(); 
    
    // Feedback visual pequeño
    console.log("Añadido:", nombre); 
}

function actualizarContador() {
    let contador = document.getElementById("contador");
    if (contador) {
        contador.textContent = carrito.length; 
    }
}

function mostrarCarrito() {
    let lista = document.getElementById("listaCarrito");
    let totalElemento = document.getElementById("total");
    let total = 0; 

    if (lista) {
        lista.innerHTML = ""; 

        if (carrito.length === 0) {
            lista.innerHTML = "<p style='text-align:center;'>Tu carrito está vacío.</p>";
        }

        for (let i = 0; i < carrito.length; i++) { 
            let item = document.createElement("li"); 
            
            // Usamos toLocaleString para que el precio tenga puntos (ej: 169.000)
            item.innerHTML = `
                <span>${carrito[i].nombre}</span>
                <strong>$${carrito[i].precio.toLocaleString()}</strong>
            `; 
            
            lista.appendChild(item); 
            total += carrito[i].precio; 
        }
    }

    if (totalElemento) {
        totalElemento.textContent = total.toLocaleString(); 
    }
}

function vaciarCarrito() {
    if (carrito.length > 0) {
        if (confirm("¿Deseas eliminar todos los productos?")) { 
            carrito = [];
            localStorage.removeItem('carrito');
            actualizarContador();
            mostrarCarrito();
        }
    }
}

// Inicializar al cargar la página [cite: 155, 184]
actualizarContador();
mostrarCarrito();