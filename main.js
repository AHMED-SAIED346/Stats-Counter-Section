let number = document.querySelectorAll(".nums .num");
let section = document.querySelector(".three");
let start = false;

window.onscroll = function () {
    if (this.scrollY >= section.offsetTop) {
        if (!start) {
            number.forEach((num) => StartCount(num));
        }
        start = true; 
    }
};

function StartCount(el) {
    let goal = el.dataset.goal;
    let count = setInterval(() => {
        el.textContent++;
        if (el.textContent == goal) {
            clearInterval(count);
        }
    },2000/goal);
}
