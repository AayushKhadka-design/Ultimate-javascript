class railwayForm{
    constructor(Name,trainNumber,address){
        console.log("constructor called.... " + Name  + " " + trainNumber)
         this.name = Name
        this.trainNo = trainNumber;
        this.address = address;
        
    }
    preview(){
        alert("Please preview the form with name " + this.name + " on the train number "+ this.trainNo + " with address " + this.address)
    }
     submit(){
        alert("Your form has been submitted " + this.name + " on the train number "+ this.trainNo + " of address "+ this.address)
    }
    cancel(){
          this.trainNo = 0;
        alert("Your form has been cancelled "  + this.name + " on the train number "+ this.trainNo + " of address " + this.address)
      
    }
  
}
let harryForm = new railwayForm("harry",14432,"Kathmandu");
harryForm.preview();
harryForm.submit()
harryForm.cancel()