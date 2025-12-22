// class Employee{
//     login(){
//         console.log("Employee has logged in")
//     }
//     logout(){
//         console.log("Employee has logged out")
//     }
//     requestLeave(leaves){
//         console.log("Employee has requested " + leaves + " leaves")
//     }

// }
// class Programmer extends Employee{
//     constructor(name){
//         this.name = name;
//         console.log('this is newly written constructor')
//     }

    // constructor(...arg){ --> If there is no constructor in the child class this is created automatically
    // super(...arg)
    // }
    // requestCoffee(c){
    //     console.log("Employee has requested for the coffee")

    // }
    // requestLeave(leaves){
    //     super.requestLeave(leaves);
    //     console.log("one extra leave granted")
//         // console.log("Employee has requested " + (leaves+1) + " leaves")
//     }
// }

// let e = new Programmer;
// e.login()
// e.requestLeave(4)

// class Bird{
//     constructor(name){
//         this.name = name
//     }
//     fly (){
//         console.log(this.name + " is flying")
//     }

// }
// class duck extends Bird{
//     constructor(name){
//         super(name);
//         this.name = name;
    
//     }
//     fly(){
//        super.fly()
//         console.log(this.name + " is  flying too")
        
//     }
//     swim(){
//         console.log(this.name + " is swimming");
//     }

// }
// let bird = new duck ("Crew");
// bird.fly()

// class Player{
//     constructor(name,jNumber){
//         this.name = name ;
//         this.jNumber = jNumber;

//     }
// run(){
//     console.log("Player is running")
// }

// }
// class Neymar extends Player{
//     constructor(name,jNumber){
//         super(name,jNumber)
//         this.name = name ;
//         this.jNumber = jNumber;

//     }
//     run(){
//         super.run()
//         console.log(this.name + " is running and dribbling " +  this.jNumber)
//     }
// }

// let player = new Neymar("Neymar",10);
// player.run();

class person{
    talk(){
        console.log("Person is talking")
    }
}
class man extends person{
    talk(){
        super.talk()
        console.log("Man is talking very much")
    }
}
 new man().talk()
 