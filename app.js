let userPoints = 0;
let compPoints = 0;
const userscore = document.querySelector("#user-score");
const compscore = document.querySelector("#comp-score");
const choices = document.querySelectorAll(".choice");
const message = document.querySelector("#msg");
const drawGame=()=>{ 
      message.innerText = "Game was Draw.play Again";    
       message.style.backgroundColor = "#081b31"; 
}

const genCompChoice=()=>{
    //rock,paper,scissors
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}

const showWinner=(userWin,userchoice,compchoice)=>{
    if(userWin===true){
        userPoints++;
        userscore.innerText=userPoints;
        message.innerText = `You Win! ${userchoice} beats ${compchoice}`;
        message.style.backgroundColor = "green";
    }
    else{
        compPoints++;
        compscore.innerText=compPoints;
        message.innerText = `You Lose ${compchoice} beats your ${userchoice}`;
         message.style.backgroundColor = "red";
    }

}
function playGame(userChoice){
    //console.log('choice is clicked = ',userChoice);
   //generate computer choice
    const compChoice = genCompChoice();
    //console.log('choice is clicked = ',compChoice);
    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice==="rock"){
            //comp can choose scissors,paper;
            userWin=(compChoice==="paper")?false:true;
        }
        else if(userChoice==="scissors"){
            //comp can choose rock,paper
            userWin=(compChoice==="rock")?false:true;
        }
        else{
            //user can choose paper
            //comp can choose rock,scissors
             userWin = (compChoice==="scissors")?false:true;
        }
        showWinner(userWin,userChoice,compChoice);    
    }


}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userId = choice.getAttribute("id");
        playGame(userId);
    });
});