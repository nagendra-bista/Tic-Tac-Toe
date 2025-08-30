let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");

let msg=document.querySelector("#msg")

let turnO = true; //Accessing player 0

// Now numbering from 0 to 8 for all 9 boxes, and winning pattern is consecutive 3 numbers either vertically, horizontally or diagonally
let winningpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
]; // using 2D arrays, mutiple arrays inside an array

const resetGame=()=>{
    turnO=true;
    enableBoxes(); // to enable boxes to click
    msgContainer.classList.add("hide");

}


boxes.forEach((box)=>{
box.addEventListener("click",()=>{
   if(turnO){ //player O turn true
    box.innerText="O";
    turnO=false;
    box.style.color="red"
   }
   else{
    box.innerText="X";
    box.style.color="blue"
    turnO=true;
   }
   box.disabled=true;

   checkWinner();
}); 
});

const disableBoxes=()=>{ // to disable boxes after getting winner
    for (const box of boxes) {
        box.disabled=true;
    }
}

const enableBoxes=()=>{
    for (const box of boxes) {
     box.disabled=false;   
     box.innerText=""
    }
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulations, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes(); // to not letting inserting value after getting winner
}

const showDraw=()=>{
    msg.innerText="Draw!!!"
}


const checkWinner=()=>{
            

    for (let pattern  of winningpatterns) {
        // console.log(pattern[0],pattern[1], pattern[2]) // prints elements inside each inner arrays.
        // console.log(
        //     boxes[pattern[0]].innerText, 
        //      boxes[pattern[1]].innerText, 
        //      boxes[pattern[2]].innerText); //boxes[pattern[0]].innerText returns the text inside the box at that index.

             // boxes[pattern[0]] gives you the button element at that index. Because later you’ll check if those three boxes contain the same text (O or X).

             let pos1Val= boxes[pattern[0]].innerText; //first value of each inner array.
             let pos2Val= boxes[pattern[1]].innerText;// 2nd value of each inner array
             let pos3Val= boxes[pattern[2]].innerText;// 3rd value of each inner array.

            
             if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
                if(pos1Val==pos2Val && pos2Val==pos3Val){
                    
                    showWinner(pos1Val);
                    
                    return

                     }
             }
    }
  
    
        let isDraw=true;
        for (const box of boxes) {
            if(box.innerText==""){

           
                isDraw=false;
            break;
             }
        }

    if(isDraw){
        showDraw();
        msgContainer.classList.remove("hide");
    }
}




newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);



// Homework: Change the color of O and X
// Leetcode: Find the winner of tic tac toe