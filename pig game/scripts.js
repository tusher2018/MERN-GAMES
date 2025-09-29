let newGame=document.querySelector("#new_game");
let dice=document.querySelector("#dice");
let rollDice=document.querySelector("#roll_dice");
let holdDice=document.querySelector("#hold_value");
let player_1_current=document.querySelector("#player_1_current");
let player_2_current=document.querySelector("#player_2_current");
let player_1_total=document.querySelector("#player_1_total");
let player_2_total=document.querySelector("#player_2_total");
let dialog_box=document.querySelector("#dialog_box");
let overlay=document.querySelector(".overlay");
let start_game=document.querySelector("#start_game");
let default_game=document.querySelector("#default_game");
let winning_points_text_field=document.querySelector("#winning_points");
let alertBox = document.querySelector('.alert-box');
let closeAlertButton = document.querySelector('#close-alert');
let result = document.querySelector('#result');

const initialColor="rgba(208, 255, 0, 0.15)";
const activeColor="rgba(255, 146, 146, 0.911)";
isPlayer1=true;
player_1_total.parentElement.style.background=activeColor;
const default_target=100;
let target;


rollDice.addEventListener(
    "click",function(){
        let point=(Math.floor(Math.random()*6))+1;
        console.log(point);
        if(point==1){
            dice.innerHTML="•";
            if(isPlayer1){
                player_1_total.parentElement.style.background=initialColor;
                player_2_total.parentElement.style.background=activeColor;
            }else{
                player_1_total.parentElement.style.background=activeColor;
                player_2_total.parentElement.style.background=initialColor;
            }
            isPlayer1?player_1_current.innerHTML=0:
            player_2_current.innerHTML=0;
            isPlayer1=!isPlayer1;
            return;
        }else  if(point==2){
            dice.innerHTML="•  •";
        }else  if(point==3){
            dice.innerHTML="• • •";
        }else  if(point==4){
            dice.innerHTML="•   •<br>•   •";
        }else  if(point==5){
            dice.innerHTML="• • •<br>•  •";
        }else{
            dice.innerHTML="• • •<br>• • •";
        }

    
        isPlayer1?player_1_current.innerHTML=parseInt(player_1_current.textContent)+point:
            player_2_current.innerHTML=parseInt(player_2_current.textContent)+point;
    }
)







holdDice.addEventListener(
    "click",
    function(){
        (isPlayer1)?player_1_total.innerHTML=parseInt(player_1_total.textContent)+parseInt(player_1_current.textContent):
        player_2_total.innerHTML=parseInt(player_2_total.textContent)+parseInt(player_2_current.textContent);

        if(parseInt(player_1_total.textContent)>target){
            result.classList.remove("hidden");
            result.innerHTML="Player 1 Won";
            console.log("Player 1",parseInt(player_1_total.textContent), target);
            rollDice.disabled=true;            
            holdDice.disabled=true;
            
        }
        if(parseInt(player_2_total.textContent)>target){
            result.classList.remove("hidden");
            result.innerHTML="Player 2 Won";
            console.log("Player 2",parseInt(player_2_total.textContent), target);
            rollDice.disabled=true;
            holdDice.disabled=true;
        }


        if(isPlayer1){
            player_1_total.parentElement.style.background=initialColor;
            player_2_total.parentElement.style.background=activeColor;
        }else{
            player_1_total.parentElement.style.background=activeColor;
            player_2_total.parentElement.style.background=initialColor;
        }

        isPlayer1?player_1_current.innerHTML=0:
        player_2_current.innerHTML=0;
        isPlayer1=!isPlayer1;
    }
)


closeAlertButton.addEventListener('click', function(){
    alertBox.style.display = 'none';
});
start_game.addEventListener(
    "click",function(){
        result.classList.add("hidden");
        rollDice.disabled=false;
        holdDice.disabled=false;
        player_1_current.innerHTML=0;
        player_2_current.innerHTML=0
        player_1_total.innerHTML=0;
        player_2_total.innerHTML=0;
        isPlayer1=true;
        if(winning_points_text_field.value!=""){
            target=parseInt(winning_points_text_field.value);
            dialog_box.classList.add("hidden");
            overlay.classList.add("hidden");
        }else{
            alertBox.style.display = 'block';
        }

    }
)
default_game.addEventListener(
    "click",function(){
        target=default_target;
        dialog_box.classList.add("hidden");
        overlay.classList.add("hidden");
        alertBox.style.display = 'none';
    }
)






newGame.addEventListener(
    "click",function(){
        dialog_box.classList.remove("hidden");
        overlay.classList.remove("hidden");
    }
)





