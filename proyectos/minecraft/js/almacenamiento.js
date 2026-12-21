import {Item} from './items.js';

export const inventario = [
    [
        new Item("Espada de diamante", "Arma cuerpo a cuerpo", 1, 1),
        new Item("Pico de diamante", "Herramienta para minar", 1, 1),
        new Item("Hacha de diamante", "Herramienta para cortar madera", 1, 1),
        new Item("Pala de diamante", "Herramienta para excavar", 1, 1),
        new Item("Azada de diamante", "Herramienta para cultivar", 1, 1),
        new Item("Manzana dorada", "Manzana con efectos especiales", 16, 64),
        new Item("Pan", "Alimento que recupera hambre", 32, 64),
        new Item("Antorcha", "Fuente de iluminación", 64, 64),
        new Item("Diamante", "Mineral muy valioso", 12, 64)
    ],
    [
        new Item("Lingote de hierro", "Material de fabricación", 32, 64),
        new Item("Lingote de oro", "Material de fabricación", 16, 64),
        new Item("Esmeralda", "Moneda de intercambio", 20, 64),
        new Item("Redstone", "Polvo para circuitos", 64, 64),
        new Item("Lapislázuli", "Mineral para tintes y encantamientos", 32, 64),
        new Item("Carbón", "Combustible para hornos", 32, 64),
        new Item("Madera de roble", "Bloque de construcción", 64, 64),
        new Item("Piedra", "Bloque de construcción", 64, 64),
        new Item("Cristal", "Bloque transparente", 32, 64)
    ],
    [
        new Item("Arco", "Arma para atacar a distancia", 1, 1),
        new Item("Flecha", "Munición para el arco", 64, 64),
        new Item("Escudo", "Objeto para defenderse", 1, 1),
        new Item("Casco de hierro", "Protección para la cabeza", 1, 1),
        new Item("Pechera de hierro", "Protección para el torso", 1, 1),
        new Item("Pantalones de hierro", "Protección para las piernas", 1, 1),
        new Item("Botas de hierro", "Protección para los pies", 1, 1),
        new Item("Tridente", "Arma arrojadiza", 1, 1),
        new Item("Perla de Ender", "Objeto para teletransportarse", 16, 64)
    ],
    [
        new Item("Manzana", "Alimento básico", 16, 64),
        new Item("Zanahoria", "Alimento cultivable", 32, 64),
        new Item("Patata", "Alimento cultivable", 32, 64),
        new Item("Carne cocinada", "Alimento que recupera hambre", 32, 64),
        new Item("Poción de curación", "Restaura salud", 1, 1),
        new Item("Cubo de agua", "Contiene agua", 1, 1),
        new Item("Cubo de lava", "Contiene lava", 1, 1),
        new Item("Mesa de crafteo", "Permite fabricar objetos", 1, 64),
        new Item("Horno", "Permite cocinar y fundir", 1, 64)
    ]
];