
var name = "Angel";
let age = 19;
const birthYear = 2006;


console.log("Name:", name);
console.log("Age:", age);
console.log("Birth Year:", birthYear);



let num = 100;                  // number
let text = "Hello World";       // string
let isStudent = true;           // boolean
let colors = ["red", "green", "blue"]; // array
let person = {                  // object
    firstName: "John",
    lastName: "Doe"
};


console.log("num:", num, "- Type:", typeof num);
console.log("text:", text, "- Type:", typeof text);
console.log("isStudent:", isStudent, "- Type:", typeof isStudent);
console.log("colors:", colors, "- Type:", typeof colors); // Note: arrays are 'object' in JS
console.log("person:", person, "- Type:", typeof person);


let a = 10;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);

// Subtask 4.2: Comparison and Logical Operators
console.log("Is a greater than b?", a > b);
console.log("Is a equal to b?", a === b);
console.log("Logical AND:", a > 5 && b < 10);
console.log("Logical OR:", a < 5 || b > 0);

