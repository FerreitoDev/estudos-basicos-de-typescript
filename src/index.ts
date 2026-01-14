//Tipos Básicos
let age: number = 5;
const firstName: string = "Gustavo";
const isVAlid: boolean = true;
let idk: any = 5

idk = '12';
idk = true;

//Listas
const ids: number[] = [1, 2, 3, 4, 5]
const booleans: boolean[] = [true, false, true, false]
const names: string[] = ["Gustavo", "Ferreira", "Almeida", "Silva"]

//Tupla
const person: [number, string] = [2, 'Neymar']
//lista de Tuplas
const people: [number, string][] = [
    [1, "Neymar"],
    [2, "Vini Jr"]
]

//Intersections (variavel que pode ter mais de um tipo pré definido)
const productId: string | number | boolean = false

//Enum
enum Direction {
    Up = 1,
    Down = 2,
    Left = 'Esquerda'
};

const direction = Direction.Left;

//Type Assertions
const productName: any = 'Boné'

// let itemId =  productName as string;
// itemId = productName
let itemId = <string>productName;

console.log(itemId)
console.log(direction);