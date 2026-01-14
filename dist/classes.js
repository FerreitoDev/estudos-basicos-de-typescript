"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    id;
    name; //Protected: podem ser acessados dentro da própria classe e em subclasses. No entanto, não são acessíveis a partir de instâncias da classe.
    age; //Private: só podem ser acessados dentro da própria classe. Eles não são acessíveis em subclasses ou instâncias da classe
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    sayMyName() {
        return this.name;
    }
}
class PersonRefact {
    id;
    name;
    age;
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}
class Employee extends Person {
    constructor(id, name, age) {
        super(id, name, age);
    }
    whoAmI() {
        return this.name;
    }
}
const gustavo = new Person(1, 'Gustavo', 23);
//# sourceMappingURL=classes.js.map