// prototype

let a= {
    // Name : "harry",
    language : " java script"
}
console.log(a);
console.log(a.toString())

// setting the proto type

let p = {
    run :()=>{
        alert('run')
    }
}
a.__proto__ = p;
p.__proto__ = {
    Name : "Jack",
}

// __proto__ is used to set the prototype of an object
a.run()
console.log(a.Name)