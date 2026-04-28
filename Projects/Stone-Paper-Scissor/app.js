let userScore=0;
let compScore=0;

const choices = document.querySelectorAll(".choice");

const genComputerChoice = () =>{
    const options = ["rock","paper","scissors"];
    const randomIdx = Math.floor(Math.random() * 3) //it will give random whole no btwn 0-3 
    return options[randomIdx];
}

const drawGame  = () => {
    console.log("game was draw.")
}

const playGame= (userChoice) => {
    console.log("user choice = ",userChoice);
    //geneate computer choice -> modular
    const compChoice = genComputerChoice();
    console.log("computer choice = ",compChoice);

    if(userChoice === compChoice)
    {
        //draw game
        drawGame();
    }
    else
    {
        let userWin = true;
        if(userChoice === "rock")
        {
            userWin = compChoice === "paper" ? 
        }
    }
}

choices.forEach((choice) =>{
    console.log(choice);
     choice.addEventListener("click",() =>{
        const userChoice= choice.getAttribute("id");
        console.log("choices was clicked : ",userChoice);
        playGame(userChoice);
     })
});