const board = document.querySelector('.board');
let startBtn=document.querySelector('.btn');
let modal=document.querySelector('.modal')
let startgame=document.querySelector('.startGame')
let Restart=document.querySelector('.gameOver')
let restartbtn=document.querySelector('.restartbtn')
let highScore=document.getElementById('high-Score')
let gamescore=document.getElementById('Score')
let TimeElement=document.getElementById('Time')

console.log(gamescore)





let blockSize = 20;

let score=0;
let time='00-00'
let highscore=localStorage.getItem("highscore") || 0;

highScore.innerText=highscore;


let cols = Math.floor(board.clientWidth / blockSize);
let rows = Math.floor(board.clientHeight / blockSize);


let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
let blocks = [];
let direction = "down"

let intervalid=null;
let timeintervalId=null;




let snacks = [
    {
        x: 1,
        y: 3

    },
   ]



for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div')
        block.classList.add("block")
        board.appendChild(block)
        // block.innerText=(`${row},${col}`)
        blocks[`${row},${col}`] = block;
    }
}



function render() {


let head = null;

    blocks[`${food.x},${food.y}`].classList.add("food")

    

    if (direction === "left") {
        head = { x: snacks[0].x, y: snacks[0].y - 1 };    
    }
    else if(direction==="right"){
        head = { x: snacks[0].x, y: snacks[0].y + 1 };    
    }
    else if(direction==="up"){
        head = { x: snacks[0].x-1, y: snacks[0].y };    
    }
    else if(direction==="down"){
         head = { x: snacks[0].x+1, y: snacks[0].y };    
    }


    if (
        head.x < 0 || head.x >= rows ||
        head.y < 0 || head.y >= cols
    ) {
        modal.style.display='flex'
        startgame.style.display='none'
        Restart.style.display='flex'
        clearInterval(intervalId)
        direction = "";
        return;
    }

    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x},${food.y}`].classList.remove("food");
        food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
        blocks[`${food.x},${food.y}`].classList.add("food");

        snacks.push(head)

        score+=10;
        gamescore.innerText=score;

        if(score>highscore){
           highscore=score;

           localStorage.setItem('highscore',highscore.toString());
        }
    }



    snacks.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill")

    });


    snacks.unshift(head);
    snacks.pop();


    snacks.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill")

    });

}



// intervalId=setInterval(() => {
    
//      render()

// }, 200)

startBtn.addEventListener('click',()=>{
    modal.style.display='none'
    intervalId=setInterval(() => {
     render()
}, 200)
timeintervalId=setInterval(() => {
    let [m,s]=time.split("-").map(Number)

    if(s===59){
        m+=1;
        s=0;
    }
    else{
        s+=1
    }
    time=(`${m}-${s}sec`)
    TimeElement.innerText=time

    
}, 1000);
})

restartbtn.addEventListener('click',gamerestart)

function gamerestart(){
    modal.style.display='none'

    
    clearInterval(intervalId);

    
    snacks = [{ x: 1, y: 3 }];
    direction = "down";

   
    for (let key in blocks) {
        blocks[key].classList.remove("fill");
        blocks[key].classList.remove("food");
    }

    
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

   
    intervalId = setInterval(() => {
        render();
    }, 200);


    score=0;
    time='00-00'

    gamescore.innerText=score;
    TimeElement.innerText=time;
    highScore.innerHTML=highscore
    

    
}



addEventListener("keydown",(event)=>{
    if(event.key==='ArrowUp'){
        direction="up"
    }
    else if(event.key==='ArrowDown'){
        direction='down'
    }
    else if(event.key==='ArrowRight'){
        direction='right'
    }
    else if(event.key==='ArrowLeft'){
        direction='left'
    }

})