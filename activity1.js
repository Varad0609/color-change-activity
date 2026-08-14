let btn = document.querySelector("button");
btn.classList.add("btn");

let h3 = document.querySelector("h3");
let div = document.querySelector("div");


btn.addEventListener("click",function(){
    let randomColor = getRandomColor();
    h3.innerText = randomColor;
    div.style.backgroundColor = randomColor;
    div.style.borderRadius = "20px";

    
});

function getRandomColor(){
    let red = Math.floor(Math.random()*256);
    let green = Math.floor(Math.random()*256);
    let blue = Math.floor(Math.random()*256);

    return `rgb(${red},${green},${blue})`;

}

