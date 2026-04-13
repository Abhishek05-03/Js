// let n = Number(prompt("Enetr A number u want to wrte A table : "))
// let i ;
// for(i = 1 ; i<=10; i++){
//     console.log(i*n)
    
// }

// const favMovie = "Atonment";
// let guess = prompt("Enetr A movie name");

// while((guess != favMovie) &&(guess != "quit") ){
//     guess = prompt("wrong Guess")
// }
// if(guess == favMovie){
//     console.log("congrat!!!");
// } else{
//      console.log("Better luck next time")
// }

// let heros = [["Ironman", "Spiderman", "Batman", "Superman"], ["Wonder Woman", "Black Widow", "Carol Danvers"]];
// for(let i = 0; i<heros.length; i++){
//     console.log(heros[i] , heros[i].length) 
//     for(let j = 0; j<heros[i].length; j++){
//         console.log(heros[i][j])
//     }
//}   

// to do liist
let todoList = ["Buy Groceries", "Go to Gym", "Pay Bills", "Call Mom"];
let req = prompt("What do you want to do ?");

while(true){
    if(req == "quit"){
        console.log("Good bye!!!")
        break;
    } else if(req == "add"){
        let newTask = prompt("Enter A new task");
        todoList.push(newTask);
        console.log(`${newTask} added to the list`)
    }
        else if(req == "list"){
            console.log("**********")
            for(let i = 0; i<todoList.length; i++){
                console.log(`${i} : ${todoList[i]}`)
            }
            console.log("**********")
            
        } else if(req == "delete"){
            let index = Number(prompt("Enter the index of the task to delete"));
            if(index >= 0 && index < todoList.length){
                let deletedTask = todoList.splice(index, 1);
                console.log(`${deletedTask} removed from the list`)
            } else {
                console.log("Invalid index")
            }
        } else {
            console.log("Unknown command")
        }
    req = prompt("What do you want to do ?")        
    }