// console.log(document.cookie)
// gives all the cookies seperated by semicolon seperated values
document.cookie = "name = AayushKhadkasvjvdvsnv"
document.cookie = "name1 = AayushKhadkasvjvdvsnsfsdv"
document.cookie = "name2 = AayushKhadkasvjvdvsdffnv"
document.cookie = "name = Khadka"
let key = prompt("enter a key")

let value =prompt("enter a value")
document.cookie = `${encodeURIComponent(key)} = ${encodeURIComponent(value)}`

// document.cookie =`${key} = ${value}`
// if we use the semi colon in the key the the browser will not be able to read the data of value for ex if i set the key to aayush;
// so we have to use encodeURICommponent -> takes any  string and encodes it 
// to decode it we have to use decodeURIComponent
document.cookie ="1=2; 3=4 ; 5=6"
// the semi comma seperated values are the options only one cookie  will be set
console.log(document.cookie)
// adds the cookies