let p1 = new Promise((resolve, reject) => {
    console.log("hey i am not resolved");
    setTimeout(() => {
      
        resolve (1);
    }, 2000);
})


p1.then((value)=>{
    console.log("Now it has been resolved")
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(4)
        }, 4000);
       
    })
}).then((value)=>{
    console.log(value)
})

p1.then(()=>{
    console.log("hurray")
})
// Multiple handler
// second handler will resolve at second