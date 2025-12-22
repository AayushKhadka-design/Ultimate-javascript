function randomNum (max,  min){
    return Math.floor(Math.random()* (max-min))
}
let num = randomNum(100,1)
console.log(num)
let score = 100;

let guessNum = parseInt(prompt('enter a number you want to guess'));


while(guessNum != num){
if (guessNum > num ){
    alert("You guessed a bigger num")
}if (guessNum < num ){
    alert("You guessed a smaller  num")

}
 guessNum = parseInt(prompt(' try again! enter a number you want to guess'))
 if(guessNum == num){
    console.log('you guessed it right')
}
 score -=1;
 
}
console.log("your final score is",score)


