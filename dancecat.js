let title = document.querySelector('.title');
let body = document.querySelector('body');
let cat = document.querySelector('#cat');
let audio = document.querySelector('#audio');
let counter = document.querySelector('#counter');
let timer = document.querySelector('#timer');
let avgs = document.querySelector('#avgs');

let texts = {" Catch the Cat if U think You are ugly": "But You are Not Beeeeesh! 😈", "Catch the Cat and I will never Disturb You": "Thats not Gonna happen  😈", "Catch the Cat if U can": "You can't 😈","Catch this cat and She will Love You":"But as a Friend"};
let score =0;
let time = 0
console.dir(title);
let red = 0;
let blue = 0;
let green = 0;
let isTimerRunning = false;

function changeColor()
{
    red = (red+5)%255+50;
    blue = (blue+3)%255;
    green =( green+7)%255;
    title.setAttribute('style', `color:rgb(${red}, ${green},${blue}); `);
    counter.setAttribute('style', `color:rgb(${green}, ${blue},${red}); `);
    body.setAttribute('style', `background:rgb(${blue}, ${red},${green}); `);
}
setInterval(changeColor, 50);


cat.addEventListener('mouseover', () => {
    title.textContent = " Just Good😤!!!!  She is the Best Bud . Beeeeeeeesh!!! 😈";
    if (!isTimerRunning) {
        isTimerRunning = true;
        setInterval(() => {
        time++;
        //if(time%2  === 0 )
        //    document.body.style.cursor='pointer';
        //else
        //     document.body.style.cursor='none';
        timer.textContent = `Time: ${time}s`;
        avgs.textContent = `Avg: ${(score/time).toFixed(2)}click/s`;
    }, 1000);
    }
    audio.play();
    
    
    let x = Math.floor(Math.random() * (window.innerWidth - cat.clientWidth));
    let y = Math.floor(Math.random() * (window.innerHeight - cat.clientHeight));
    counter.textContent = `Score: ${++score}`;
    cat.style.top = `${y}px`;
    cat.style.left = `${x}px`;
});
