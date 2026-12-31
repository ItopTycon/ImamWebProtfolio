const phrases = ["Imamul Islam Imam"];
const typingElement = document.getElementById("typing");

let currentPhrase = 0;
let charIndex = 0;
let direction = 1; // 1 = typing, -1 = erasing
let speed = 100; // milliseconds per character

function smoothTyping() {
    const currentText = phrases[currentPhrase];

    charIndex += direction;

    typingElement.textContent = currentText.substring(0, charIndex);

    if (direction === -1 && charIndex === 0) {
        // Move to next phrase
        direction = 1;
        currentPhrase = (currentPhrase + 1) % phrases.length;
        setTimeout(() => requestAnimationFrame(smoothTyping), 500);
        return;
    }

    setTimeout(() => requestAnimationFrame(smoothTyping), speed);
}

// Start typing on page load
document.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(smoothTyping);
});

document.getElementById("1home1").addEventListener("click", function(event) {
    event.preventDefault(); //reload) if it not reload that will not work
    document.querySelector(".home").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("1about1").addEventListener("click", function(event) {
    event.preventDefault(); 
    document.querySelector(".about").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("1profession1").addEventListener("click", function(event) {
    event.preventDefault(); 
    document.querySelector(".profession").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("1skills1").addEventListener("click", function(event) {
    event.preventDefault(); 
    document.querySelector(".skills_sec").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("1experience1").addEventListener("click", function(event) {
    event.preventDefault(); 
    document.querySelector(".experience").scrollIntoView({ behavior: "smooth" });
});

// document.getElementById("1skills1").addEventListener("click", function(event) {
//     event.preventDefault(); 
//     document.querySelector(".skills_Imam").scrollIntoView({ behavior: "smooth" });
// });

const navbar = document.querySelector('.headbar1');

window.addEventListener('scroll', () => {
    if (window.scrollY > 900) {   // adjust scroll point
        navbar.classList.add('light-bg');
    } else {
        navbar.classList.remove('light-bg');
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const experienceSection = document.querySelector(".experience");
    const jobs = document.querySelectorAll(".firstjob, .secondjob, .thirdjob");
    let shown = false;

    // Initially hide jobs
    jobs.forEach(job => {
        job.style.opacity = 0;
        job.style.transform = "translateY(60px)";
        job.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    // Function to check if element is in viewport
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight - 100; // trigger 100px before fully visible
    }

    // On scroll, reveal jobs
    function revealJobsOnScroll() {
        if (!shown && isInViewport(experienceSection)) {
            shown = true;
            jobs.forEach((job, index) => {
                setTimeout(() => {
                    job.style.opacity = 1;
                    job.style.transform = "translateY(0)";
                }, index * 500); // stagger animation
            });
            window.removeEventListener("scroll", revealJobsOnScroll);
        }
    }

    window.addEventListener("scroll", revealJobsOnScroll);
    // Also trigger on load in case section already in view
    revealJobsOnScroll();
});


