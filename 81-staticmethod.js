class Animal {
    constructor(Name){
        this.name = Animal.capitalize(Name)
    }
    walk(){
        console.log(`${this.name} is walking`);
    }
      static capitalize(Name){
        return Name.charAt(0).toUpperCase() + Name.substr(1,Name.length)
    }

}

let ani = new Animal("dog")
ani.walk();

// class Car {
//     constructor(CarName){
//         this.carName = Car.capital(CarName);
//     }
//     run(){
//         console.log(`${this.carName} is running`)
//     }
//     drift(){
//         console.log(`${this.carName} is drifting`)
//     }
//     static capital (CarName){
//         return CarName.charAt(0).toUpperCase() + CarName.slice(1,CarName.length)

//     }
// }
//  let bmw = new Car("bmw");
//  bmw.drift();

