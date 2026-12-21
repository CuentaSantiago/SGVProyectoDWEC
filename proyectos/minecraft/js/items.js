export class Item {
    constructor(nombre, descripcion, cantidad, maxStack) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.cantidad = Number(cantidad);
        this.maxStack = Number(maxStack);
    }
    get Nombre() {
        return this.nombre;
    }
    set Nombre(nombre) {
        this.nombre = nombre;
    }
    get quantity() {
        return this.cantidad;
    }
    set quantity(value) {
        this.cantidad = value;
    }
    showinfo() {
        return this.nombre + " " +
            this.descripcion + " " +
            this.cantidad + " " +
            this.maxStack;
    }
}