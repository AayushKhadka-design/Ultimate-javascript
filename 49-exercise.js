// document.getElementsByTagName("a")[0].addEventListener("click",()=>{
//   location.href= "https:\\www.google.com"})
// document.getElementsByTagName("a")[0].addEventListener("click",()=>{
//   location.href= "https:\\www.youtube.com"})
// document.getElementsByTagName("a")[0].addEventListener("click",()=>{
//   location.href= "https:\\www.facebook.com"})

 let bulbBtn = document.querySelector(".bulb");
 let on =bulbBtn.classList.contains("bulb")
if(on){
    bulbBtn.classList.toggle("bulb");
    bulbBtn.classList.add("bulb-off");
    
}
else{
  bulbBtn.classList.add("bulb");
}