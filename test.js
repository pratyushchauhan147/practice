let input = document.querySelector('input');
let count = 0
let boxes=[]
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function generatePatternedCoordinate(index, asciiCode, screenWidth, screenHeight) {
  // Base frequencies that define the general pattern
  const baseFreqX = 0.1;
  const baseFreqY = 0.13;

  const dynamicFreqX = baseFreqX + (asciiCode % 50) * 0.001;
  const dynamicFreqY = baseFreqY + (asciiCode % 40) * 0.0012;


  const phaseShift = asciiCode / 10.0;
  // --- End of Influence ---


  const rawX = Math.sin(index * dynamicFreqX + phaseShift);
  const rawY = Math.cos(index * dynamicFreqY + phaseShift);


  const normalizedX = (rawX + 1) / 2;
  const normalizedY = (rawY + 1) / 2;


  const finalX = normalizedX * screenWidth;
  const finalY = normalizedY * screenHeight;

  return { x: finalX, y: finalY };
}

input.addEventListener('keyup', function(event) {
    document.body.classList.toggle('dark')
     input.classList.toggle('dark')
     
})
input.addEventListener('keydown', function(event) {
   document.body.classList.toggle('dark')
   if(event.key === 'Backspace' ){
    if(count>0){
        let box = boxes.pop()
        document.querySelector("#boxarea").removeChild(box)
        count--;
     }}
     else {
   count++;
     input.classList.toggle('dark')
     let box = document.createElement('div')
        box.classList.add('box')
        box.style.top = generatePatternedCoordinate(count, event.key.charCodeAt(0), window.innerWidth - 100, window.innerHeight - 100).y + 'px'
        box.style.left = generatePatternedCoordinate(count, event.key.charCodeAt(0), window.innerWidth - 100, window.innerHeight - 100).x + 'px'
        box.style.backgroundColor = `hsl(${getRandomInt(0, 360)}, 100%, 50%)`
        box.style.width = getRandomInt(50, 300) + 'px'
        box.style.height = getRandomInt(50, 300) + 'px'
boxes.push(box)
        document.querySelector("#boxarea").appendChild(box)}

})