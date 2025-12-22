console.log(document.getElementsByTagName("span")[0])
console.dir(document.getElementsByTagName("span")[0])
console.log(document.body.firstChild.nodeName)
console.log(document.body.firstElementChild.nodeName)
console.log(document.body.firstChild.tagName)
console.log(document.body.firstElementChild.tagName)
let id1 = document.getElementById("id1")
console.log(id1.innerHTML)
id1.innerHTML = "<p>Hi this is me</p>"
console.log(id1.outerHTML)
console.log(document.body.firstChild.data)
console.log(document.body.firstChild.nodeValue)
// nodeValue and data give the data of node
console.log(document.body.textContent)