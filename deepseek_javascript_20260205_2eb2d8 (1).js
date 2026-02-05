// Get DOM elements
const welcomeBtn = document.getElementById('welcomeBtn');
const backBtn = document.getElementById('backBtn');
const closeTabBtn = document.getElementById('closeTabBtn');
const firstPage = document.getElementById('firstPage');
const secondPage = document.getElementById('secondPage');

// Function to create confetti
function createConfetti() {
    const colors = ['#ff4081', '#ffd166', '#4ecdc4', '#9d4edd', '#ff6b6b', '#90e0ef'];
    const secondPageContainer = document.getElementById('secondPage');
    
    // Clear existing confetti
    const existingConfetti = document.querySelectorAll('.confetti');
    existingConfetti.forEach(confetti => confetti.remove());
    
    // Create new confetti
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * 100 + 'vh';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.width = Math.random() * 15 + 10 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.opacity = Math.random() * 0.7 + 0.3;
        secondPageContainer.appendChild(confetti);
    }
}

// Function to play celebration sound
function playCelebrationSound() {
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-birthday-horn-576.mp3');
        audio.volume = 0.3;
        audio.play().catch(e => {
            console.log("Audio play failed, continuing silently:", e);
        });
    } catch (error) {
        console.log("Audio not available, continuing silently");
    }
}

// Event listener for Welcome button
welcomeBtn.addEventListener('click', function() {
    // Hide first page and show second page
    firstPage.style.display = 'none';
    secondPage.style.display = 'flex';
    
    // Create confetti effect
    createConfetti();
    
    // Play celebration sound
    playCelebrationSound();
    
    // Add page transition effect
    secondPage.style.animation = 'slideIn 1s ease-out';
    
    // Log the event (optional)
    console.log("Birthday page opened! 🎉");
});

// Event listener for Back button
backBtn.addEventListener('click', function() {
    // Hide second page and show first page
    secondPage.style.display = 'none';
    firstPage.style.display = 'flex';
    
    // Remove confetti
    const confettiElements = document.querySelectorAll('.confetti');
    confettiElements.forEach(confetti => confetti.remove());
    
    // Log the event (optional)
    console.log("Returned to main page");
});

// Event listener for Close Tab button
closeTabBtn.addEventListener('click', function() {
    // If this is opened in a new tab/window, try to close it
    if (window.history.length > 1) {
        window.history.back();
    } else {
        // If not opened in a new tab, just go back to first page
        secondPage.style.display = 'none';
        firstPage.style.display = 'flex';
        
        // Remove confetti
        const confettiElements = document.querySelectorAll('.confetti');
        confettiElements.forEach(confetti => confetti.remove());
    }
});

// Add interactive effects to warning box
document.addEventListener('DOMContentLoaded', function() {
    const warningBox = document.querySelector('.warning');
    
    warningBox.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    warningBox.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add click effect to buttons
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(2px)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Initialize the page
    console.log("Sister's 18th Birthday Website loaded successfully! 🎂");
});