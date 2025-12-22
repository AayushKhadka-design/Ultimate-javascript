// // promise Chaning 
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("i Resolve after 2 seconds ");
//         resolve(56);
//     }, 2000);
// })

// p1.then((value)=>{
//     console.log(value);
//     let p2 = new Promise((resolve, reject) => {
//         setTimeout(() => {
//              resolve("Promise 2")
//         }, 2000);
       
//     })
//     return p2;
// }).then((value)=>{
//     console.log("We are done")
//     console.log(value)
//     return 2;
// }).then((value)=>{
//     console.log(value);
//     console.log("I am finally done")
// })

const loadScript =(src)=>{
     return new Promise((resolve, reject) => {
    let script = document.createElement("script");
    script.src=src;
    document.body.appendChild(script);
    script.onload =()=>{
        resolve(1);
    }
    script.onerror=()=>{
        reject(0)
    }
     })
}

loadScript("1https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js").then((value)=>{
    console.log(value)
}).catch((error)=>{
    
    console.log("we are sorry")
})