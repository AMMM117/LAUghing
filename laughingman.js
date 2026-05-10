const SQUARE_COUNT = 20;
const TIMER_SPEED = 16;
const SPEED = 10;
document.addEventListener('DOMContentLoaded', () => {
    let box = document.querySelector("#box");

    for(let i = 0; i < SQUARE_COUNT; i++){
        let square;
        if(i === 0){
            square = document.createElement('img');
            square.src = "laughing_man.jpg";
            square.alt = "Laughing Man";
            square.addEventListener('click', () => {
                alert("You found the Laughing Man!");
            });
        }
        else{
            square = document.createElement('div');
            square.style.backgroundColor = Color();

            square.addEventListener("mouseover", () => {
                square.style.backgroundColor = Color();
            });}

        square.className = "square";
        box.appendChild(square)}

    Array.from(box.children).forEach((element) => {
        const parent = element.parentElement;
        const maxX = parent.clientWidth - element.clientWidth;
        const maxY = parent.clientHeight - element.clientHeight;
        let dy = SPEED * (Math.random() * 2 - 1);
        let dx = SPEED * (Math.random() * 2 - 1);
        let x = parseInt(element.style.left) || 220;
        let y = parseInt(element.style.top) || 170;

        setInterval(() => {
            if(x <= 0 || x >= maxX){
                dx *= -1;
                if(element.tagName !== "IMG"){
                    element.style.borderColor = Color();}
            }

            if(y <= 0 || y >= maxY){
                dy *= -1;
                if(element.tagName !== "IMG"){
                    element.style.borderColor = Color();}
            }
            x += dx;
            y += dy;
            element.style.left = x + "px";
            element.style.top = y + "px";
        }, TIMER_SPEED);
    });
});
function Color(){
    let g = Math.floor(Math.random() * 256);
    let r = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
