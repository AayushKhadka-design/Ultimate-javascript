let btn = document.querySelector(".btn")
// btn.addEventListener("click",(e)=>{
//    alert("hello world 1")
// })

// btn.addEventListener("click",(e)=>{
//    alert("hello world 2")
// })


let x = (e)=>{
    console.log(e.target)
//    alert("hello world 1")
console.log(e)
console.log(e.type , e.clientX,e.clientY)
}
let y = (e)=>{
   alert("hello world 2")
}
btn.addEventListener("click",x)
// btn.addEventListener("click",y)
// let a = prompt("enter you favourite number")
// if(a === "2"){
//     btn.removeEventListener("click",x)
// }
