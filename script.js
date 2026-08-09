const movable = document.querySelector("#movable");

let x = 100;
let y = 100;

const speed = 20;


document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp")  {
        y-= speed;
    }

    if (event.key === "ArrowDown") {
        y += speed;
    }

    if (event.key === "ArrowLeft") {
        x -= speed;
    }

    if (event.key === "ArrowRight") {
        x += speed;
    }




    const maxX = window.innerWidth - movable.offsetWidth;
    const maxY = window.innerHeight - movable.offsetHeight;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));


    movable.style.left = x + "px";
    movable.style.top = y + "px";
});




document.addEventListener("click", (event) => {

    x = event.clientX - movable.offsetWidth / 2;
    y = event.clientY - movable.offsetHeight / 2;



    const maxX = window.innerWidth - movable.offsetWidth;
    const maxY = window.innerHeight - movable.offsetHeight

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));


    movable.style.left = x + "px";
    movable.style.top = y + "px";
});