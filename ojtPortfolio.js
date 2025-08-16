
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Prevent button hover from triggering twice
        if (e.target.classList.contains('view-btn')) {
            const link = card.getAttribute('data-link');
            if (link) {
                window.open(link, '_blank');
            }
        }
    });
});



document.getElementById('dark').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});

document.getElementById('dark').addEventListener('click', function() {
    document.querySelector('.footer').classList.toggle('dark-mode');
});


document.getElementById("contact").addEventListener("click", function() {
    document.querySelector("footer").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("my-home").addEventListener("click", function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.getElementById("my-about").addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(".about-me").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("my-projects").addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(".projects-container").scrollIntoView({
        behavior: "smooth"
    });
});