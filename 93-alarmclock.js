function play() {
  var audio = new Audio('https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3');
  audio.play();
}


function updateTime(){
    let date = new Date();
    let hours =date.getHours();
    hours = hours<10 ? "0"+hours : hours;
    let minutes  = date.getMinutes();
      minutes = minutes<10 ? "0"+minutes : minutes;
    let seconds = date.getSeconds();
      seconds = seconds<10 ? "0"+seconds : seconds;
      document.querySelector(".container").textContent = `${hours} : ${minutes} : ${seconds}`
     let hrs =   document.querySelector(".hrs").value ;
 let min = document.querySelector(".min").value ;
 let sec = document.querySelector(".sec").value ;
 if (hrs == hours && min == minutes && sec == seconds){
    play();
 }
    
}
setInterval(() => {
    updateTime()
}, 1000);
    

