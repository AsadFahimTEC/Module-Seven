// oop - class >>> object

// class Animal {
//     name: string;
//     species: string;
//     sound: string;

//     constructor(name:string, species:string, sound: string){
//         this.name = name
//         this.species = species
//         this.sound = sound

//     }

// // create method from class

// makeSound() {
//     console.log(`${this.name} is making sound: ${this.sound}`);
// }
// }

// parameter properties

class Animal {
    constructor(public name:string, public species:string, public sound: string){

    }

// create method from class

makeSound() {
    console.log(`${this.name} is making sound: ${this.sound}`);
}
}

// create object from class

const dog = new Animal('dogesh bhai', 'dog', 'Ghew ghew');

const cat = new Animal('Cat bhai', 'Cat', 'mewa meaw');

dog.makeSound();

// function add(num1: number, num2:number){

// }

// add(2,3)

// const name = 'Mezba'