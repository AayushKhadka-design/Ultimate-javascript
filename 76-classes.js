// class RailwayForm {
//     submit(){
//         alert(this.name  + " form submitted")
//         alert('your train no is ' + this.trainNo)
//     }
//     cancel(){
//         alert( this.name + " form cancelled")
          
//     }
//     fill(givenName, trainNumber ){
//         this.name = givenName
//         this.trainNo = trainNumber
//     }
// }
// // creating the new form for harry
// let harry = new RailwayForm();
// // Filling the form with details of harry
// harry.fill('harry' , 120)
// // creating the form for the rohan
// let rohan = new RailwayForm();
// // filling the form with the details of rohan
// let rohan1 = new RailwayForm();
// rohan.fill("Rohan",140)
// rohan1.fill("Rohan",921)

// harry.submit()
// rohan.submit()
// rohan1.submit()
// rohan.cancel()

class railwayForm{
    constructor(Name,trainNumber){
        console.log("constructor called.... " + Name  + " " + trainNumber)
         this.name = Name
        this.trainNo = trainNumber;
    }
    // if any new objects is created from the classes the  constructor will automatically run
    submit(){
        alert("Your form has been submitted " + this.name + " on the rain number "+ this.trainNo)
    }
    cancel(){
        alert("Your form has been cancelled "  + this.name + " on the rain number "+ this.trainNo)
    }
  
}

let harryForm = new railwayForm("harry",212);
// harryForm.fill("Harry",911)
let rohanForm1 = new railwayForm("rohan",420)
let rohanForm2 = new railwayForm("rohan",320);

// rohanForm1.fill("Rohan",420)
// rohanForm2.fill("Rohan", 321)
harryForm.submit()
rohanForm1.submit()
rohanForm2.submit()
rohanForm1.cancel()

