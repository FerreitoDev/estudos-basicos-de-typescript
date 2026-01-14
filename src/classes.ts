interface IPerson {
    id: number;
    name: string;
    age: number;
    sayMyName(): string
}

class Person {
    readonly id: number;
    protected name: string; //Protected: podem ser acessados dentro da própria classe e em subclasses. No entanto, não são acessíveis a partir de instâncias da classe.
    private age: number; //Private: só podem ser acessados dentro da própria classe. Eles não são acessíveis em subclasses ou instâncias da classe

    constructor(id: number, name: string, age: number) {
        this.id = id;
        this.name = name;
        this.age = age;
    }

    sayMyName(): string {
        return this.name;
    }

}

class PersonRefact {
    constructor(
        readonly id: number,
        protected name: string, 
        private age: number, 
    ) {}
}

class Employee extends Person {
    constructor(id: number, name: string, age: number){
        super(id, name, age);
    }

    whoAmI() {
        return this.name;
    }
}

const gustavo = new Person(1, 'Gustavo', 23);
