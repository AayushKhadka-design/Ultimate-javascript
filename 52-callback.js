// syunchronous programming
// let a = prompt("what is your name")
// let b = prompt("what is your age")
// let c = prompt("what is your favourite color")
// console.log(a + "is" + b + "years old and has  "+ c + "favourite color")


// asynchronuos programming
// console.log("start")
// setTimeout(() => {
//     console.log("hey I am good")
// }, 2000);
// console.log("end")

// callback function
function loadScript(src, callback){
let script = document.createElement("script")
script.src = src;
script.onload = ()=>{
    console.log("script Loaded with src = " + src)
    callback(null,src);
}
script.onerror = ()=>{
    console.log("error loadind with src = " + src)
    callback(new Error("src got some error")  )
}
document.body.append(script);


}


function hello( error,src){
    if (error){
        console.log (error)
        return ;
    }
    console.log("hello " + src)

}
function goodMorning(){
    console.log("Good morning");

}
loadScript( "https1://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",hello);