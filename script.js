let indexButton = document.getElementById("index-intro");
let introButton = document.getElementById("intro-environment");
let enviButton = document.getElementById("environment-aiimpact");
let aiButton = document.getElementById("aiimpact-legislation");

// Button hover effects and navigation
if (indexButton) {
    indexButton.onclick = function() {
        window.location.href = "introduction.html";
    };
    indexButton.style.transition = "transform 0.2s ease";

    indexButton.addEventListener('mouseover', () => {
        indexButton.style.transform = "scale(1.12)";
    });

    indexButton.addEventListener('mouseout', () => {
        indexButton.style.transform = "scale(1)";
    });
}

if (introButton) {
    introButton.onclick = function() {
        window.location.href = "environment.html";
    };
    introButton.style.transition = "transform 0.2s ease";

    introButton.addEventListener('mouseover', () => {
        introButton.style.transform = "scale(1.12)";
    });

    introButton.addEventListener('mouseout', () => {
        introButton.style.transform = "scale(1)";
    });
}

if (enviButton) {
    enviButton.onclick = function() {
        window.location.href = "ai_impact.html";
    };
    enviButton.style.transition = "transform 0.3s ease";

    enviButton.addEventListener('mouseover', () => {
        enviButton.style.transform = "scale(1.12)";
    });

    enviButton.addEventListener('mouseout', () => {
        enviButton.style.transform = "scale(1)";
    });
}

if (aiButton) {
    aiButton.onclick = function() {
        window.location.href = "legislation.html";
    };

    aiButton.style.transition = "transform 0.2s ease";

    aiButton.addEventListener('mouseover', () => {
        aiButton.style.transform = "scale(1.12)";
    });

    aiButton.addEventListener('mouseout', () => {
        aiButton.style.transform = "scale(1)";
    });
}
const appearOptions = {
    threshold: 1
};
// Text fade-in effect while scrolling page
let fadeInElements = document.querySelectorAll('.fade-in');
const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return
        } else {
            entry.target.classList.add('appear');
            appearOneScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

fadeInElements.forEach(fadeInElement => {
    appearOnScroll.observe(fadeInElement);
});
