// oop : instace of type guard / type narrowing

class Person{
    name: string;

    constructor(name: string){
        this.name = name;
    }

     getSleep(numberOFhours: number){
        console.log(`${this.name} doinik ${numberOFhours} ghonta ghumai`);
    }

}

// child class 
// derived from Person class

class Student extends Person{
    constructor(name: string){
        super(name);
    }

    doStudy(numberOFhours: number){
        console.log(`${this.name} doinik ${numberOFhours} ghonta study kore`);
    }
}

class Teacher extends Person {
    constructor(name: string){
        super(name);
    }

    takeClass(numberOFhours: number){
        console.log(`${this.name} doinik ${numberOFhours} ghonta class nei`);
    }
}

// function guard

const isStudent = (user: Person) =>{
    return user instanceof Student; // user is Student
};

const isTeacher = (user: Person) =>{
    return user instanceof Teacher; // user is Teacher
}

const getUserInfo = (user: Person) => {
    if(isStudent(user)){
        user.doStudy(10);
    }
    else if(isTeacher(user)){
        user.takeClass(5);
    }
    else {
        user.getSleep(15);
    }
}

// create two instances
// student1 and teacher1
// person1 another instances create

const student1 = new Student("Mr. student");

const teacher1 = new Teacher("Mr. teacher");

const person1 = new Person("Mr. Person")

// getUserInfo(student1);

// getUserInfo(teacher1);

getUserInfo(person1);

