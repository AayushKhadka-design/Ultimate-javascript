let box = document.getElementsByTagName("div")[0]
// box.innerHTML += "<h1>Hey i am the heading</h1>";
let newDiv = document.createElement("div");
newDiv.innerHTML = "<h1>Hey i have been created</h1>"
// box.append(newDiv);
// insert inside the container at the end
// box.prepend(newDiv);

// insert the container at the start of the container
// box.after(newDiv)
// insert the element outside the the container at the end
// box.before(newDiv);
box.replaceWith(newDiv)




