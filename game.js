let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#user");
const compScorepara=document.querySelector("#computer");
const gencompChoice=()=>{
    //rock,paper,scisoor
    const option=["rock","paper","scissor"];
    const randomind=Math.floor(Math.random()*3);
    return option[randomind];
}
const drawgame=()=>{
    console.log("game was draw");
    msg.innerText="game was draw,play again";
    msg.style.backgroundColor="black";
}
const showWinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userScore++;
        userScorepara.innerText=userScore;
        console.log("you win");
        msg.innerText=`You Win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorepara.innerText=compScore;
        console.log("you lose");
        msg.innerText=`You lose! your ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
    }

}
const playgame=(userchoice)=>{
    //generate computer choice ->modular way of programming
    const compchoice=gencompChoice();
    console.log("computer choice=",compchoice);
    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userwin ==="rock"){
           userwin= compchoice==="paper" ? false:true
        }
        else if(userchoice==="paper"){
            userwin=compchoice==="scissor"?false:true;
        }
        else{
            userwin=compchoice==="rock"?false:true;
        }
        showWinner(userwin,userchoice,compchoice);
    }

}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        console.log("choice was clicked",userchoice);
        playgame(userchoice);
    });
});