// class Animal{
//     constructor(Name){
//         this._name = Name
//     }
//     fly(){
//         alert(`${this.name} udh raha he`)
//     }
//     get name(){
//         return this._name;
//     }
//     set name (newName){
//       this._name = newName;
//     }
// }

// let bat =new  Animal("bat")
// bat.fly()
// console.log(bat.name)
// bat.name =" jack"

// bro code getterr and setter
// class Rectangle{
//     constructor(width,height){
// this.width = width;
// this.height = height;
//     }
//     set width(newWidth){
//         if(newWidth > 0){
//             this._width = newWidth;
//         }
//         else{
//             console.error("width must be a positive number")
//         }
//     }
//     set height (newHeight){
//         if(newHeight > 0){
//             this._height = newHeight;
//         }
//         else{
//             console.error("height must be a positive number")
//         }
//     }
//     get width(){
//         return this._width.toFixed(2) + "cm";
//     }
//     get height(){
//         return this._height.toFixed(2) + "cm";
//     }
//     get area(){
//         return (this._height * this._width).toFixed(2) + "cm ^2";
//     }

// }
// const rectangle = new Rectangle(3,4);

// rectangle.width = 10;
// rectangle.height = 3;
// console.log(rectangle.width)
// console.log(rectangle.height)
// console.log(rectangle.area)

// class Person{
//     constructor(firstName,lastName,age){
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.age = age;
//     }
//     set firstName(NewfirstName){
//         this._firstName = NewfirstName;
//     }
//     set lastName(NewlastName){
//         this._lastName = NewlastName;

//     }
//     set age(Newage){
//         this._age = Newage;

//     }
//     get firstName(){
//         return this._firstName;
//     }
//     get lastName(){
//         return this._lastName;
//     }
//     get age(){
//         return this._age;
//     }
//     get  fullName(){
//          return (`${this._firstName} ${this._lastName} `)
//     }
// }
// const person = new Person("harry","Kumar",22)
// person.firstName ="Harry";
// person.lastName = "vai"
// console.log(person.firstName)
// console.log(person.lastName)
// console.log(person.fullName)


// class Animal{
//     constructor (animalName){
//         this.name = animalName;
//     }
//     fly(){
//         alert(`${this.name} udh raha he`)
//     }
//     set animalName (NewanimalName){
//         this._name = NewanimalName;
//     }
//     get animalName (){
//         return  this._name;
//     }

// }
// let bat = new Animal("bat");
// bat.fly()
// console.log(bat.animalName)

// class Car{
//     constructor (carName){
//         this.name = carName;

//     }
//     drift(){
//  alert(`${this.name}  is drifting`);

//     }
//     set carName(newcarName){
//         this._name = newcarName;
//     }
//     get carName(){
//         this._name = newcarName;
//     }
// }
// let b = new Car ("bmw");
// b.drift()
// console.log(b.car)

// class Animal{
//     constructor(Name){
//         this.name = Name ;
//     }
//     fly()
// {
//     console.log(`Animal is flying`)
// }
// get Name(){
//    return this._name ;

// }
// set Name(newName){
//     this._name = newName;
// }

// }

// let a = new Animal("jack");
// a .fly();
// console.log(a.name)
// a.Name = "Bruno"
// console.log(a.Name);

// class Square{
//     constructor(length){
//         this.length = length;
//         }
        
//         get length(){
//             return this._length;

//         }
//         set length(newLength){
//             this._length = newLength;
//         }
// }
// let s = new Square(14);
// console.log(s.length);
// s.length = 10;
// console .log(s.length)


