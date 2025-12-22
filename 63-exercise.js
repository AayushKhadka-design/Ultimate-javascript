// const loadScript = async (src) =>{
//     return new Promise((resolve, reject) => {
        
//     let script = document.createElement("script");
//     script.src=src;
   

//     script.onload =()=>{
//       resolve("hello " + src + "Done");
//     }
//     document.body.append(script);
//     })
// }

// loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" ).then((value)=>{
//     console.log(value)
// })

// const main = async()=>{
   
//  let a = await loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js")
//  console.log (a)
    
   
// }
// main()



// let p = ()=>{

//   return new Promise((resolve, reject) => {
//   setTimeout(() => {
//      reject(new Error("It is rejected"))
//   }, 3000);
// })
  
// }

// let a= async ()=> {
//   try{

 
//   let c = await p();
//   console.log(c)
//   }
//   catch(err){
//     console.log(err)
//   }
  
// }
// a()


let p1 = async () => {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
    resolve(10)
  }, 1000);
  })

  
}

let p2 = async ()=>{
  return new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve(20);
    }, 2000);
   
  })
}
let p3 = async ()=>{
  return new Promise((resolve, reject) => {
    setTimeout(() => {
       resolve(30);
    }, 3000);
   
  })
}



const run  = async()=>{
   console.time("run")
   let a1 =  p1();
   
   let a2 =  p2();

   let a3 =  p3();
 let a = await  Promise.all([a1,a2,a3])
 console.log(a)
 console.timeEnd("run")


}

run()
