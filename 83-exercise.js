// class complexNum {
//    constructor( real , imaginary){
//     this.real = real;
//     this.imaginary = imaginary
//    }
//    add( num ){
//     this.real = this.real + num.real
//     this.imaginary = this.imaginary + num.imaginary
    
//    }

// }
// let  a= new complexNum(2,4)
// let b = new complexNum(6,4)
// console.log(a.add(b))
// console.log(a.real , a.imaginary)


class Human{
    constructor(name , age , favFood){
        this.name = name;
        this.age = age;
        this.favFood= favFood;
    }
    walk(){
        console.log(this.name + " human is walking")
    }

}

class Student extends Human{
 walk(){
        console.log(this.name + " student is walking")
    }
}

let std = new Student("harry");
std.walk();
console.log(std instanceof Human)