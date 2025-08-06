let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msgPara = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#com-score");
const genComputerChoice = () => {
    const options = ["rock","paper","scissors"];
    //computer have to choose from rock paper scissors
    //math naam ki ek class hoti h jiske passs random naam ka ek method hota h
    const randIdx =  Math.floor(Math.random() * 3 )
    return options[randIdx];
}

const drawGame = () => {
    console.log("game is draw.");
    msgPara.innerText = "Game Was Draw.Play Again";
}

const showWinner = (userWin,userChoice,compChoice) => {
if(userWin){
    userScore++;
    userScorePara.innerText=userScore;
    console.log("you Win My Boy")
msgPara.innerText = `You win! ${userChoice} beats ${compChoice}`;
msgPara.style.backgroundColor = "#000505";
}
else{
    compScore++;
    compScorePara.innerText=compScore;
    console.log("You Loose My Boy");
    msgPara.innerText = `you lose! ${compChoice} beats ${userChoice}`;
    msgPara.style.backgroundColor = "#5D5D81";
}
}

const playGame = (userChoice) => {
    console.log("user choice = ",userChoice);
    //generate computer choice -> modular
    const compChoice = genComputerChoice();
    console.log("comp choice= ",compChoice);

    if(userChoice === compChoice){
        //draw game
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
           userWin =  compChoice === "paper" ? false : true;
        }
        else if(userChoice ==="paper") {
            userWin = compChoice === "scissors"?false:true;
        }
        else{
            userWin = compChoice === "rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}


choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
       const userChoice =  choice.getAttribute("id")
     console.log("choice was clicked",userChoice);
     playGame(userChoice);
    });
});