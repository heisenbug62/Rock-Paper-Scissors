let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

let message = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-Score");


// click handling
choices.forEach((gets) => {

    gets.addEventListener("click", () => {

        const userChoice = gets.getAttribute("id");

        playGame(userChoice);

    });

});


// computer choice
function compChoice()
{
    const options = ["rock", "paper", "scissors"];

    let idx = Math.floor(Math.random() * 3);

    return options[idx];
}



// main game logic
function playGame(userChoice)
{
    let compchoice = compChoice();


    // DRAW
    if(compchoice === userChoice)
    {
        message.textContent = "It's a Draw!";
        return;
    }



    // USER WIN
    if(
        (userChoice === "rock" && compchoice === "scissors") ||
        (userChoice === "paper" && compchoice === "rock") ||
        (userChoice === "scissors" && compchoice === "paper")
    )
    {

        userScore++;

        userScorePara.textContent = `User : ${userScore}`;

        message.textContent = `You Win. ${userChoice} beats ${compchoice}`;
    }



    // COMPUTER WIN
    else
    {

        compScore++;

        compScorePara.textContent = `Computer : ${compScore}`;

        message.textContent = `You Lose. ${compchoice} beats ${userChoice}`;

    }

}
