class Producto {
    constructor(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto) {
        this.codigoProducto = codigoProducto;
        this.nombreProducto = nombreProducto;
        this.proveedor = proveedor;
        this.stock = stock;
        this.precioUnitario = precioUnitario;
        this.categoriaProducto = categoriaProducto;
    }

    calcularPrecioFinal() {
        let subtotal = this.precioUnitario * this.stock;
        let descuento = 0;

        switch (this.categoriaProducto) {
            case 'A':
                descuento = subtotal * 0.05;
                break;
            case 'L':
                descuento = subtotal * 0.08;
                break;
            case 'T':
                descuento = subtotal * 0.10;
                break;
            case 'R':
                descuento = subtotal * 0.15;
                break;
        }

        return subtotal - descuento;
    }

    static hallarTotalInventario(productos) {
        return productos.reduce((total, p) => total + p.calcularPrecioFinal(), 0);
    }
}