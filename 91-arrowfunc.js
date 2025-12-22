// const sayHello =(name )=>{
//     console.log("hello"+ name)
// }
// sayHello("harry")
const x ={
    name : "harry",
    age:20,
    role:"js Developer",
    exp:30,
    show :function (){
        
        setTimeout(()=> {
            console.log("the name is "+ this.name )
        }, 2000);
    }
}
// console.log(x.name , x.age)
x.show()