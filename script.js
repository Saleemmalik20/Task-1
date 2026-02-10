// TASK 1: Create a var variable. Declare, initialize, reassign, redeclare and print the final value.


// Creating Var Variable.

var a = 20;            // Declaraion and Initialization.
console.log(a);      // Printing the value of a. Value shown is "20".
    a = 30;         // Here we are reassigning and Initialization the value for a.
var a = 25;         // Redeclaration of the Var.
console.log(a);    // Printing the Value of a(reassigned value). Value Displayed is "30"
alert(a); 

// TASK 2: Create a let variable. Declare, initialize, reassign, attempt redeclaration and print value.

// Creating let Variable.

let b = 10;        // Declaration and Initialization.
console.log(b);    // Printing the Value of b. Value shown is "10".
    b = 20;       // reassigning and Initialization the value for b.
let b = 40;       // Redeclaration of the let.
console.log(b);   // Printing the value of b(redeclared Value)."It throw a Error".
alert(b);


//TASK 3: Create a constant variable. Declare and initialize. Attempt reassigning and redeclaring.

//Creating constant Variable.

const c = 20;       // Declaration and Initialization.
console.log(c);     // Printing the Value of c. Value shown is "20".
      c = 30;       // reassinging and Initialization the value throws a error. It is not possible to reassign the value to c.
const c = 40;       // Redeclaration of the const throws a error. It is not possible to redeclare the value to c.
alert(c);


// TASK 4: Create one var, one let, and one const variable. Reassign only allowed variables and print all.

// Creating var,let and const variable.

var x = 10;          // 
let y = 20;
const z = 30;

x = 100;            // Reassigning the valur for x.
y = 200;            // Reassigning the valur for y.
//zc = 300;           // Reassigning is not possible.

console.log(x);        //Printing the value of x.  Value shown is "100".
console.log(y);       // Printing the value of y.  Value shown is "200".
console.log(z);      // Printing the value of z.   Value shown is "30".


// TASK 5: Print one variable using console.log(), alert(), and document.writeln().

var abc = 1000;             // declaration and initialization of variable var.
console.log(abc);           // printing in console.
alert(abc);                 // By using this method alert Pop up message will be displaying.
document.writeln(abc);      // By using this method, it will display on UI side.


//TASK 6: Use confirm(). Store the result in a let variable and print it using console.log().

let task = confirm("Do you want to confirm");
console.log(task);       // By printing the value.. it will prompt to ask the statement written in initiazation and it will ask for "ok" or "cancel".
                        // If "Ok" is pressed it will display "true" in console and if "cancel" is pressed it will display "false".


//  TASK 7: Use prompt(). Store user input and print using console.log() and document.writeln().   

let gender = prompt( "What is Your Gender");            //
console.log(gender);

// TASK 8: Print one variable using console.log(), console.warn(), and console.error().

var check = "Data Check";
console.log(check);             // By printing this we will get the Initialization Value.
console.warn(check);            // By Printing this we get warning Yellow colour symbol.
console.error(check);           // By Printing this we will get red Colour Symbol.

// TASK 9: Create var price = 100. Reassign to 200. Print before and after values.

var price = 100;
console.log(price);             // Print the Before Price
    price = 200;                //reassigning the value.
console.log(price);             // print the after price.

// TASK 10: Create a let boolean variable. Assign true, reassign false, and print final value.

let x = "true";
    x = "false";            // reassigning the value

console.log(x);             // Print false value

// TASK 11: Create a string variable. Reassign a new string and print both values separately.

var a = "Hello World";
console.log(a);                 // Print the string given in initialization.

    a = "Bye World";            // reassigning string.
console.log(a);                 // Print the string given at reassigning.

// TASK 12: Redeclare the same var variable three times with different values and print final value.

var name = "saleem";
var name = "kiran";
var name = "trinesh";
console.log(name);              // last redeclared value will come as output.

// TASK 13: Create a const object. Modify one property value and print the object.

const person = {name: "Saleem", city: "Bapatla", state:"AP"};
console.log(person);
person.city="hyderabad";
console.log(person);            // This will print the updated property value.







// TASK 14: Create one var, one let, and one const variable. Print using console.log(), console.warn(), console.error().

var a1 = "name"
let b2 = "surname"
const c3 = "age";

console.log(a1);
console.warn(a1);
console.error(a1);

console.log(b2);
console.warn(b2);
console.error(b2);

console.log(c3);
console.warn(c3);
console.error(c3);

