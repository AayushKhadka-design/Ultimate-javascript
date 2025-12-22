  let num = 0;
localStorage.clear()
const create = ()=>{
     
    let value =  document.getElementById("input").value ;
    if(value === ""){
        num = num;
    }
    else{
        num ++;
    }
   
    if(value){
        localStorage.setItem(`${num}`,`${value}`)
        let v =localStorage.getItem(`${num}`)
        console.log(v)
        let innerHTML = `
<li>${num}.  ${v}</li>
`

document.querySelector(".list").innerHTML += innerHTML;
document.getElementById("input").value = "";

    }
    else{
        alert("Enter the tasks")
    }
}

const delete_all =()=>{
    document.querySelector(".list").innerHTML = ""
    localStorage.clear();
}

const delete1 = ()=>{
    
     document.querySelector(".list").lastElementChild.remove();
     localStorage.removeItem(`${num}`)
     num = num - 1;
}