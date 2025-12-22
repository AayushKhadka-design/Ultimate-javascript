// let arr =[ 3,4,8,9,10,15];
// let [a, , ,...rest]= arr;
// let [a,b]= [2,4]
// console.log(a,b,c,d , rest)
// console.log(a,rest)

let {a,b}= {a:1,b:2}
//  spread syntax

let arr1 = [3,5,7]
let obj1 = {...arr1}
console.log(obj1)
console.log("hi");

function sum( v1, v2 , v3){
    return v1 + v2 + v3;
}

console.log(sum (...arr1))

