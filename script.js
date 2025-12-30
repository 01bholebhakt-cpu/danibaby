// Navigation System
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const target = document.getElementById(pageId);
    target.classList.add('active');

    // Scroll to top of content
    window.scrollTo(0, 0);
}

// Particle System for "Glow" effect
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: Math.random() * 1 - 0.5,
            speedY: Math.random() * 1 - 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 72, 153, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
    });
    requestAnimationFrame(drawParticles);
}

// Celebration logic
function celebrate() {
    const btn = document.querySelector('.celebrate');
    btn.innerHTML = "I Love You! ❤️";
    btn.style.backgroundColor = "#9d174d";
    
    // Create simple burst effect
    for(let i=0; i<20; i++) {
        createHeartAt(window.innerWidth/2, window.innerHeight/2);
    }

    setTimeout(() => {
        navigateTo('signature');
    }, 2000);
}

function createHeartAt(x, y) {
    // Logic for floating hearts can be added here
    console.log("Heart created for Dani!");
}

window.addEventListener('resize', initParticles);
initParticles();
drawParticles();
