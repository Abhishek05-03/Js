let max = prompt("Enter the maximum number for the guessing game:");

let rand = Math.floor(Math.random() * max) + 1;

let guess = prompt("Enter your guess (or type 'quit' to exit):");   
while (true){
    if(guess == "quit"){
        console.log("You Are quit the game ");
        break;
    } else if (guess == rand ){
        console.log("congrats!! you are Right random number is " , rand );
        break;
    } else if(guess < rand){
        guess = prompt("Too low! Try again.");
    } else {
        guess = prompt("Too high! Try again.");
        
    }

}