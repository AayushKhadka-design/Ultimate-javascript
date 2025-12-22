// localStorage.setItem ("name","harry")
localStorage.clear()
// useed to store the key avlue pair in the local storage
let key = prompt("enter a key")
let value = prompt ("enter the value")
localStorage.setItem(key,value);
console.log(` The value at ${key} is ` + localStorage.getItem(key))

// if(key == "red" || key == "blue"){
//     localStorage.removeItem(key)
    // remove the key value pair
// }
// getItem("key")-> gets the value of the desired key
// if (key == 0){
//     localStorage.clear()
// }
console.log(localStorage.length)
// give how many values are stored in the table

console.log(localStorage.key(0))
console.log(localStorage.key(1))
console.log(localStorage.key(2))

// gives the value of the given index
localStorage.country = "nepal";

// JSON.stringify (Obj)-> cconverts objects  to JSON string

// JSON.parse(string)->converts the string to objects  ( must be a valid  Json)