// const sum = (a,b) => {
//     console.log(a+b);
// };
// sum(443,44);





// ----------------------Implict Return ----------------
// const mul = (x,y) =>  x*y;

// if a Single Argument 

// const cube = n => n*n*n; // if there is only one argument we can omit the parenthesis
   
// const greet = () => console.log("Hello "); // if there is no argument we have to use empty parenthesis



//-----------------------SetTimeout and SetInterval-------------------

// console.log("hyy there !!");

// setTimeout(() => {
//     console.log("This message is displayed after 10 seconds");
// }, 10000); // 10000 milliseconds = 10 seconds

// console.log("This message is displayed immediately");


// let count = 0;
// const intervalId = setInterval(() => {
//     count++;
//     console.log("This message is displayed every 2 seconds. Count: " + count);
//     if(count >= 5){
//         clearInterval(intervalId); // Stop the interval after 5 counts
//     }
// }, 2000);   


// Difference between Regular Function and Arrow Function using this keyword
// const student = {
//     name: "Abhishek",
//     age: 20,
//     getName: function() {
//         console.log(this.name);
//     },
//     getAge: () => {
//         console.log(this.age);
//     },

//     getName2 : function() {
//         setTimeout (function() {
//             console.log(this);// Regular function has its own this keyword, which refers to the global object (window in browsers) in this case. So it will log the global object, not the student object.
//         }, 1000);
//     },
//     getName3 : function() {
//         setTimeout (() => {
//      console.log(this); // Arrow function does not have its own this keyword, it uses the this value of the enclosing context, which is the student object in this case. So it will log the student object.
//         }, 1000);
//     }


// };


//practice question 

// let count = 0;

//  const id = setInterval (() => {
//     count ++;
//     console.log("hello"  + count);
//     if(count >= 5){
//      clearInterval(id);
//     }
//  },2000);

// 2nd method 

// let id = setInterval( () => {
//      console.log("hello !!");
// },2000);
// setTimeout (() => {
//     clearInterval(id);
// },10000);




// let num = [23, 33, 533, 54, 7, 4, 33, 7];

// let arrAverage = (arr) => {
//   let calAvg = arr.reduce((acc, n) => acc + n) / arr.length;
//    console.log(calAvg);
// }

// arrAverage(num);

// let num = [22, 33, 23, 75, 43, 8, 11, 45, 22 ] 
// let arrAverage = (arr) =>{
//     let sum = 0;
//     for(let number in arr){
//         sum+=number;
        
//     }
//     return sum/arr.length;
// };
// console.log(arrAverage(num));

// let isEven = (n) => n % 2 == 0;


//ForEach method

// let num = [22, 33, 23, 75, 43, 8, 11, 45, 22 ] 
// num.forEach((number) => console.log(number));

// let sum = 0;
// num.forEach((number) => {
//     sum+=number;
    
// });
// console.log("sum of All Numbers: " + sum);


// let arr =[

//     { name: "Yogesh", mark: 87 },
//     { name: "Riyansh", mark: 93.7 },
//     { name: "alok", mark: 95 }
    
// ];

// let sum = 0;
// let count = 0;

// arr.forEach((student) => {
//     console.log(student.mark)
//     if (student.mark !== undefined) {
//         sum += student.mark;
//         count++;
//     }
// });

// let avg = sum / count;

// console.log("Average:", avg); 

/// map()method // map method is used to create a new array by applying a function to each element of the original array. It takes a callback function as an argument and returns a new array with the results of calling the callback function on every element in the original array.
// let student =[

//     { name: "Yogesh", mark: 87 },
//     { name: "Riyansh", mark: 93.7 },
//     { name: "alok", mark: 95 }
    
// ];
// let gpa = student.map((el) => {
//     console.log(el.mark / 10);
// });

// filter function 

// let num = [1,2,3,4,5,6,7,8,9,10]
// let ans = num.filter ((el) => {
//     return el%2 ==0;
// });

// Every Function work like a AND operator

// let num = [2,4,6,8,10];
// let isEven = num.every((el) => el % 2 == 0);
// console.log(isEven);

//some Function work like a OR operator
//let num = [2,4,6,8,10 ,9];
//let isEven = num.some((el) => el % 2 == 0); // some method checks if at least one element in the array satisfies the condition, 
                                            // while every method checks if all elements satisfy the condition. In this case, since there is at least one 
                                            // even number (2, 4, 6, 8, 10) in the array, the some method will return true, 
// even though there is an odd number (9) present. On the other hand, if we were to use the every method, it would return false because not all elements are even.
//console.log(isEven);


//----------------reduce Method-----------------------
// let num = [10 , 88 , 81.9 , 5 , 6 ,68, 49, 23,24]

// let min = num.reduce((min,el) =>{
//     if(min<el){
//         return min;
//     } else {
//         return el
//     }
// });

//-----------------Default Parameter---------------------

// function sum (a, b=19){ // default parameter hamesa end main use hota
//     return a+b;
// }
// console.log(sum(15));

// -----------------spread operator---------------------

 // it allows us to expand an iterable (like an array or string) into individual elements. It is denoted by three dots (...). The spread operator can be used in various contexts, such as function calls, array literals, and object literals.

// Example 1: Using spread operator in function calls

// let arr = [1, 2, 3];
// function sum(a, b, c) {
//   return a + b + c;
// }
// console.log(sum(...arr)); // Output: 6

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combinedArr = [...arr1, ...arr2];
// console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]

// Example 3: Using spread operator in object literals 

//--------------------Rest Parameter---------------------


// function sum(...numbers) { // rest parameter is used to represent an indefinite number of arguments as an array. It is denoted by three dots (...). The rest parameter must be the last parameter in the function definition.
//     return numbers.reduce((acc, n) => acc + n, 0);
// }
// console.log(sum(1, 2, 3, 4, 5)); // Output: 15

// function print (...args) {
//     console.log("you gave us " + args);
// }
// print(1, 2, 3, 4, 5); // Output: "you gave us 1,2,3,4,5"

//-------------------Destructuring---------------------

// let arr = [1, 2, 3, 4, 5 ,3,"hello","world"];
// let [a, b, c,...other] = arr; // array destructuring
// console.log(a); // Output: 1
// console.log(b); // Output: 2
// console.log(c); // Output: 3
// console.log(other); // Output: [4, 5, 3, "hello", "world"]

// let obj = { name: "Alice", age: 30 };
// let { name, age } = obj; // object destructuring
// console.log(name); // Output: "Alice"
// console.log(age); // Output: 30


// let student = {
//     name : "Abhishek",
//     age : 20,
//     marks : {
//         math : 90,
//         science : 85

//     },
//     username : "abhishek123",
//     pass : "password123"
// };

// let {username , pass , marks : {math}} = student; // object destructuring
// console.log(username); // Output: "abhishek123"
// console.log(pass); // Output: "password123"
// console.log(math); // Output: 90


//-------------practice question------------------

// let arr = [2, 3, 4, 5];

// // Step 1: Square each element
// let squared = arr.map((num) => num * num);

// // Step 2: Sum of squared values
// let sum = squared.reduce((acc, val) => acc + val, 0);

// // Step 3: Average
// let avg = sum / arr.length;

// console.log("Squared Array:", squared);
// console.log("Sum:", sum);
// console.log("Average:", avg);

//----------------------------------------------------
// let arr = [2,32,31,9,30,45,16,22]

// let newArr = arr.map(num => num+5)

//----------------------------------------------------

// let arr = ["ayush" , "Aman" , "chaman" , "sonam" , "mohit"]
// let newArr = arr.map(str => str.toUpperCase())

//----------------------------------------------------

// function doubleAndReturnArgs(arr, ...args) {
//     let doubled = args.map(num => num * 2);
//     return [...arr, ...doubled];
// }

// // Example
// let result = doubleAndReturnArgs([1, 2, 3], 4, 5, 6);

// console.log(result);

function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

// Example
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };

let result = mergeObjects(obj1, obj2);

console.log(result); 