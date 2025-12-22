// Inheritance
class Animal {
    constructor(name,color){
        this.name = name;
        this.color = color;
    }
    run(){
        console.log(this.name + " is running!")
    }
    shout(){
        console.log(this.name + " is shouting !")
    }
}

class Monkey extends Animal {
    // extends keyword is used to extend another class
    // the class from which we extend is called parent and the class which is formed by the extension is called child
    eatBanana(){
        console.log(this.name + " is eating Banana ")
    }
    climbTree(){
        console.log(this.name + " is climbing the tree")
    }
}

let ani = new Animal("jack","green")
let monkey = new Monkey("Chimpu","brown")

ani.run();
monkey.eatBanana()
monkey.run()
monkey.climbTree();
ani.eat();

