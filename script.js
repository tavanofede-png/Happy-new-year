// Create stars background
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 100;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

// Create firework
function createFirework(x, y) {
    const fireworksContainer = document.querySelector('.fireworks-container');
    
    // Create realistic firework stick (cañita voladora)
    const fireworkStick = document.createElement('div');
    fireworkStick.className = 'firework-stick';
    fireworkStick.style.left = x + 'px';
    fireworkStick.style.bottom = '0px';
    fireworksContainer.appendChild(fireworkStick);
    
    // Create trail effect
    const trail = document.createElement('div');
    trail.className = 'firework-trail';
    trail.style.left = x + 'px';
    trail.style.bottom = '0px';
    fireworksContainer.appendChild(trail);
    
    // Launch firework upward with trail
    setTimeout(() => {
        fireworkStick.style.transition = 'all 1.5s ease-out';
        fireworkStick.style.transform = 'translateY(-80vh)';
        fireworkStick.style.opacity = '1';
        
        trail.style.transition = 'all 1.5s ease-out';
        trail.style.transform = 'translateY(-80vh)';
        trail.style.opacity = '0.8';
        
        // Create explosion at the top
        setTimeout(() => {
            createExplosion(x, y);
            fireworkStick.remove();
            trail.remove();
        }, 1500);
    }, 100);
}

// Create explosion effect
function createExplosion(x, y) {
    const fireworksContainer = document.querySelector('.fireworks-container');
    const particleCount = 30;
    const colors = ['#FFD700', '#FFA500', '#FF6347', '#FF69B4', '#00CED1', '#32CD32'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.transform = `translate(${vx}px, ${vy}px)`;
        
        fireworksContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Create confetti
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#FFD700', '#FFA500', '#FF6347', '#FF69B4', '#00CED1', '#32CD32', '#FF1493', '#00FF00'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            // Random shapes
            const shapes = ['square', 'circle', 'triangle'];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            
            if (shape === 'circle') {
                confetti.style.borderRadius = '50%';
            } else if (shape === 'triangle') {
                confetti.style.width = '0';
                confetti.style.height = '0';
                confetti.style.borderLeft = '5px solid transparent';
                confetti.style.borderRight = '5px solid transparent';
                confetti.style.borderBottom = `10px solid ${confetti.style.background}`;
                confetti.style.background = 'transparent';
            }
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 50);
    }
}

// Massive celebration
function createMassiveCelebration() {
    // Create multiple fireworks
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = 100 + Math.random() * 200;
            createFirework(x, y);
        }, i * 200);
    }
    
    // Create confetti
    createConfetti();
    
    // Add screen shake effect
    document.body.style.animation = 'shake 0.5s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Celebrate button functionality
document.getElementById('celebrateBtn').addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    createMassiveCelebration();
});

// Auto fireworks on page load
function startAutoFireworks() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const x = Math.random() * window.innerWidth;
            const y = 100 + Math.random() * 200;
            createFirework(x, y);
        }
    }, 3000);
}

// Mouse interaction - create firework on click
document.addEventListener('click', function(e) {
    // Don't trigger on button click
    if (e.target.id !== 'celebrateBtn' && !e.target.closest('.celebrate-btn')) {
        createFirework(e.clientX, e.clientY);
        createConfetti();
    }
});

// Keyboard interaction
document.addEventListener('keypress', function(e) {
    if (e.key === ' ' || e.key === 'Enter') {
        createMassiveCelebration();
    }
});

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    
    // Start auto fireworks after a delay
    setTimeout(startAutoFireworks, 2000);
    
    // Initial celebration
    setTimeout(() => {
        createMassiveCelebration();
    }, 1000);
});

// Add some floating emojis dynamically
function addFloatingEmoji() {
    const container = document.querySelector('.floating-emojis');
    const emojis = ['🎆', '🎇', '✨', '🥂', '🎊', '🎉', '🍾', '💫', '🌟', '⭐'];
    
    setInterval(() => {
        if (Math.random() > 0.8) {
            const emoji = document.createElement('div');
            emoji.className = 'emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.animationDuration = (Math.random() * 4 + 4) + 's';
            emoji.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
            
            container.appendChild(emoji);
            
            setTimeout(() => {
                emoji.remove();
            }, 8000);
        }
    }, 2000);
}

// Start floating emojis
addFloatingEmoji();
