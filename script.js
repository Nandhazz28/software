const box1 = document.getElementById("section1");
const box2 = document.getElementById("section2");
const box3 = document.getElementById("section3");

function showSelection1() {
    box1.classList.add("active");
    box2.classList.remove("active");
    box3.classList.remove("active");
    
}

function showSelection2() {
    box1.classList.remove("active");
    box2.classList.add("active");
    box3.classList.remove("active");
   
}

function showSelection3() {
    box1.classList.remove("active");
    box2.classList.remove("active");
    box3.classList.add("active");
}

window.onload = function () {
    showSelection1();
}

