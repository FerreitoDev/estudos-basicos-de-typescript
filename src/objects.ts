// Type
type Order = {
    productId: string;
    price: number;
};

type User = {
    firstName: string;
    age: number;
    email: string;
    password?: string; //o "?" transforma o atributo em opcional
    orders: Order[];
    register?(): string,
};

const user: User= {
    //Ctrl + Space
    firstName: 'Gustavo',
    age: 20,
    email: 'gustavo@gmail.com',
    orders: [{productId: '1', price: 15}],
    register(){
        return "a";
    },
};

const printLog = (message: string) => {};

printLog(user.password!) // "!" deixa claro pro ts que a senha existe tirando o erro

//Unions
type Autor = {
    books: string[],
};

const author: Autor & User = {
    firstName: 'Lanre',
    age: 35,
    books: ['Skibid Toilet'],
    email: 'lanrethechandrian@gmail.com',
    orders: [],
    
};

//Interfaces
interface UserInterface {
    readonly firstName: string; //readonly: depois que o objeto é criado, o firstName não pode ser alterado
    email: string;
    login(): string;
};

const emailUser: UserInterface = {
    firstName:'Toguro', 
    email: 'saboorenergetico@gmail.com',
    login(){
        return "a"
    }
};

interface AuthorInterface {
    books: string[],
};

const newAuthor: UserInterface & AuthorInterface = {
    firstName: 'Toguro',
    email: 'saboorenergetico@gmail.com',
    books: ['SabOoor Livro'],
    login(){
        return "a";
    },
};

type Grade = number | string;
const grade: Grade = 1;