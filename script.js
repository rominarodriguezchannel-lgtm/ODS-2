let index = 0;

function showSlide() {
    const slides = document.getElementById("slides");
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    const slides = document.getElementById("slides");
    index = (index + 1) % slides.children.length;
    showSlide();
}

function prevSlide() {
    const slides = document.getElementById("slides");
    index = (index - 1 + slides.children.length) % slides.children.length;
    showSlide();
}

// Automático
setInterval(nextSlide, 4000);