// --- CONFIGURACIÓN Y VARIABLES GLOBALES ---
const STORAGE_KEY = 'carritoTiendaSuplementos';
let carrito = []; // Array principal que contendrá objetos agrupados: { id, nombre, precioUnitario, cantidad, subtotal }

// Costo Fijo de Envío en Pesos Argentinos (ARS)
const SHIPPING_COST = 6500.00; 

// Lista de 15 productos disponibles
const PRODUCTOS_DISPONIBLES = [
    { id: 101, nombre: "Whey Protein Concentrada (1kg)", precio: 58900.00, imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_972109-MLA99983155805_112025-F.webp", oferta: true },
    { id: 102, nombre: "Creatina Monohidratada Pura (300g)", precio: 34500.00, imagen: "https://cdn.batitienda.com/baticloud/images/product_picture_b62840d128e2464a98e5fc203f10384a_638717584034746552_0_l.webp", oferta: false },
    { id: 103, nombre: "Pre-Workout Xtreme Foco", precio: 48000.00, imagen: "https://acdn-us.mitiendanube.com/stores/003/703/137/products/prework-hd-a258bf5abcc4937afa17285819966318-640-0.webp", oferta: true },
    { id: 104, nombre: "BCAA's 2:1:1 Aminoácidos (300g)", precio: 39500.00, imagen: "https://www.army.com.ar/images/thumbs/0001591_mtor-bcaa-270gr.jpeg", oferta: false },
    { id: 105, nombre: "Quemador de Grasa Termogénico", precio: 62000.00, imagen: "https://www.farmacialeloir.com.ar/img/articulos/ena_ripped_burn_complex_quemador_de_grasas_termogenico.jpg", oferta: false },
    { id: 106, nombre: "Omega 3 Cápsulas (120 unidades)", precio: 28900.00, imagen: "https://acdn-us.mitiendanube.com/stores/002/590/783/products/prote-3kg-8-74df485ef52bd37dc517500819651842-1024-1024.webp", oferta: true },
    { id: 107, nombre: "Multivitamínico Performance", precio: 19500.00, imagen: "https://www.farmaciassanchezantoniolli.com.ar/1500-medium_default/enaccion-multivitaminico-tabs-x-30.jpg", oferta: false },
    { id: 108, nombre: "Glutamina Micronizada (500g)", precio: 31800.00, imagen: "https://acdn-us.mitiendanube.com/stores/895/464/products/l-glutamine-300-g-star-nutrition-076839469e38b314f917424975542200-1024-1024.webp", oferta: true },
    { id: 109, nombre: "Gainer Mass XXL (3kg)", precio: 85000.00, imagen: "https://acdn-us.mitiendanube.com/stores/001/354/710/products/medidas-tienda-nube-recuperado-161247f58bf8be71b717030098040497-640-0.webp", oferta: false },
    { id: 110, nombre: "Citrulina Malato (250g)", precio: 41200.00, imagen: "https://fullgas.org/2131-thickbox_default/citrulina-malato-en-comprimidos-21-150-comp.webp", oferta: true },
    { id: 111, nombre: "Barra de Proteína (Caja x 12)", precio: 29900.00, imagen: "https://www.farmacialeloir.com.ar/img/articulos/ena_protein_bar.jpg", oferta: false },
    { id: 112, nombre: "Magnesio Quelato (60 cápsulas)", precio: 21500.00, imagen: "https://farmacityar.vtexassets.com/arquivos/ids/256368/240277_suplemento-dietario-quelat-citrato-magnesio-400-x-30-comp_imagen-1.jpg?v=638526971906270000", oferta: true },
    { id: 113, nombre: "Taurina Pura (200g)", precio: 24000.00, imagen: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/jrw/jrw15020/l/35.jpg", oferta: false },
    { id: 114, nombre: "Proteína Vegana Sabor Chocolate (1kg)", precio: 55000.00, imagen: "https://http2.mlstatic.com/D_NQ_NP_928733-MLU71900521382_092023-O.webp", oferta: true },
    { id: 115, nombre: "ZMA (Zinc, Magnesio, B6)", precio: 32500.00, imagen: "https://cdn.batitienda.com/baticloud/images/product_picture_df764f202aae43ff806df8a43e7bc22b_638487093931631509_0_m.webp", oferta: false },
];

// Variables para el modal y el formulario
let purchaseModal, closeButton, confirmForm;

// --- 1. FUNCIÓN PRINCIPAL DE INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    // Asignar eventos a botones globales si existen
    const btnLimpiar = document.getElementById('btnLimpiar');
    const btnComprar = document.getElementById('btnComprar');
    
    if(btnLimpiar) btnLimpiar.addEventListener('click', limpiarCarrito);
    // Ahora btnComprar abre el modal, no finaliza la compra
    if(btnComprar) btnComprar.addEventListener('click', ejecutarCompra); 

    // Inicializar Modal y Formulario
    purchaseModal = document.getElementById('purchaseModal');
    closeButton = document.getElementById('closeModal');
    confirmForm = document.getElementById('confirmForm');

    if (closeButton) closeButton.addEventListener('click', () => purchaseModal.classList.add('hidden'));
    if (confirmForm) confirmForm.addEventListener('submit', finalizarCompraConfirmada);

    // Cargar datos iniciales
    cargarCarritoDesdeLocal();
});


// --- 2. LÓGICA DE PERSISTENCIA (localStorage) ---

function guardarCarritoEnLocal() {
    try {
        const carritoJSON = JSON.stringify(carrito);
        localStorage.setItem(STORAGE_KEY, carritoJSON);
    } catch (error) {
        console.error("Error al guardar en localStorage:", error);
    }
}

function cargarCarritoDesdeLocal() {
    try {
        const carritoGuardado = localStorage.getItem(STORAGE_KEY);
        if (carritoGuardado) {
            carrito = JSON.parse(carritoGuardado);
        }
    } catch (error) {
        console.error("Error al cargar localStorage:", error);
    }

    // Renderizar la app
    mostrarProductosEnDOM(); 
    mostrarProductosDisponibles(); 
}

function limpiarCarrito() {
    carrito = [];
    localStorage.removeItem(STORAGE_KEY);
    mostrarProductosEnDOM();
    
    // Feedback visual
    const purchaseMessageContainer = document.getElementById('purchaseMessageContainer');
    if(purchaseMessageContainer) purchaseMessageContainer.innerHTML = '';
    
    const btnLimpiar = document.getElementById('btnLimpiar');
    if (btnLimpiar) {
        const originalText = btnLimpiar.textContent;
        btnLimpiar.textContent = "¡Carrito Vaciado!";
        btnLimpiar.disabled = true;
        setTimeout(() => {
            btnLimpiar.textContent = originalText;
            btnLimpiar.disabled = false;
        }, 2000);
    }
}


// --- 3. LÓGICA DE RENDERIZADO (VISUALIZACIÓN) ---

// A. Mostrar el Catálogo (Tarjetas)
function mostrarProductosDisponibles() {
    const container = document.getElementById('productosDisponiblesContainer');
    
    if (!container) return; // Si no existe el contenedor, salimos para evitar errores
    
    container.innerHTML = ''; // Limpiar

    PRODUCTOS_DISPONIBLES.forEach(producto => {
        const precioOriginal = (producto.precio * 1.25).toFixed(2);
        
        const card = document.createElement('div');
        card.className = 'bg-white p-2 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between transition transform hover:shadow-xl hover:-translate-y-1 duration-300 cursor-pointer relative overflow-hidden group';
        
        card.innerHTML = `
            ${producto.oferta ? `
                <div class="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10 shadow-sm uppercase tracking-wider">
                    20% OFF
                </div>
            ` : ''}
            
            <div class="h-40 flex items-center justify-center p-2 bg-gray-50 rounded-lg mb-2 relative">
                <img src="${producto.imagen}" 
                     onerror="this.onerror=null; this.src='https://placehold.co/400x400/eee/999?text=Sin+Imagen';" 
                     alt="${producto.nombre}" 
                     class="object-contain max-h-full max-w-full mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
            </div>

            <div class="px-2 flex-grow flex flex-col">
                <p class="text-[10px] text-gray-400 font-mono mb-1">REF: ${producto.id}</p>
                <h3 class="text-sm font-bold text-gray-800 leading-tight mb-2 line-clamp-2 min-h-[2.5rem]">${producto.nombre}</h3>
                
                <div class="mt-auto">
                    ${producto.oferta ? `
                        <p class="text-[10px] text-gray-400 line-through mb-0">
                            $${new Intl.NumberFormat('es-AR').format(precioOriginal)}
                        </p>
                    ` : '<div class="h-4"></div>'} 
                    
                    <p class="text-xl font-black text-teal-600 mb-3">
                        $${new Intl.NumberFormat('es-AR').format(producto.precio)}
                    </p>
                    
                    <button class="btn-agregar w-full bg-lime-500 hover:bg-lime-600 text-white font-bold py-2 rounded-lg text-xs uppercase tracking-wide transition-colors shadow-sm active:transform active:scale-95" 
                            data-id="${producto.id}">
                        Agregar
                    </button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    // Asignar eventos a los botones de agregar
    document.querySelectorAll('.btn-agregar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            const producto = PRODUCTOS_DISPONIBLES.find(p => p.id === id);
            if (producto) agregarProductoAlCarrito(producto);
        });
    });
}

// B. Mostrar el Carrito (Lista lateral)
function mostrarProductosEnDOM() {
    const listaProductos = document.getElementById('listaTareas');
    
    // Obtenemos referencias a los elementos de resumen
    const totalProductosSpan = document.getElementById('totalTareas');
    const subtotalSpan = document.getElementById('subtotalPagar');
    const envioSpan = document.getElementById('envioCosto');
    const totalPagarSpan = document.getElementById('totalHoras');
    const btnComprar = document.getElementById('btnComprar');

    if(!listaProductos) return;

    listaProductos.innerHTML = '';
    
    // Calculamos el subtotal real sumando los subtotales de cada producto agrupado
    let subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    // Calculamos la cantidad total de unidades
    const totalUnidades = carrito.reduce((sum, item) => sum + item.cantidad, 0);


    if (carrito.length === 0) {
        listaProductos.innerHTML = `
            <p class="text-gray-400 text-center py-8 text-sm">
                Tu carrito está vacío.<br>Selecciona productos del catálogo.
            </p>
        `;
        
        if(btnComprar) btnComprar.disabled = true;
        if(envioSpan) envioSpan.textContent = `$${new Intl.NumberFormat('es-AR').format(SHIPPING_COST)}`;
        if(totalProductosSpan) totalProductosSpan.textContent = '0';
        if(subtotalSpan) subtotalSpan.textContent = '0';
        if(totalPagarSpan) totalPagarSpan.textContent = '0';
        if(btnComprar) btnComprar.textContent = "PAGAR AHORA";

    } else {
        // Hay productos: Habilitar botón y dibujar items
        if(btnComprar) btnComprar.disabled = false;
        
        carrito.forEach((producto) => {
            
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg shadow-sm mb-2';
            item.innerHTML = `
                <div class="flex-1 pr-2">
                    <p class="text-sm font-medium text-gray-700 truncate">${producto.nombre}</p>
                    <p class="text-xs text-teal-600">Precio Unitario: $${new Intl.NumberFormat('es-AR').format(producto.precioUnitario)}</p>
                    <p class="text-sm text-lime-600 font-bold mt-1">Subtotal: $${new Intl.NumberFormat('es-AR').format(producto.subtotal)}</p>
                </div>
                
                <div class="flex items-center space-x-2">
                    <!-- Botón decrementar -->
                    <button class="text-gray-400 hover:text-red-600 p-1 hover:bg-red-50 rounded transition-colors" onclick="ajustarCantidad(${producto.id}, -1)">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>
                    </button>
                    <!-- Cantidad -->
                    <span class="text-lg font-bold w-6 text-center">${producto.cantidad}</span>
                    <!-- Botón incrementar -->
                    <button class="text-gray-400 hover:text-lime-600 p-1 hover:bg-lime-50 rounded transition-colors" onclick="ajustarCantidad(${producto.id}, 1)">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    </button>
                </div>
            `;
            listaProductos.appendChild(item);
        });

        // Actualizar Resumen
        const total = subtotal + SHIPPING_COST;
        
        if(totalProductosSpan) totalProductosSpan.textContent = totalUnidades; // Muestra el total de UNIDADES
        if(subtotalSpan) subtotalSpan.textContent = new Intl.NumberFormat('es-AR').format(subtotal);
        if(totalPagarSpan) totalPagarSpan.textContent = new Intl.NumberFormat('es-AR').format(total);
        
        if(btnComprar) {
            btnComprar.textContent = `COMPRAR $${new Intl.NumberFormat('es-AR').format(total)}`;
        }
    }
}


// --- 4. ACCIONES DEL CARRITO ---

// Agregar producto (agrupando por ID)
function agregarProductoAlCarrito(producto) {
    const itemIndex = carrito.findIndex(item => item.id === producto.id);

    if (itemIndex > -1) {
        // Producto ya existe, incrementar cantidad
        carrito[itemIndex].cantidad += 1;
        carrito[itemIndex].subtotal = carrito[itemIndex].cantidad * carrito[itemIndex].precioUnitario;
    } else {
        // Producto nuevo, agregar al carrito
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precioUnitario: producto.precio,
            cantidad: 1,
            subtotal: producto.precio // 1 * precio
        });
    }

    guardarCarritoEnLocal();
    mostrarProductosEnDOM();
}

// Ajustar cantidad (usado por los botones + y -)
window.ajustarCantidad = function(id, delta) {
    const itemIndex = carrito.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        carrito[itemIndex].cantidad += delta;

        if (carrito[itemIndex].cantidad <= 0) {
            // Si la cantidad llega a 0 o menos, eliminar el producto
            carrito.splice(itemIndex, 1);
        } else {
            // Recalcular subtotal
            carrito[itemIndex].subtotal = carrito[itemIndex].cantidad * carrito[itemIndex].precioUnitario;
        }

        guardarCarritoEnLocal();
        mostrarProductosEnDOM();
    }
}


// --- 5. LÓGICA DE COMPRA Y CONFIRMACIÓN ---

// Muestra el modal de confirmación
function ejecutarCompra() {
    if (carrito.length === 0) {
        // Mostrar mensaje si el carrito está vacío al intentar comprar
        const purchaseMessageContainer = document.getElementById('purchaseMessageContainer');
        if(purchaseMessageContainer) {
            purchaseMessageContainer.innerHTML = `
                <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
                    <p class="font-bold">Carrito vacío</p>
                    <p>Agrega productos antes de finalizar.</p>
                </div>`;
            setTimeout(() => purchaseMessageContainer.innerHTML = '', 3000);
        }
        return;
    }
    
    // Calcular el total final para mostrarlo en el modal
    const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    const total = subtotal + SHIPPING_COST;
    
    const totalPagarModal = document.getElementById('totalPagarModal');
    if (totalPagarModal) {
        totalPagarModal.textContent = new Intl.NumberFormat('es-AR').format(total);
    }

    // Mostrar el modal
    purchaseModal.classList.remove('hidden');
}


// Función llamada al enviar el formulario del modal
function finalizarCompraConfirmada(e) {
    e.preventDefault(); // Evitar el envío de formulario tradicional
    
    const purchaseMessageContainer = document.getElementById('purchaseMessageContainer');
    const form = e.target;
    
    // Validación básica
    if (!form.nombre.value || !form.direccion.value || !form.ciudad.value) {
        purchaseMessageContainer.innerHTML = `
            <div class="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
                <p class="font-bold">Datos Incompletos</p>
                <p>Por favor, completa todos los campos de envío.</p>
            </div>`;
        setTimeout(() => purchaseMessageContainer.innerHTML = '', 3000);
        return;
    }

    const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    const total = subtotal + SHIPPING_COST;

    // Ocultar modal
    purchaseModal.classList.add('hidden');
    
    // Mostrar mensaje de éxito
    purchaseMessageContainer.innerHTML = `
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 animate-pulse" role="alert">
            <p class="font-bold">¡Compra Exitosa!</p>
            <p>Total pagado: $${new Intl.NumberFormat('es-AR').format(total)} ARS.</p>
            <p class="text-sm mt-1">Tu pedido será enviado a: ${form.direccion.value}, ${form.ciudad.value}. ¡Gracias!</p>
        </div>`;

    // Limpiar carrito y formulario después de la compra
    setTimeout(() => {
        carrito = [];
        localStorage.removeItem(STORAGE_KEY);
        mostrarProductosEnDOM();
        purchaseMessageContainer.innerHTML = '';
        form.reset(); // Limpiar el formulario
    }, 5000); // 5 segundos para que el usuario lea el mensaje
}