
let target_number= Math.round(Math.random()*10);

let text_field=document.getElementById("text_field");
let score=document.getElementById("score");
let high_score=document.getElementById("high_score");
let result_display_board=document.getElementById("result_display_board");
let result_display_board2=document.getElementById("result_display_board2");
let my_number=document.getElementById("my_number");

let btn_again=document.querySelector(".btn-again");
let btn_check=document.querySelector(".btn-check");


btn_again.addEventListener(
    "click",function(){
        target_number= Math.round(Math.random()*10);
        my_number.textContent="❓";
        result_display_board.textContent=`Make your guess!`;
        result_display_board2.textContent="";
        text_field.disabled=false;
        text_field.value='';
        score.textContent=20;
        document.body.style.background = "linear-gradient(145deg, #000d25, #000000)";
    }
)

btn_check.addEventListener(
    "click",function(){
        let number=text_field.value;
        if(number==""){return;}
        if(number==target_number){
            my_number.textContent=target_number;
            result_display_board.textContent=`Hurrah You win!😄`;
            result_display_board2.textContent="";
            if(parseInt(high_score.textContent)<parseInt(score.textContent)){
                high_score.textContent=score.textContent;
            }
            text_field.disabled=true;
            document.body.style.background="linear-gradient(145deg, #1e3c72, #2a5298)";
        }else{

          result_display_board.textContent=`Wrong Guess!☹️`;
          result_display_board2.textContent=`${(number>target_number)?"Too High":"Too Low"}`;
          score.textContent=score.textContent-1;
        }
    }
)


