// function hello(){
//     for(let i = 1; i<=10; i++){
//         console.log(i ,"Hello Abhishek !")
//     }
// }

// function rollDice (){
//     let rand = Math.floor(Math.random() * 6) +1;
//     console.log(rand)
// }


// function addition (a ,b){
//    return a+b;
    
// }

//     x = Number(prompt("Enter a : "))
//     y = Number(prompt("Enter b : "))
//     z = Number(prompt("Enter c : "))

// function calcAvg (a , b , c ){
//      return avg = (a+b+c)/3
// }


// let n = Number(prompt("Enter a Number : "));

// function table (num){
//     for(let i = 1; i<=10; i++ ){
//     console.log(i*num)
//     }
// }

// let num = Number(prompt("Enter a Number : "));

// function SumOF1toN (n){
// let sum = 0;
//     for(let i = 1; i<=n; i++ ){
//         sum+=i;
//     }
    
//     return sum;
// }
// console.log(SumOF1toN(num));

//function Expression 

// let sum = function (a, b){
//     return a+b;
// }

// Higher order Function 
// function multiGreet(func , count){
//     for(let i =1; i<=count; i++){
//         func();
//     }
// }
// let greet = function(){
//     console.log("Hello!!")
// }

// multiGreet(greet , 10);

// function oddOrEven(reuest){ 
//     if(request == "odd"){
//         return function(n){
//             console.log(!(n%2 == 0));
//         }
//     } else if(request == "even"){
//         return function(n){
//             console.log(n%2 == 0);
//         }
//     } else {
//         console.log("Enetr Valid request")
//     }
// }

// let request = "odd";

// Method 

// const calculator = {
//     add : function(a,b){
//         return a+b;
//     },
//     sub : function(a,b){
//         return a-b;
//     },
//     multi : function(a,b){
//         return a*b;
//     },
    

// }

// Method (Short hand )

// const calculator = {
//     add(a,b){
//         return a+b;
//     },
//     sub (a,b){
//         return a-b;
//     },
//     multi(a,b){
//         return a*b;
//     },
// }

// practice Question 

// let arr = [22,1,33,66,5,4,7,3,,33,77,56,89,75,35,86]
// let num = Number(prompt("Enter A number : "));

// function findGreaterNum(arr, number){
//     for(let i = 0; i< arr.length ; i++ ){
//         if(arr[i]> num){
//             console.log(arr[i]+ " At The idx of : " + i);
//         }
        
//     }
// }

// findGreaterNum(arr,num);


// let str = "abcadddeseejsssjjjhys";

// function getUnique(str) {
//     let ans = "";

//     for (let i = 0; i < str.length; i++) {
//         let currChar = str[i];

//         if (ans.indexOf(currChar) === -1) {
//             ans += currChar;
//         }
//     }

//     return ans;
// }

// console.log(getUnique(str));

// find greater letter in an array using function

// let arr = ["germany", "india", "italy", "spain", "france"];

// function findGreaterLetter(arr) {
//     let longestWord = "";
    
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].length > longestWord.length) {
//             longestWord = arr[i];
//         }
//     }
    
//     console.log(longestWord);
// }

// findGreaterLetter(arr);

// count number of vowels in string 

// let str = "heelloAbhishek";

// function countVowels(str) {
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let i = 0 ; i< str.length ; i++){      
//         if (vowels.indexOf(str[i]) !== -1) {
//             count++;
//         }   

//     }       
//     console.log(count);
// }
// countVowels(str);

// Generate random number between start to end

// function generateRandomNumber(start, end) {
//     let rand = Math.floor(Math.random() * (end - start + 1)) + start;
//     return rand;
// }

// let start = Number(prompt("Enter the start number: "));
// let end = Number(prompt("Enter the end number: "));

// console.log("Random number between " + start + " and " + end + ": " + generateRandomNumber(start, end));


//---------------This Function------------------

//this function refers to the object that is executing the current function. It allows you to access properties and methods of the object within the function. The value of this can change based on how the function is called, making it a powerful tool for working with objects in JavaScript.

// const person = {
//     name: "Abhishek",
//     age: 25,
//     greet: function() {
//         console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
//     }
// };
// person.greet();

// const info = {
//     name: "Abhishek",
//     age: 25,
//     math : 98,
//     science : 95,
//     coa : 85,

//     getAvg(){
//         return (this.math + this.science + this.coa) / 3;
//     }   

// };
// console.log(info.getAvg());