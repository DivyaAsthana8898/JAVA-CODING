let secretNumber = Math.floor(Math.random()*100)+1;
let guess;
let attempts = 0;

while(guess != secretNumber){
    guess = Number.parseInt(prompt("guess the number netween 1 to 100"));
    attempts++;

    if(guess > secretNumber){
        console.log("you are too far ");
    }else if(guess < secretNumber){
        console.log("you are too low");

    }else{
        console.log(`congratulations you guessed the number ${secretNumber} in ${attempts} attemps`);
    }
}