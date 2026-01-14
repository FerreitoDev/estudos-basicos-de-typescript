interface MathFunc {
   (x: number, y: number): number;
 } 
 
const sum: MathFunc = (x: number, y: number): number => {
    return x + y;

 }

const sub: MathFunc = (x: number, y: number): number => {
   return x - y;
}

const value = sum(1, 2);

 //void: quando a função não retorna nada
const log = (message: string): void => {
    console.log(message);

 }

