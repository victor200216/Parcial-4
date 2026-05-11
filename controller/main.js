// Crear arreglo desde localStorage o vacío
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// Referencias del DOM
const form = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");
const totalSpan = document.getElementById("total");
const categoria = document.getElementById("categoria");
const campoFechaVencimiento = document.getElementById("campoFechaVencimiento");
const campoGarantia = document.getElementById("campoGarantia");
const fechaVencimientoInput = document.getElementById("fechaVencimiento");
const garantiaMesesInput = document.getElementById("garantiaMeses");

// Guardar en localStorage
function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function actualizarCamposExtra() {
    if (categoria.value === 'A') {
        campoFechaVencimiento.style.display = 'block';
        campoGarantia.style.display = 'none';
        fechaVencimientoInput.required = true;
        garantiaMesesInput.required = false;
        garantiaMesesInput.value = '';
    } else if (categoria.value === 'T') {
        campoFechaVencimiento.style.display = 'none';
        campoGarantia.style.display = 'block';
        fechaVencimientoInput.required = false;
        garantiaMesesInput.required = true;
        fechaVencimientoInput.value = '';
    } else {
        campoFechaVencimiento.style.display = 'none';
        campoGarantia.style.display = 'none';
        fechaVencimientoInput.required = false;
        garantiaMesesInput.required = false;
        fechaVencimientoInput.value = '';
        garantiaMesesInput.value = '';
    }
}

// Renderizar tabla
function renderizar() {
    tabla.innerHTML = "";

    // Convertir a objetos Producto y clases hijas
    let lista = productos.map(p => {
        switch (p.categoriaProducto) {
            case 'A':
                return Object.assign(new Alimento(), p);
            case 'T':
                return Object.assign(new Tecnologia(), p);
            default:
                return Object.assign(new Producto(), p);
        }
    });

    lista.forEach(p => {
        let fechaVencimiento = p.categoriaProducto === 'A' ? p.fechaVencimiento || '' : '';
        let garantiaMeses = p.categoriaProducto === 'T' ? p.garantiaMeses || '' : '';

        let fila = `
            <tr>
                <td>${p.codigoProducto}</td>
                <td>${p.nombreProducto}</td>
                <td>${p.proveedor}</td>
                <td>${p.stock}</td>
                <td>${p.precioUnitario}</td>
                <td>${p.categoriaProducto}</td>
                <td>${fechaVencimiento}</td>
                <td>${garantiaMeses}</td>
                <td>${p.calcularPrecioFinal().toFixed(2)}</td>
            </tr>
        `;
        tabla.innerHTML += fila;
    });

    // Total inventario
    let total = Producto.hallarTotalInventario(lista);
    totalSpan.textContent = total.toFixed(2);
}

categoria.addEventListener("change", actualizarCamposExtra);

// Evento submit (crear producto)
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let categoriaSeleccionada = categoria.value;
    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let proveedor = document.getElementById("proveedor").value;
    let stock = parseInt(document.getElementById("stock").value);
    let precioUnitario = parseFloat(document.getElementById("precio").value);

    let producto;
    if (categoriaSeleccionada === 'A') {
        producto = new Alimento(
            codigo,
            nombre,
            proveedor,
            stock,
            precioUnitario,
            categoriaSeleccionada,
            fechaVencimientoInput.value
        );
    } else if (categoriaSeleccionada === 'T') {
        producto = new Tecnologia(
            codigo,
            nombre,
            proveedor,
            stock,
            precioUnitario,
            categoriaSeleccionada,
            parseInt(garantiaMesesInput.value)
        );
    } else {
        producto = new Producto(
            codigo,
            nombre,
            proveedor,
            stock,
            precioUnitario,
            categoriaSeleccionada
        );
    }

    productos.push(producto);
    guardar();
    renderizar();
    form.reset();
    actualizarCamposExtra();
});

// Cargar datos al iniciar
actualizarCamposExtra();
renderizar();