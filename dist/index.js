"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Tipos Básicos
let age = 5;
const firstName = "Gustavo";
const isVAlid = true;
let idk = 5;
idk = '12';
idk = true;
//Listas
const ids = [1, 2, 3, 4, 5];
const booleans = [true, false, true, false];
const names = ["Gustavo", "Ferreira", "Almeida", "Silva"];
//Tupla
const person = [2, 'Neymar'];
//lista de Tuplas
const people = [
    [1, "Neymar"],
    [2, "Vini Jr"]
];
//Intersections (variavel que pode ter mais de um tipo pré definido)
const productId = false;
//Enum
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction["Left"] = "Esquerda";
})(Direction || (Direction = {}));
;
const direction = Direction.Left;
//Type Assertions
const productName = 'Boné';
// let itemId =  productName as string;
// itemId = productName
let itemId = productName;
console.log(itemId);
console.log(direction);
//# sourceMappingURL=index.js.map