let user_score=0;
let comp_score=0;

let choices=document.querySelectorAll(".choice");
let user_score_board=document.querySelector("#user_score");
let comp_score_board=document.getElementById("comp_score");
let msg=document.getElementById("msg");


choices.forEach(function(choice){
    choice.addEventListener("click",()=>{
        const user_choice_id=choice.children[0].getAttribute("id");
     
        let result=playGame(user_choice_id);
        
        if(result[1]!==undefined){
            if(result[1]==true){
                user_score+=1;
                user_score_board.textContent=user_score;
            }else{
                comp_score+=1;
                comp_score_board.textContent=comp_score;
          
            }
        }
        msg.textContent=result[0];
    });
})

function playGame(userChoice){
    let compChoice=genarateComputerChoices();
    if(userChoice===compChoice){
        return ["Draw Game",undefined];
    }else{
        
        let user_win=true;
        if(userChoice==="rock"){
            user_win= compChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            user_win=compChoice==="rock"?true:false;
        }else if(userChoice==="scissors"){
            user_win= compChoice==="rock"?false:true;
        }
    
        if(userChoice==="rock"){
            return [compChoice==="paper"?"Paper Bits Rock":"Rock Bits Scissors",user_win];
        }else if(userChoice==="paper"){
            return [compChoice==="rock"?"Paper Bits Rock":"Scissors Bits Paper",user_win];
        }else if(userChoice==="scissors"){
            return [compChoice==="rock"?"Rock Bits Scissors":"Scissors Bits Paper",user_win];
        }
        
    }
}

function genarateComputerChoices(){
    const options=["rock","paper","scissors"];
    const index=Math.floor(Math.random()*3);
    return options[index];
}