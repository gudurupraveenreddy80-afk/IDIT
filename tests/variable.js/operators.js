// operators
// 1. Arethmetic Operators
// 2. Assignment Operators
// 3. Comparison Operators
// 4. Logical Operators    
// 5. conditional (ternary) operator

//1. Arethmetic Operators : +, -, *, /, %, ++, --, **
var a = 10;
var b = 5;  
console.log(a + b); // Addition
console.log(a - b); // Subtraction
console.log(a * b); // Multiplication
console.log(a / b); // Division             
console.log(a % b); // Modulus
console.log(a ** b); // Exponentiation
console.log(++a); // Increment
console.log(--a); // Decrement

// coercion 

console.log(3+"5"); // String concatenation
console.log("raju"+5) // String concatenation
console.log(5+4+"praveen"+6+7); // String concatenation

console.log(5+4+"praveen"+(6+7)); // String concatenation

console.log(5-"2"); // Subtraction
//The - operator only works on numbers, so JavaScript converts the text "2" to the 
// number 2 and subtracts. This is the opposite of 5 + "2", which gives "52" because + joins text when either side is text.
//-,*,/,%,** operators only work on numbers, so JavaScript converts the text to 
// a number and performs the operation.

console.log("raju"==="Raju");// false 

//2. Assignment Operators : =, +=, -=, *=, /=, %=, **=
// this operator is used to assign values to variables
var c = 10;
console.log(c); // 10   
c += 5; // c = c + 5
console.log(c);
c -= 5; // c = c - 5
console.log(c);
c *= 5; // c = c * 5
console.log(c);
c /= 5; // c = c / 5
console.log(c);
c %= 5; // c = c % 5
console.log(c);
c **= 5; // c = c ** 5
console.log(c); 


// 3. Comparison Operators : ==, ===, !=, !==, >, <, >=, <=
// this operator is used to compare two values and returns a boolean value (true or false)
//== this operator compares the values of two variables and returns true if they are equal, false otherwise
//=== this operator compares the values and the data types of two variables and returns true if they are equal, false otherwise 

var d = 10;
console.log(d == 10);       //TRUE 
console.log(d === 10); //TRUE
console.log(d == "10"); //TRUE
console.log(d === "10"); //FALSE DATA TYPE IS DIFFERENT
console.log(d != 10); // false
console.log(d !== 10); // false
console.log(d > 10); // FALSE
console.log(d < 10); // FALSE
console.log(d >= 10); // TRUE
console.log(d <= 10); // TRUE
console.log("Raju" > "raju"); // FALSE
console.log("raju" > "Raju"); // TRUE   
console.log("raju"=="Raju"); // FALSE
console.log("raju"==="Raju"); // FALSE
console.log("raju"=="raju"); // TRUE

//4. Logical Operators : &&, ||, !
var e = true;   
var f = false;

console.log(e && f); // false
console.log(e || f); // true
console.log(!e); // false   

if (e && f) {
    console.log("Both are true");
}
else
{
    console.log("Both are not true");
}

//ex2:

const age=20;

if(age>=18 && age<=60)
{
    console.log("You are eligible to work");
}       

//5. Conditional (ternary) operator : ? :
// this operator is used to assign a value to a variable based on a condition
// syntax: condition ? value1 : value2  

var age1 = 20;
var result = (age1 >= 18) ? "You are eligible to vote" : "You are not eligible to vote";

console.log(result);
