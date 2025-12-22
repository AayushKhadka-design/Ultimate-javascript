let msg = ["Initializing the Hack  program ",
    "Getting the server ready",
    "Hacking belive gc",
    "Username found belive gc"
    ,"Conneccting to instagram",
    "Fetching all the data and information",
    "Completed.."
]



function  display (element) {
    let div = document.createElement('div');
    div.innerHTML = element;

    document.querySelector(".container").append(div);
    
} 
let i = 0;
while (  i != msg.length-1) {
    setInterval(() => {
        let element = msg[i];
        console.log(msg[0])
        display (element);
        i++;
    }, 2000);
    
}




 