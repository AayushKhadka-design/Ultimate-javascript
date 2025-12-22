let a=document.body.firstChild
console.log(a.parentNode)
// parentNode  returns the result if it ia any node
console.log(a.parentElement)
// parent element only returns the result if it is element otherwise null
console.log(a.firstChild.nextSibling)