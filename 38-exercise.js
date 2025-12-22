// document.getElementsByTagName("li")[0].style.color ="red"
// document.getElementsByTagName("ul")[0].firstElementChild.style.color ="white";
// document.getElementsByTagName("ul")[0].lastElementChild.style.color ="red";
 
// let list = document.getElementsByTagName("ul")
// list[0].style.backgroundColor ="cyan";
// list[1].style.backgroundColor ="cyan";
// list[2].style.backgroundColor ="cyan";
// list[3].style.backgroundColor ="cyan";
Array.from (document.getElementsByTagName("li")).forEach(element => {
    element.style.backgroundColor ="red";
})

