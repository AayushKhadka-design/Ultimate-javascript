let a = prompt("enter your note")


if (a){
localStorage.setItem("note",a)
}
 let note = localStorage.getItem("note");
alert("your note is " + note)

let choice = confirm("do you want to delete the note")
if (choice){
    localStorage.removeItem("note");
    alert("deleted succesfully")
}
console.log(localStorage.getItem("note"))




 