let boxes=document.querySelectorAll(".box");
let resetButton=document.getElementsByClassName("reset_button");
let newNode=document.getElementById("winnerText");
for(let box of boxes){
    box.textContent="";
}
let turnX=true;

let winpattrn=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
boxes.forEach(
    (box) =>{
        box.addEventListener("click",()=>{
            if(box.textContent==""){
                if(turnX){box.textContent="X";turnX=!turnX;}
                else{ box.textContent="O";turnX=!turnX;}
            }
            box.disabled=true;
           checkWinner();

        });
            
        
    }
)
resetButton[0].addEventListener("click",()=>{
    turnX=true;
    boxes.forEach(
        (box) =>{
            box.disabled=false;
            box.textContent="";
        }
    )
    newNode.classList.add("hide");
    resetButton[0].innerHTML="Reset Button";
});
function checkWinner(){

    for(let pattrn of winpattrn){
        if(boxes[pattrn[0]].innerText != "" && 
                boxes[pattrn[1]].innerText !="" && boxes[pattrn[2]].innerText!=""){
            if(
            boxes[pattrn[0]].innerText == boxes[pattrn[1]].innerText && 
            boxes[pattrn[1]].innerText == boxes[pattrn[2]].innerText){
                
                boxes.forEach((box)=>{
                    box.disabled=true;
                });
                newNode.innerHTML=`Winer is ${boxes[pattrn[0]].innerText}`;
                newNode.classList.remove("hide");
                resetButton[0].innerHTML="New Game";
            }
        }
    }
}




