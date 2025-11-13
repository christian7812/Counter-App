const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");
const num = document.getElementById("num");

let count = 0;

decreaseBtn.addEventListener("click", () => {
 count --;
 num.textContent = count;
})

increaseBtn.addEventListener("click", () => {
 count ++;
 num.textContent = count;
})

resetBtn.addEventListener("click", () => {
 count = 0;
 num.textContent = count;
})

document.addEventListener("click", (e) => {
    if(e.key === "+") count++;
    else if(e.key === "-") count--;
    else if(e.key === "r") count = 0;
    num.textContent = count;
})