// let promise = new Promise((resolve, reject) => {
//     resolve(56)
// })

// console.log("hello one ")
// setTimeout(() => {
//     console.log("hello Two")
// }, 2000);
// console.log("Hello three");
// console.log(promise)

let p =new Promise((resolve, reject) => {
    console.log("promise is pending")
    setTimeout(() => {
    // console.log("I am a promise and I am fulfilled")
    console.log("I am a promise and I rejected")
    // resolve(true)
    reject(new Error("I am an error"))
}, 4000);
})


let p1 =new Promise((resolve, reject) => {
    console.log("promise is pending")
    setTimeout(() => {
    console.log("I am a promise and I am fulfilled")
    // console.log("I am a promise and I rejected")
    resolve(true)
    // reject(new Error("I am an error"))
}, 4000);

})
p.then((value)=>{
    console.log(value)
},(error)=>{
console.log(error)
})
// p.catch((error)=>{
//     console.log("some error occured in the p");
// })