// Arithmetic opeator 
let a = 5 ;
let b = 10;

const sum = (a+b);
const sub = a-b;
const multiplie = a*b;
const divide =a/b;
const modulus = a%b;

console.log("The sum of a and b is: " + sum);
console.log("The difference of a and b is: " + sub);
console.log("The product of a and b is: " + multiplie);
console.log("The quotient of a and b is: " + divide);
console.log("The modulus of a and b is: " + modulus);

// Assignment operator
let x = 10;
x += 5; // x = x + 5
console.log("After addition assignment, x is: " + x);

x -= 3; // x = x - 3
console.log("After subtraction assignment, x is: " + x);

x *= 2; // x = x * 2
console.log("After multiplication assignment, x is: " + x);

x /= 4; // x = x / 4
console.log("After division assignment, x is: " + x);

x %= 3; //      x = x % 3
console.log("After modulus assignment, x is: " + x);

// Comparison operator
let p = 5;
let q = 10;

console.log("Is p equal to q? " + (p == q));
console.log("Is p not equal to q? " + (p != q));
console.log("Is p greater than q? " + (p > q));
console.log("Is p less than q? " + (p < q));
console.log("Is p greater than or equal to q? " + (p >= q));
console.log("Is p less than or equal to q? " + (p <= q));

// Logical operator
let r = true;
let s = false;

console.log("r AND s: " + (r && s));
console.log("r OR s: " + (r || s));
console.log("NOT r: " + (!r));      
console.log("NOT s: " + (!s));  
