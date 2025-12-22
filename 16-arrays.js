// let a = [1,"harry",3,null,false]
// let newArr =[]
// console.log(a);
// console.log(a.length)
// console.log(a[0])
// console.log(a[1])
// console.log(a[2])
// console.log(a[3])
// console.log(a[4])
// console.log(typeof a)
// a[0]=100000;
// console.log(a)
// a[5]= "aayush"
// console.log(a)

// for (let i = 0; i < a.length; i++) {
//    newArr.push(a[i])
    
// }
// console.log(newArr)

// let num =[1,2,3,44.5,8]
// console.log(num.toString())
// console.log(num.join(" and "))

// console.log(num.pop())
// console.log(num)
// remove the last element

// num.push(22) 
// push returns new array length
// console.log(num)
 
// console.log(num.shift());
// console.log(num)
// removes the first element

// console.log(num.unshift(12))
// console.log(num)
// returns new array length

// let num= [1,2,3,4,5,6]
// console.log(num)
// console.log(num.length)
// delete num [0]
// console.log(num)
// console.log(num.length)
// let num1 =[11,12,13,14,15,16]
// let num2 =[10,20,30,40]
// let newArr= num.concat(num1,num2)
// console.log(newArr)
// let number = [10,5,45,13,13,4,1,66,2]
// const compare = (a,b)=>{
//  return a-b;
// }
// let n = number.sort();
// console.log(n)
// sorts alphabatically

// for sorting numerically
// let n = number.sort(compare);
// console.log(n)
// console.log(number)

// console.log(number.reverse())

// let n = [0,1,2,3,4,5,6]
// n.splice(0,4,555,111)
// console.log(n)

// spice(position to add index, no of elements to remove, no to be added)
// console.log(n.slice(1))
// console.log(n.slice(2,4))

// let num = [1,2,3,4,5,6]

// for(let i =0; i<num.length; i++){
//     console.log(num[i])
// }

// num.forEach((e)=>{
// console.log(e*e)
// })


// let nam = "harry"
// let arr = Array.from(nam)
// console.log(arr)
// Array.form changes the object or any other data type to array


// for (const element of nam) {
//     console.log(element)
    
// }
// for (const i in nam) {
//     // console.log(i)
//     console.log(nam[i])
        
  
// }

let arr =[45,40,20,10,50]
// let newArr=
// arr.map((v)=>{
//     v *= 2;
//     return v

// })
// console.log(newArr)
// let a = arr.map((v,i,a)=>{
//  console.log(v,i,a)
// })
// let arr1 = [1,35,56,3,67,7,9]


//  let gthanFive = arr1.filter((a)=>{
//     if(a<=5){
//         return true;

//     }
//     else{
//         return false;
//     }
// })
// console.log(gthanFive)
let a= [1,2]
 let b= a.reduce((a,b)=>{
    return a*b
})
console.log(b)