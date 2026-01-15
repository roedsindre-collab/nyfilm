// ===============================
// Smooth scroll for anchor links
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===============================
// Button hover animation
// ===============================
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.05)';
        btn.style.boxShadow = '0 0 20px rgba(255,255,255,0.5)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = '0 0 5px rgba(255,255,255,0.2)';
    });
});

// ===============================
// Fade-in on scroll
// ===============================
const faders = document.querySelectorAll('section');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
    });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// ===============================
// Background container for film-style animation
// ===============================
const bg = document.createElement('div');
bg.id = 'background-animation';
document.body.prepend(bg);

const colors = ['rgba(241,196,15,0.3)','rgba(231,76,60,0.3)','rgba(52,152,219,0.3)','rgba(155,89,182,0.3)'];

// Film-striper
for (let i = 0; i < 30; i++) {
    const stripe = document.createElement('div');
    stripe.classList.add('film-stripe');
    stripe.style.left = Math.random() * 100 + 'vw';
    stripe.style.width = 2 + Math.random()*2 + 'px';
    stripe.style.height = 100 + Math.random()*100 + 'px';
    stripe.style.background = colors[Math.floor(Math.random()*colors.length)];
    stripe.style.position = 'absolute';
    stripe.style.top = '-150px';
    stripe.style.transform = 'skewX(-20deg)';
    stripe.style.animation = `stripeMove ${3 + Math.random()*3}s linear infinite`;
    bg.appendChild(stripe);
}

// Stjerne/partikkel-effekt
for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.style.width = star.style.height = Math.random()*2 + 1 + 'px';
    star.style.background = 'white';
    star.style.position = 'absolute';
    star.style.borderRadius = '50%';
    star.style.left = Math.random()*100 + 'vw';
    star.style.top = Math.random()*100 + 'vh';
    star.style.opacity = Math.random()*0.5;
    star.style.animation = `starTwinkle ${2 + Math.random()*3}s ease-in-out infinite alternate`;
    bg.appendChild(star);
}

// ===============================
// Inject keyframes
// ===============================
const style = document.createElement('style');
style.innerHTML = `
@keyframes stripeMove {
    0% { transform: translateY(-200px) skewX(-20deg); opacity: 0; }
    50% { opacity: 0.3; }
    100% { transform: translateY(100vh) skewX(-20deg); opacity: 0; }
}
@keyframes starTwinkle {
    0% { opacity: 0.1; }
    50% { opacity: 0.5; }
    100% { opacity: 0.1; }
}
`;
document.head.appendChild(style);
// EKSTRA effekt kun på Pilates-siden
if (window.location.href.includes("pilates.html")) {

document.body.addEventListener("click", () => {
    const audio = new Audio("../pirate-laugh.mp3");
    audio.volume = 0.3;
    audio.play();
});

}
