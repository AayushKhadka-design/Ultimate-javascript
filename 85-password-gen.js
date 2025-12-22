class password {
    constructor(){
        console.log("password generator Activated")
    }
    genPassword(){
     const smallchar = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","s","t","u","v","w","x","y","z"];
    
     let specialchar = ["!","@","$","%","^","&","*","(",")","-","{","}"]
     let bigchar = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",]
     let pass ;

     let numforchar = Math.floor((smallchar.length-1)*Math.random());
    //  console.log(numforchar)
     console.log(smallchar.length);
       let num = Math.floor((100-1)*Math.random());
   
      let numforspecialchar = Math.floor((specialchar.length-1)*Math.random());
         
     pass =`${smallchar[numforchar]}${num}${specialchar[numforspecialchar]}${bigchar[numforchar]}${smallchar[numforchar]}`   
      console.log(pass)  
    }

}

let  pass = new password ();
pass.genPassword();
