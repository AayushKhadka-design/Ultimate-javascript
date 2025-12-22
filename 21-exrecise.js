let arr =[1,2,3,4,5,6];

// arr.push(no);
// console.log(arr)
   
//    let no ;
// do {
//  no = parseInt(prompt("enter a number "))
//       arr.push(no)
// } while (no != 0);
// console.log(arr)

//   let divbyTwo = arr.filter((e)=>{
//     if(e%2 == 0){
//         return true
//     }
//     else{
//         return false
//     }
// })
// console.log(divbyTwo)

// let square = arr.map ((e)=>{
//     return e*e;
// })
// console.log(square)

let a =[1,2,3]
let fact = a.reduce((a,b)=>{
    return a*b;
})
console.log(fact)