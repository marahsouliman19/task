const themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

};





const questionIcon = document.getElementById("question-icon");

const popup = document.getElementById("popup");

const closePopup = document.getElementById("close-popup");



questionIcon.onclick = function() {

    popup.style.display = "flex";

};



closePopup.onclick = function() {

    popup.style.display = "none";

};




window.onclick = function(event) {

    if (event.target === popup) {

        popup.style.display = "none";

    }

};







const scrollTop = document.getElementById("scroll-top");



window.onscroll = function() {

    if (document.documentElement.scrollTop > 300) {

        scrollTop.style.display = "block";

    } else {

        scrollTop.style.display = "none";

    }

};




scrollTop.onclick = function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};