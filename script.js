function openBox() {
    document.getElementById('box').style.display = 'none';
    document.getElementById('message').classList.remove('hidden');

    // Bonus: Change the background color
    document.body.style.backgroundColor = "#ffcdd2";

    // Play romantic music
    const music = document.getElementById('romanticMusic');
    music.play();

    // Create floating hearts
    createFloatingHearts();

    // Create confetti
    createConfetti();

    // Create floating balloons
    createFloatingBalloons();

    // Create twinkling stars
    createTwinklingStars();

    // Start typing effect for the message
    typeMessage();
}

// Function to type the message text
function typeMessage() {
    const messageElement = document.querySelector('#message p');
    const fullText = "To the colleagues who became true friends: thank you for being my support system through all the deadlines and different situations we've faced together. Even when life gets busy and I can't always be present, I am constantly rooting for your growth and happiness. You’ve played such a huge role in my journey and my success—Happy Valentine's Day!";
    let index = 0;
    messageElement.textContent = '';

    const typeInterval = setInterval(() => {
        if (index < fullText.length) {
            messageElement.textContent += fullText.charAt(index);
            index++;
        } else {
            clearInterval(typeInterval);
        }
    }, 50); // Adjust speed as needed
}

// Function to open the letter
function openLetter() {
    const envelope = document.getElementById('envelope');
    envelope.classList.toggle('open');
}

// Function to create the swaying flower background
function createGarden() {
    const garden = document.getElementById('garden');
    const flowerEmojis = ['🌸', '🌼', '🌷', '🌹', '🌻'];
    
    // for (let i = 0; i < 25; i++) {
    //     const flower = document.createElement('div');
    //     flower.className = 'flower';
    //     flower.innerHTML = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
        
    //     // Randomize position and animation delay
    //     flower.style.left = Math.random() * 100 + 'vw';
    //     flower.style.bottom = Math.random() * 20 + 'vh'; // Scatters them at the bottom
    //     flower.style.animationDelay = Math.random() * 2 + 's';
    //     flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
    //     garden.appendChild(flower);
    // }
}

// Run the garden creator when the page loads
window.onload = createGarden;

function createFallingFlowers() {
    const flowerEmojis = ['🌸', '✨', '🌷', '🤍'];
    
    setInterval(() => {
        const flower = document.createElement('div');
        flower.className = 'falling-flower';
        flower.innerHTML = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
        
        // Randomize horizontal starting position
        flower.style.left = Math.random() * 100 + 'vw';
        
        // Randomize size
        flower.style.fontSize = (Math.random() * 25 + 20) + 'px';
        
        // Randomize fall duration (between 3 and 7 seconds)
        const duration = Math.random() * 4 + 3;
        flower.style.animationDuration = duration + 's';
        
        // Randomize opacity
        flower.style.opacity = Math.random();

        document.body.appendChild(flower);

        // Remove the element after it finishes falling to keep the page fast
        setTimeout(() => {
            flower.remove();
        }, duration * 1000);
        
    }, 300); // Create a new flower every 300ms
}

// Update your window.onload to include the falling flowers and click hearts
window.onload = function() {
    createGarden();        // Your existing swaying flowers
    createFallingFlowers(); // The new falling flowers
    addClickHearts();       // Add click-based floating hearts
};

// Function to create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heartsContainer.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

// Function to create confetti
function createConfetti() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Function to create floating balloons
function createFloatingBalloons() {
    const balloonEmojis = ['🎈', '💖', '🌟'];
    for (let i = 0; i < 10; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'floating-balloon';
        balloon.innerHTML = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.animationDelay = Math.random() * 3 + 's';
        balloon.style.fontSize = (Math.random() * 30 + 30) + 'px';
        document.body.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, 6000);
    }
}

// Function to create twinkling stars
function createTwinklingStars() {
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'twinkling-star';
        star.innerHTML = '✨';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.fontSize = (Math.random() * 20 + 10) + 'px';
        document.body.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 4000);
    }
}

// Function to add click-based floating hearts
function addClickHearts() {
    document.addEventListener('click', (event) => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = event.clientX + 'px';
        heart.style.top = event.clientY + 'px';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    });
}

// Global variable to store user's name
let userName = '';

// Function to handle login
function login() {
    const name = document.getElementById('nameInput').value.trim();
    if (name === '') {
        alert('Please enter your name!');
        return;
    }
    userName = name;
    document.getElementById('personalizedMessage').innerText = `Happy Valentine's Day! ${userName}❤️`;
    document.getElementById('loginContainer').classList.add('hidden');
    document.getElementById('mainContainer').classList.remove('hidden');
}

// Function to close the message
function closeMessage() {
    document.getElementById('message').classList.add('hidden');
    createFlowerBouquet();
}

// Function to create a flower bouquet when closing the message
function createFlowerBouquet() {
    const bouquetContainer = document.createElement('div');
    bouquetContainer.className = 'bouquet-container';
    bouquetContainer.innerHTML = `
        <div class="bouquet">
            <div class="stems"></div>
            <div class="ribbon"></div>
            <div class="flower f1"></div>
            <div class="flower f2"></div>
            <div class="flower f3"></div>
            <div class="flower f4"></div>
            <div class="flower f5"></div>
        </div>
        <h1 class="bouquet-h1">Happy Valentine's Day, ${userName}! 💐</h1>
    `;
    document.body.appendChild(bouquetContainer);

    setTimeout(() => {
        bouquetContainer.remove();
    }, 10000);
}
