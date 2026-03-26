const increaseButtonE1 = document.querySelector(".counter_button--increase");
const decreaseButtonE1 = document.querySelector(".counter_button--decrease");
const resetButtonE1 = document.querySelector(".counter_reset-button");
const counter_valueE1  = document.querySelector(".counter_value");
const limitMessage  = document.querySelector(".counter_limit-message");

const maxLimit = 100;
const minLimit = 0;

function updateCounter(newValue){
    // enforce limits
    if(newValue > maxLimit) newValue = maxLimit;
    if(newValue < minLimit) newValue = minLimit;

    counter_valueE1.textContent = newValue;
    if(newValue === maxLimit){
        limitMessage.textContent = "MAX LIMIT 100 reached!";
        counter_valueE1.style.color = "red";
        counter_valueE1.classList.add("flash");
        setTimeout(() => counter_valueE1.classList.remove("flash"), 500);
    } else {
        limitMessage.textContent = "";
        counter_valueE1.style.color = "#333";
    }
}
increaseButtonE1.addEventListener('click', function(){
    let currentValue = +counter_valueE1.textContent;
    updateCounter(currentValue + 1);
});

decreaseButtonE1.addEventListener('click', function(){
    let currentValue = +counter_valueE1.textContent;
    updateCounter(currentValue - 1);
});

resetButtonE1.addEventListener('click', function(){
    updateCounter(0);
});

document.addEventListener('keydown', function(e){
    let currentValue = +counter_valueE1.textContent;
    if(e.key === "ArrowUp" || e.key === "ArrowRight"){
        updateCounter(currentValue + 1);
    } else if(e.key === "ArrowDown" || e.key === "ArrowLeft"){
        updateCounter(currentValue - 1);
    }
});