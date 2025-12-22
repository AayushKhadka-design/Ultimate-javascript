console.log('hello')
console.log(console);
console.error("hey this is wrong")
console.assert(55>555)
// if a  true statement is  written then nothing will happen if false statement is given then message with assertion failed is shown
console.clear()

// clears the console
let obj ={
    a:1,
    b:2,
    c:3,
    d:4
}
console.table(obj)
// makes the object into the table
console.warn("hey do not drink soda")
// gives the warning in the console
console.info('Hey this is an info')
console.time("a")
console.timeEnd("a")
console.time("p1")
console.timeEnd("p1")


// time comparision of for loop and while loop

console.time('forLoop')
for (let i = 0; i < 10; i++) {
    console.log(10)
    
}
console.timeEnd('forLoop')

console.time('whileLoop')
let i =0;
while( i != 10){
    console.log(10)
    i++;
}
console.timeEnd('whileLoop')
