const birthyear = 2000;
console .log( 'i was born in ' + birthyear);

//arithmetic  (mathematical) operators +, -, *, /, 
console .log( 10 +50);
console .log( 10 -50);
console .log( 10 *50);
console .log( 10 /50);
console .log( 20 % 6); //modulus (remainder)

//Compression operators
console .log( 5== "5"); //true(loose comparison -value )
console .log( 5=== "5"); //false (strict  value and data type)

//functions named block of code
/*
declaring a function
 1.function functionName(){
      statements
}


*/

function greet(){
    console .log("hello world . this message is through a function");
}

greet();

// 2. function expression -  store a function inside a variable
 
const hello = function(){
    console .log("hi there. this message using function expression");
}

hello();

//3 . arrow function 

const goodbye = () =>console .log("goodbye from arrow function");

goodbye(); 

//parameters and return values

function multiply(a,b, c){
    return a * b * c;   
}

console .log(multiply(2,3,4));
console .log(multiply(5,5,5));
console .log(multiply(10,10,10));
console .log(multiply(20,20,20));

function gatherdata(name, age, state , country){
    alert("my name is " + name + ". i am " + age + " years old , and i am from " + state + ", " + country);
}

gatherdata('abdi' , '30' , 'nairobi' , 'kenya');
function changeText(){
    //changing an element
    let title = document .getElementById("title");
     title.textContent = "hello web module session one ! "
     title.style.color = "red";
     //adding an element
     let newDiv = document .createElement("div");
     newDiv.textContent = "hey ! i was not here before";
     document.body .appendChild(newDiv);
}