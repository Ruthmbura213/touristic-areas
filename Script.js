const pictures = document.querySelectorAll(".place");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const nextBtn = document.getElementById("next-btn");
const closeBtn = document.getElementById("close-btn");
const topBtn = document.getElementById("top-btn");

let current = 0;

function showPicture(index) {
    current = index;
    const picture = pictures[index];

    lightboxImg.src = picture.src;
    lightboxImg.alt = picture.alt;
    lightboxCaption.textContent = picture.nextElementSibling.textContent;
    lightbox.hidden = false;
}

pictures.forEach(function (picture, index) {
    picture.addEventListener("click", function () {
        showPicture(index);
    });
});

nextBtn.addEventListener("click", function () {
    showPicture((current + 1) % pictures.length);
});

closeBtn.addEventListener("click", function () {
    lightbox.hidden = true;
});

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        lightbox.hidden = true;
    }
});

window.addEventListener("scroll", function () {
    topBtn.hidden = window.scrollY < 300;
});

topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});