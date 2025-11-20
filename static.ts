// static

class Counter{
   static count: number = 0; // static refers to same memory with count statically 
    
    static increment(){
        return (Counter.count = Counter.count + 1);
    }

   static decrement(){
        return(Counter.count = Counter.count - 1);
    }
}

// create instances

// const instance1 = new Counter(); // same memory

// console.log(instance1.increment()); // 1
// console.log(instance1.increment()); // 1 >> 2
// console.log(instance1.increment()); // 2 >>> 3

// const instance2 = new Counter(); // different memory

// console.log(instance2.increment()); // 1
// console.log(instance2.increment()); // 2

// const instance3 = new Counter();

// console.log(instance3.increment());
// console.log(instance3.increment());
// console.log(instance3.increment());
// console.log(instance3.increment());
// console.log(instance3.increment());
// console.log(instance3.increment());

console.log(Counter.increment());
console.log(Counter.increment());
console.log(Counter.increment());