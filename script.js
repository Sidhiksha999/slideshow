let images = document.querySelectorAll(".slider img");
let current = 0;

setInterval(() => {
    images[current].style.opacity = "0";

    current++;

    if (current >= images.length) {
        current = 0;
    }

    images[current].style.opacity = "1";
}, 2000);