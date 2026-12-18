//Primitive  - 5 tyepes
// 1. Number
// 2. string
// 3. Boolean
// 4. null
// 5. undefined    

//1. Number
var num1 = 10;
var num2 = 20;

console.log(typeof num1); // typeof() function is used to find the datatype of a variable
console.log(typeof num1);

var sum = num1 + num2;
console.log("Sum of two numbers is: " + sum);

//2. String 

var str1 = "Hello";
var str2 = 'World';
var str3 = `Hello World`;

console.log(typeof str1);
console.log(typeof str2);
console.log(typeof str3);

// String can be defined using single quotes, double quotes or backticks. Backticks are used for template 
// literals which allow for multi-line strings and string interpolation.

//3. Boolean

var bool1 = true;
var bool2 = false;  
console.log(typeof bool1);
console.log(typeof bool2);  

//4. null

var harsha = null;
console.log(typeof harsha); // typeof null returns "object" due to a historical bug in JavaScript

//5. undefined

var undefinedVar;
var v1 = undefined;
console.log(typeof undefinedVar); // undefined variable has type "undefined"
console.log(typeof v1); // undefined variable has type "undefined"

//Non-Primitive - 2 types
// 1. Object
// 2. Array

// 1. array
var arr1 = [1, 2, 3];
var arr2 = new Array(4, 5, 6);
var arr3=["Praveen",true,10.5,null,undefined];
var arr4=[];

console.log(typeof arr1);
console.log(typeof arr2);
console.log(typeof arr3);
console.log(typeof arr4);
console.log(arr1[0]);
console.log(arr2[1]);
console.log(arr3[2]);     

//2. Object

var obj1 = {
    name: "Praveen",
     age: 25, 
     isStudent: true
    };

    console.log(typeof obj1);
    console.log(obj1.name);
    console.log(obj1.age);
    console.log(obj1.isStudent);