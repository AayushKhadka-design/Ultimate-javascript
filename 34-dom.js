let b = document.body;
console.log("first child of b is",b.firstChild)
console.log('first Element child is ', b.firstElementChild)

const changeBodyRed =()=>{
 document.body.firstElementChild.style.backgroundColor = "red";
}
changeBodyRed()