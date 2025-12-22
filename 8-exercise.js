// let a  = 15;
// if(a> 10 && a<20){
//     console.log("your age lies between 10 and 20")

// }
// else{
//     console.log("Your age does not lie between 10 and 20")
// }

// let age = 13;
//  switch (age){
//     case 12:
//     console.log("your age is 12")
//     break;
//     case 13:
//     console.log("your age is 13")
//     break;
//     case 14:
//     console.log("your age is 14")
//     break;
//     case 15:
//     console.log("your age is 15")
//     break;
//     case 16:
//     console.log("your age is 16")
//     break;
//     case 17:
//     console.log("your age is 17")
//     break;
//     default:
//         console.log("your age is not special")
//  }

let num = 45;
if (num % 3 == 0 && num % 2 == 0){
    console.log('this number is divisible by 2 and 3')
}

if (num % 3 == 0 || num % 2 == 0){
    console.log('this number is divisible by 2 or 3')
}

let age = 67;
console.log(age>= 18 ? "you can drive":
    "you cannot drive"
)
