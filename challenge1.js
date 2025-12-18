function findMax(x,y){
    return Math.max(x,y)
}
console.log("The max between 15 and 9 is:", findMax(15,9));

function findMax(x,y){
    if(x > y) {
        return x;

    } else if(x < y){
        return y ;

    } else{
       console.log("the nombers are the same");
        
    }
   

} 

console.log("The max between 100 and 50 is:", findMax(100,100));

let x = parseInt(prompt("Enter first number:"));
let y = parseInt(prompt("Enter second number:"));

let max = Math.max(x, y);

console.log("The max is:", max);

function findMax(){
    let x = parseInt(prompt("Enter first number:"));
    let y = parseInt(prompt("Enter second number:"));
    if(x > y){
         console.log ("The max is :",x)
    } else if(x === y){
          console.log("the numbers are the same");
    } else{
       console.log("the max is:", y);
    }
      



}
findMax();


   year = parseInt(year)

function isLeapYear(){
let year = prompt("Enter the year:");
   if(year === "" || year === null){
     console.log("Invalid input");
    return;
   } 

  

   if(year % 4 ===0 && year % 100 !== 0 || year % 400 === 0){
    console.log("leap year!")
   } else{
    console.log("Not a leap year!")
   }
   
}
isLeapYear();


function isLeapYear(){
    let x = 2026;
    if(x % 4 === 0 && x % 100 !== 0 || x % 400 === 0){
        console.log(x + "is a leap year: true");
    } else {
        console.log(x + "is not a leap year: false")
    }
}
isLeapYear();

function celsiusToFahrenheit(){
    let num = prompt("Enter the number:");
   
      let  F = (num * 9/5) + 32;
      let C = (num - 32)* 5/9;
    console.log(num + "°C equivalent to " + Math.round(F) + "°F");
    console.log(num + "°F equivalent to " + Math.round(C) + "°C");

  

   
}
celsiusToFahrenheit();