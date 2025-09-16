console.log("Personal site script loaded!");

const canvas = document.getElementById('star-background');
const ctx = canvas.getContext('2d');

let stars = [];
const numStars = 300;
const speed = 1;

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            speed: Math.random() * speed + 0.5
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    stars.forEach(star => {
        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
}

function updateStars() {
    stars.forEach(star => {
        star.y += star.speed;
        // If star goes off screen, reset it to the top
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
}

function animate() {
    updateStars();
    drawStars();
    requestAnimationFrame(animate);
}

// Initial setup and event listeners
setCanvasSize();
createStars();
animate();

window.addEventListener('resize', () => {
    setCanvasSize();
    createStars(); // Recreate stars for new dimensions
});