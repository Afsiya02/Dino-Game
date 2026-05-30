const dino = document.querySelector('.dino');
const cactus = document.querySelector('.cactus');
const scoreText = document.querySelector('.score');
const gameOver = document.querySelector('.game-over');

let score = 0;
let playing = true;

function jump(){

    if(!dino.classList.contains('jump')){

        dino.classList.add('jump');

        setTimeout(()=>{
            dino.classList.remove('jump');
        },600);
    }
}

document.addEventListener('keydown',(e)=>{

    if(e.code === 'Space'){

        if(playing){
            jump();
        }else{
            restartGame();
        }

    }

});

setInterval(()=>{

    if(playing){
        score++;
        scoreText.innerText = score;
    }

},100);

setInterval(()=>{

    let dinoBottom =
    parseInt(window.getComputedStyle(dino).getPropertyValue('bottom'));

    let cactusLeft =
    cactus.getBoundingClientRect().left -
    document.querySelector('.game').getBoundingClientRect().left;

    if(
        cactusLeft > 30 &&
        cactusLeft < 90 &&
        dinoBottom < 45
    ){

        playing = false;

        cactus.style.animationPlayState = 'paused';

        gameOver.style.display = 'block';
    }

},20);

function restartGame(){

    score = 0;
    playing = true;

    scoreText.innerText = "0";

    gameOver.style.display = 'none';

    cactus.style.animation = 'none';
    cactus.offsetHeight;
    cactus.style.animation = 'move 2s linear infinite';

}
