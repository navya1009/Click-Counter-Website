let count = 0;

const countDisplay = document.getElementById("counter");
const clickBtn = document.getElementById("clickbtn");
const resetBtn = document.getElementById("resetbtn");

clickBtn.addEventListener("click", function(){
    count++;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function(){
    count = 0;
    countDisplay.textContent = count;
});