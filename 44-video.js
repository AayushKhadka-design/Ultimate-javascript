let first = document.getElementsByTagName("div")[0]
// first.insertAdjacentHTML("beforebegin","<h1>I have been inserted </h1>")
first.insertAdjacentHTML("beforeend","<h1>I have been inserted </h1>")
first.insertAdjacentHTML("afterbegin","<h1>I have been inserted </h1>")
first.insertAdjacentHTML("afterend","<h1>I have been inserted </h1>")
first.remove()