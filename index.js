
//animation on-off button//
let animatedContainer=document.querySelector(".carousel3d__stage");
let animatedItems=document.querySelectorAll(".carousel3d__item")
let checkBtn=document.getElementById("check-btn");
let nextBtn=document.getElementById("next-btn");
let prevBtn=document.getElementById("prev-btn");
let animationStatus=document.getElementById("animation-status");
let nextText=document.getElementById("next-text")
let prevText=document.getElementById("prev-text")
checkBtn.addEventListener("change", () => {

  if (checkBtn.checked) {
    animatedContainer.style.animation = "none";
    nextBtn.hidden = false;
    prevBtn.hidden = false;
    nextText.hidden = false;
    prevText.hidden = false;
    animationStatus.textContent="Animation OFF"
    animationStatus.style.color="black"
  } else {       
    animatedContainer.style.animation = "spin 40s linear infinite"; 
    nextBtn.hidden = true;
    prevBtn.hidden = true;
    nextText.hidden = true;
    prevText.hidden = true;
    animationStatus.textContent="Animation ON"
    animationStatus.style.color="aqua"
  }

});



//next-previous button//

let rotation = 0;
const totalItems = animatedItems.length;
const step = 360 / 10;

function stopAutoSpin() {
  animatedContainer.style.animation = "none";
}

nextBtn.addEventListener("click", () => {
  stopAutoSpin();
  rotation -= step;
  animatedContainer.style.transform = `rotateY(${rotation}deg)`;
});

prevBtn.addEventListener("click", () => {
  stopAutoSpin();
  rotation += step;
  animatedContainer.style.transform = `rotateY(${rotation}deg)`;
});