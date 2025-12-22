// let p = fetch("https://goweather.herokuapp.com/weather/NewYork")
// // let p = fetch("https://github.com/dansinker/tacofancy")

// // p.then((value1)=>{
// //     return value1.json()
// // }).then((value2)=>{
// //     console.log(value2)

// // })

// p.then((response)=>{
//     console.log(response.status)
//     console.log(response.headers)
//     return response.json()
// }).then((response)=>{
//     console.log(response)
// })


const createTodo = async(todo)=>{
let options ={
    method : "POST",
    headers :{
        "Content-type":"application/json"
    },
      body: JSON.stringify(todo),
    }

     let p = await fetch('https://jsonplaceholder.typicode.com/posts', options)
    let response = await p.json();
    return response;

}

const getFunc = async (id) =>{
   let response =   await fetch('https://jsonplaceholder.typicode.com/posts/' + id)
  let r = await response.json()
  return r;
    
}
const main = async  ()=>{
    let todo = {
    title: 'Aayush',
    body: 'Khadka',
    userId: 1,
  }
    let todor = await createTodo(todo);
    console.log(todor)
    console.log( await getFunc(12))
}
main();