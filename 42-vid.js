let first = document.getElementById("id1");
let a = first.getAttribute('class');
console.log(a)
console.log(first.hasAttribute("style"))
first.setAttribute('class',"Harry sachin")
// first.setAttribute("hidden","true")
// first.removeAttribute("class")
console.log(first.attributes)
console.log(first.dataset)
console.log(first.dataset.game)
console.log(first.dataset.player)
// can create custom dataset