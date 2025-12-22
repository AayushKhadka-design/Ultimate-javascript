// message = "Good Afternoon"

// function hello1(){
//     let message = "Good Morning"
//     // {
//     //     let message = "good night"
//     //     console.log("Hello1 "  +  message)
//     // }
//     console.log(message)
//     let c = function hello2(){
//         console.log("hello2 "+ message );

//     }
//     return c 

// }
//    c = hello1();
//    c()

//    function greet(){
// let message  = " hello hi "
// console.log("greetings "+ message )
//  let bye = function Bye (){
//     console.log("Bye Bye bro ")
//  }
//  return bye 
//    }

//    bye =  greet();
//    bye()


//    function init(){
//       let name = "harry"
//       function displayName(){
//          console.log(name)
//       }
//       name = "jack"
//       return displayName;
//    }
//    c = init()
//    c()


function returnFunc(){


const x = () => {
   let a = 1;
   console.log(a)

   const y = () => {
      let b = 2;
      console.log(b)

      const z = () => {
         let c = 3;
         console.log(c);
      }
      z()
   }
   y()
}
return x
}

let a = returnFunc()
a()