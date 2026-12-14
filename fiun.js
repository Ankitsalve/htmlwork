const btn = document.getElementById('btn');
const backgroundColors = ['#fbf310', 'pink', 'lightblue'];
let backgroundIndex = 0;

function changeBackground() {
    backgroundIndex = (backgroundIndex + 1) % backgroundColors.length;
    document.body.style.backgroundColor = backgroundColors[backgroundIndex];
}

btn.addEventListener('mouseover', () => {
    btn.style.backgroundColor = 'blue';
}       )
btn.addEventListener('mouseout', () => {
    btn.style.backgroundColor = 'red';
} ) 
btn.addEventListener('click', changeBackground);

