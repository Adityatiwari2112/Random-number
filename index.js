const max = prompt("Enter the max value");
const random = Math.floor(Math.random()* max)+1;
let guess=prompt("guess the number");
while(true){
    if(guess == "quit"){
        break;
    }
    if(guess == random){
        console.log("correct guess");
        break;
    }
    else{
        guess = prompt("wrong guess,Try again");
        console.log("wrong");


    }
}