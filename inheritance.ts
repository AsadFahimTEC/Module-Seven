
class Person{
    name: string; // common
    age: number; // common
    address: string; // common

    constructor(name: string, age: number, address: string) {
        this.name = name;
        this.age = age;
        this.address = address;
    }

    // common
    getSleep(numberOFhours: number){
        console.log(`${this.name} ${numberOFhours} ghonta ghumai`);
    }
}

class Student extends Person{

    rollNo: number;

    constructor(name: string, age:number, address: string, rollNo: number){
        super(name, age, address)
        this.rollNo = rollNo;
    }
}

// create object 

const student1 = new Student(`Mr.fakibaaz`, 18, "Bangladesh", 1981);

student1.getSleep(15);

class Teacher extends Person{

   
    designation: string; // own property

    constructor( name: string, age:number, address:string, designation:string) {

       super(name, age, address)

        this.designation = designation;
    }


    // own method
    takeClass (numOfclass: number){
        console.log(`${this.name} ${numOfclass} eto ghonta class nei`);
    }

}

const teacher1 = new Teacher('Mr. Smart Teacher', 25, 'Bangladesh', 'Senior teacher');

teacher1.takeClass(4);


