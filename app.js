let gameSeq=[];
let userSeq=[];

let started = false;
let level = 0;
let h2  = document.querySelector("h2");
let btns=["yellow","red","purple","green"];
let highest =0;

let highestDisplay = document.getElementById("highest-score");


document.addEventListener("keypress",function(){
    if (started == false){
    console.log("Game started");
        started = true;
        levelUp();

}

});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

function levelUp(){
    userSeq=[];//allows the user to add every element from start 
    level++;
       h2.innerText = `Level ${level}`; // THIS IS TO UPDATE THE LEVEL 

       //random button choose
let randomIdx = Math.floor(Math.random()*3);
    let randColor = btns[randomIdx];
    let randBtn= document.querySelector(`.${randColor}`)
//    console.log(randomIdx);
//    console.log(randBtn);
//    console.log(randColor);
gameSeq.push(randColor);
console.log(gameSeq);
    gameFlash(randBtn);

}
function highestScore(){
    if(level>highest){
        highest = level ;
       
    }
    highestDisplay.innerText = `Highest Score: ${highest}`;
    return highest;


}
function checkAns(idx) {


if(userSeq[idx]===gameSeq[idx]){
    console.log("sameValue");
    if(userSeq.length == gameSeq.length){
        setTimeout(levelUp,1000);
        
    }
}else{
    let best = highestScore();
    h2.innerHTML =`Game over! Your score was <b>${level}</b><br> Press any key to start`;
    reset();
}
}




function btnPress () {
    console.log(this);
    let btn = this;
    userFlash(btn);

userColor = btn.getAttribute("id");
console.log(userColor);
userSeq.push(userColor);
checkAns(userSeq.length-1);

}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started =false;
    gameSeq = [];
    userSeq=[];
    level = 0;
}
