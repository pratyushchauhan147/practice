let startBtn = document.querySelector('.start-btn');
let timer = document.querySelector('.timer');
let score = document.querySelector('.score');
let target = document.querySelector('.target');
let initial = document.querySelector('.initial');
let decTime = document.querySelector('#dec-sec');
let incTime = document.querySelector('#inc-sec');
let initialTime = document.querySelector('#initial-time');
let gameover = document.querySelector('.gameover');

let scoreCount = 0;
let timeLeft = 10;
let isgameOn = false;

initialTime.textContent = `${timeLeft}s`;
startBtn.addEventListener('click', () => {
    isgameOn = true;
    //startBtn.hidden = true;
    initial.style.display = 'none';
    target.hidden = false;
    gameover.hidden = true;
    let interval =setInterval(() => {
        if (timeLeft >= 0) {
            timeLeft--;
            timer.textContent = `Time: ${timeLeft}s`;
        }  
        if (timeLeft === 0) {
        initial.hidden = false;
        target.hidden = true;
        gameover.hidden = false;
        //startBtn.hidden = false;
        initial.style.display = 'block';
        isgameOn = false;
        timeLeft=initialTime.textContent.slice(0, -1);
        score.textContent = `Score: ${scoreCount}`;
        timer.textContent = `Time: 00`;
        gameover.textContent = `Game Over! Your final score is ${scoreCount}`;
        scoreCount = 0;
        clearInterval(interval);
    }
    }, 1000);
    
});

target.addEventListener('click', () => {
    if (isgameOn) {
        scoreCount++;
        score.textContent = `Score: ${scoreCount}`;
        let x = Math.floor(Math.random() * (window.innerWidth - target.clientWidth));
        let y = Math.floor(Math.random() * (window.innerHeight - target.clientHeight));
        target.style.top = `${y}px`;
        target.style.left = `${x}px`;
    }
});

decTime.addEventListener('click', () => {
    if (timeLeft > 5) {
        timeLeft -= 5;
        initialTime.textContent = `${timeLeft}s`;
    }
});
incTime.addEventListener('click', () => {
    timeLeft += 5;
    initialTime.textContent = `${timeLeft}s`;
}); 