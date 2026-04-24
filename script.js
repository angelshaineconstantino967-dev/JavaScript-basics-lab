
var oldVar = "I am var";       
let modernLet = "I am let";    
const fixedConst = "I am const"; 

console.log("Var:", oldVar);
console.log("Let:", modernLet);
console.log("Const:", fixedConst);


let num = 42;                  // number
let str = "Hello World";       // string
let bool = true;               // boolean
let arr = [1, 2, 3, 4];        // array
let obj = { name: "Angel", age: 19 }; // object

console.log("Number:", num, "Type:", typeof num);
console.log("String:", str, "Type:", typeof str);
console.log("Boolean:", bool, "Type:", typeof bool);
console.log("Array:", arr, "Type:", typeof arr);
console.log("Object:", obj, "Type:", typeof obj);

// Step 4: Apply Operators
// Arithmetic
let addition = 10 + 5;
let subtraction = 10 - 5;
let multiplication = 10 * 5;
let division = 10 / 5;

console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);

// Comparison
console.log("Is 10 > 5?", 10 > 5);
console.log("Is 10 == '10'?", 10 == "10");   // loose equality
console.log("Is 10 === '10'?", 10 === "10"); // strict equality

// Logical
let x = true;
let y = false;

console.log("x && y:", x && y); // AND
console.log("x || y:", x || y); // OR
console.log("!x:", !x);         // NOT

// Step 5: Testing and Validation
console.log("All outputs tested successfully!");