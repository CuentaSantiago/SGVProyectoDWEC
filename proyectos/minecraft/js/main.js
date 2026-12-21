
import { inventario } from './almacenamiento.js';
import { Item } from './items.js';

const dis1 = document.querySelector(".Acceso_rapido");
const dis2 = document.querySelector(".Inventario_principal");

const añadir = document.getElementById("añadir");
const eliminar = document.getElementById("eliminar");

const dialogAñadir = document.querySelector(".añadir");
const dialogEliminar = document.querySelector(".eliminar");

const botonesCancelar = document.querySelectorAll(
    ".añadir #Cancelar, .eliminar #Cancelar"
);

let selected = null;
let objetoActual = null;
let fase = 0;

// Buscar un objeto por su nombre
function existe(nombre) {
    for (let i = 0; i < inventario.length; i++) {
        for (let o = 0; o < inventario[i].length; o++) {
            if (inventario[i][o].Nombre.toLowerCase() === nombre.toLowerCase()) {
                return inventario[i][o];
            }
        }
    }

    return null;
}

// Actualizar las cuadrículas
function actualizarInventario() {
    dis1.innerHTML = "";
    dis2.innerHTML = "";

    for (let i = 0; i < inventario.length; i++) {
        for (let o = 0; o < inventario[i].length; o++) {
            const h3 = document.createElement("h3");
            const p = document.createElement("p");
            const h = document.createElement("div");
            h3.textContent = inventario[i][o].Nombre;
            p.textContent = inventario[i][o].cantidad + "/" + inventario[i][o].maxStack;
            h.appendChild(h3);
            h.appendChild(p);
            h.classList.add("celda");
            h.addEventListener("click", () => {
                selected = inventario[i][o];
                document.querySelectorAll(".celda").forEach(celda => {
                    celda.classList.remove("seleccionado");
                });
                h.classList.add("seleccionado");
            });
            if (i < 1) {
                dis1.appendChild(h);
            } else {
                dis2.appendChild(h);
            }
        }
    }
}

actualizarInventario();

añadir.addEventListener("click", () => {
    if (!dialogAñadir.open && !dialogEliminar.open) {
        dialogAñadir.querySelector("h3").textContent ="Introduce un nombre";
        dialogAñadir.querySelectorAll("label, input").forEach(elemento => {
            elemento.style.display = "none";
        });
        const inputNombre = dialogAñadir.querySelector("#Nombre");
        inputNombre.value = "";
        dialogAñadir.querySelector("p").style.display = "none";
        dialogAñadir.querySelector("#Nombre").style.display = "block";
        dialogAñadir.querySelector("label[for='Nombre']").style.display = "block";
        fase = 0;
        objetoActual = null;
        dialogAñadir.showModal();
    }
});

dialogAñadir.querySelector("#Aceptar").addEventListener("click", (event) => {
    event.preventDefault();
    const nombre = dialogAñadir.querySelector("#Nombre").value.trim();
    const descripcion = dialogAñadir.querySelector("#Descripcion").value.trim();
    const maxStack = Number(dialogAñadir.querySelector("#MaxStack").value);
    const cantidad = Number(dialogAñadir.querySelector("#Cantidad").value);
    const mensaje = dialogAñadir.querySelector("p");
    if (fase === 0) {
        if (nombre === "") {
            mensaje.textContent = "Introduce un nombre.";
            mensaje.style.display = "block";
            return;
        }
        objetoActual = existe(nombre);
        if (objetoActual !== null) {
            fase = 1;
            dialogAñadir.querySelector("h3").textContent = "Introduce la cantidad";
            dialogAñadir.querySelector("#Nombre").style.display = "none";
            dialogAñadir.querySelector("label[for='Nombre']").style.display = "none";
            dialogAñadir.querySelector("#Cantidad").style.display = "block";
            dialogAñadir.querySelector("label[for='Cantidad']").style.display = "block";
        } else {
            fase = 2;
            dialogAñadir.querySelector("h3").textContent = "Nuevo objeto";
            dialogAñadir.querySelector("#Descripcion").style.display = "block";
            dialogAñadir.querySelector("label[for='Descripcion']").style.display = "block";
            dialogAñadir.querySelector("#MaxStack").style.display = "block";
            dialogAñadir.querySelector("label[for='MaxStack']").style.display = "block";
            dialogAñadir.querySelector("#Cantidad").style.display = "block";
            dialogAñadir.querySelector("label[for='Cantidad']").style.display = "block";
        }
        mensaje.style.display = "none";
        return;
    }
    if (fase === 1) {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            mensaje.textContent = "Introduce una cantidad válida.";
            mensaje.style.display = "block";
            return;
        }
        const resultado = repartirUnidades(objetoActual, cantidad);
        mensaje.textContent = resultado === 0;
        mensaje.style.display = "block";
        actualizarInventario();
        guardarInventario();
        dialogAñadir.querySelector("#Aceptar").textContent = "Cerrar";
        fase = 3;
        return;
    }
    if (fase === 2) {
        if (nombre === "" ||descripcion === "" ||!Number.isInteger(maxStack) ||maxStack <= 0 ||!Number.isInteger(cantidad) ||cantidad <= 0) {
            mensaje.textContent = "Comprueba todos los campos.";
            mensaje.style.display = "block";
            return;
        }
        objetoActual = new Item(nombre, descripcion, maxStack, 0);
        inventario[inventario.length - 1].push(objetoActual);
        const resultado = repartirUnidades(objetoActual, cantidad);
        mensaje.textContent = resultado === 0;
        mensaje.style.display = "block";
        actualizarInventario();
        guardarInventario();
        fase = 3;
        dialogAñadir.querySelector("#Aceptar").textContent = "Cerrar";
        return;
    }
    if (fase === 3) {
        dialogAñadir.close();
        reiniciarFormulario();
    }
});

function repartirUnidades(objeto, cantidad) {
    let restantes = cantidad;
    for (let i = 0; i < inventario.length; i++) {
        for (let o = 0; o < inventario[i].length; o++) {
            const actual = inventario[i][o];
            if (actual.Nombre === objeto.Nombre) {
                const espacio = actual.maxStack - actual.cantidad;
                const añadir = Math.min(espacio, restantes);
                actual.cantidad += añadir;
                restantes -= añadir;
                if (restantes === 0) {
                    return 0;
                }
            }
        }
    }
    while (restantes > 0) {
        const unidades = Math.min(objeto.maxStack, restantes);
        const nuevo = new Item(
            objeto.Nombre,
            objeto.Descripcion,
            objeto.maxStack,
            unidades
        );
        inventario[inventario.length - 1].push(nuevo);
        restantes -= unidades;
    }
    return restantes;
}

eliminar.addEventListener("click", () => {
    if (!dialogAñadir.open && !dialogEliminar.open) {
        if (selected === null) {
            alert("Selecciona primero una casilla.");
            return;
        }
        dialogEliminar.querySelector("h3").textContent =selected.Nombre;
        dialogEliminar.querySelector("#Cantidad").value = "";
        dialogEliminar.querySelector("#Cantidad").style.display = "block";
        dialogEliminar.querySelector("label[for='Cantidad']").style.display ="block";
        dialogEliminar.showModal();
    }
});

botonesCancelar.forEach(boton => {
    boton.addEventListener("click", (event) => {
        event.preventDefault();
        boton.closest("dialog").close();
        reiniciarFormulario();
    });
});

function reiniciarFormulario() {
    fase = 0;
    objetoActual = null;
    dialogAñadir.querySelectorAll("input").forEach(input => {
        input.value = "";
        input.style.display = "none";
    });
    dialogAñadir.querySelectorAll("label").forEach(label => {
        label.style.display = "none";
    });
    dialogAñadir.querySelector("p").style.display = "none";
    dialogAñadir.querySelector("#Aceptar").textContent = "Aceptar";
}

function guardarInventario() {
    localStorage.setItem("inventario", JSON.stringify(inventario));
}
