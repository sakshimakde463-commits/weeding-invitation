// Global YouTube Player setup for custom door sound
let customDoorAudioPlayer;
let bgMusicPlayer;

window.onYouTubeIframeAPIReady = function() {
    // 1. Door Sound Player
    customDoorAudioPlayer = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: 'Ki3LZ25rJoM',
        playerVars: {
            'autoplay': 0,
            'controls': 0
        },
        events: {
            'onReady': function(event) {
                // Pre-seek and buffer instantly on load!
                const duration = event.target.getDuration();
                if (duration > 3.5) {
                    event.target.seekTo(duration - 3.5, true); // Seek silently to exactly last 3.5 seconds
                }
            }
        }
    });

    // 2. Background Music Player (Custom YouTube Song)
    bgMusicPlayer = new YT.Player('bg-music-yt-player', {
        height: '0',
        width: '0',
        videoId: 'wlCfJX9QW3w', // The new song id
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'start': 197, // Start at 3:17
            'end': 250    // End at 4:10
        },
        events: {
            'onStateChange': function(event) {
                // Loop the 3:17 to 4:10 segment
                if (event.data === YT.PlayerState.ENDED) {
                    bgMusicPlayer.seekTo(197);
                    bgMusicPlayer.playVideo();
                }
            }
        }
    });
};

document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations using Intersection Observer
    const slideUpElements = document.querySelectorAll('.slide-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    slideUpElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Audio Control Logic
    const musicBtn = document.getElementById('music-btn');
    const musicIcon = musicBtn.querySelector('i');
    
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            // Stop YouTube player
            if (bgMusicPlayer && typeof bgMusicPlayer.pauseVideo === 'function') {
                bgMusicPlayer.pauseVideo();
            }
            musicIcon.classList.remove('fa-pause');
            musicIcon.classList.add('fa-play');
            musicBtn.classList.remove('playing');
        } else {
            // Play YouTube player
            if (bgMusicPlayer && typeof bgMusicPlayer.playVideo === 'function') {
                bgMusicPlayer.playVideo();
                musicIcon.classList.remove('fa-play');
                musicIcon.classList.add('fa-pause');
                musicBtn.classList.add('playing');
            }
        }
        isPlaying = !isPlaying;
    });

    // Auto-play attempt on scroll or first interaction
    const enableAudio = () => {
        if (!isPlaying) {
            if (bgMusicPlayer && typeof bgMusicPlayer.playVideo === 'function') {
                bgMusicPlayer.playVideo();
                isPlaying = true;
                musicIcon.classList.remove('fa-play');
                musicIcon.classList.add('fa-pause');
                musicBtn.classList.add('playing');
            }
        }
    };

    // Browsers often block autoplay until the user interacts with the page
    document.addEventListener('scroll', enableAudio, { once: true });

    // Floral Flower Bomb Animation
    const petalEmojis = ['🌸', '🏵️', '🌺', '🍃', '✨'];
    
    function fireFlowerBomb() {
        const numberOfPetals = 80;

        for (let i = 0; i < numberOfPetals; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            petal.innerHTML = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
            
            // Randomize size
            petal.style.fontSize = Math.random() * 25 + 15 + 'px'; 
            
            document.body.appendChild(petal);

            // Trigger the explosion transform slightly after mounting to DOM
            setTimeout(() => {
                // Determine a random burst radius and angle
                const angle = Math.random() * Math.PI * 2; 
                const velocity = Math.random() * 1000 + 400; // Explodes outward between 400px and 1400px
                
                // Explode out
                const transformX = Math.cos(angle) * velocity;
                // Add gravity bias (petals tend to drift downwards)
                const transformY = (Math.sin(angle) * velocity) + (Math.random() * 800); 
                
                const rotation = Math.random() * 720 - 360; // Random spin

                petal.style.transform = `translate(calc(-50% + ${transformX}px), calc(-50% + ${transformY}px)) rotate(${rotation}deg) scale(1)`;
                petal.style.opacity = '0'; // They fade out gracefully
            }, 50);

            // Clean up the DOM after animation completes
            setTimeout(() => {
                petal.remove();
            }, 3000);
        }
    }

    // Door Opening Logic
    const doorContainer = document.getElementById('door-container');
    
    if (doorContainer) {
        doorContainer.addEventListener('click', () => {
            doorContainer.classList.add('door-open');
            
            // Play the pre-buffered custom YouTube sound effect exactly upon the doors starting to swing!
            if (customDoorAudioPlayer && typeof customDoorAudioPlayer.playVideo === 'function') {
                customDoorAudioPlayer.playVideo();
            }
            
            // Request Full Screen
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(err => console.log(err));
            } else if (document.documentElement.webkitRequestFullscreen) { /* Safari */
                document.documentElement.webkitRequestFullscreen().catch(err => console.log(err));
            } else if (document.documentElement.msRequestFullscreen) { /* IE11 */
                document.documentElement.msRequestFullscreen().catch(err => console.log(err));
            }
            
            // Allow clicking underlying elements after doors fully swing open
            setTimeout(() => {
                doorContainer.style.display = 'none';
            }, 2500); 

            // Trigger audio on interaction
            enableAudio();

            // TRIGGER FLOWER BOMB EXACTLY WHEN DOORS OPEN!
            fireFlowerBomb();
        });
    }

    // Countdown Logic
    const countdownDate = new Date("May 12, 2026 11:15:00").getTime();

    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            clearInterval(countdownTimer);
            document.getElementById("days").innerHTML = "00";
            document.getElementById("hours").innerHTML = "00";
            document.getElementById("minutes").innerHTML = "00";
            document.getElementById("seconds").innerHTML = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update elements if they exist
        const eDays = document.getElementById("days");
        if(eDays) {
            eDays.innerHTML = days < 10 ? '0' + days : days;
            document.getElementById("hours").innerHTML = hours < 10 ? '0' + hours : hours;
            document.getElementById("minutes").innerHTML = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById("seconds").innerHTML = seconds < 10 ? '0' + seconds : seconds;
        }
    }, 1000);

    // Scratch Card Logic
    const canvas = document.getElementById('scratch-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const circlesContainer = document.querySelector('.date-circles');
        
        let isDrawing = false;
        let isRevealed = false;

        function initCanvas() {
            // Set exact dimensions
            const rect = circlesContainer.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
            
            // Draw obscuring layer
            ctx.fillStyle = '#1B2631'; // Match the new dark primary color
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw hint text on canvas
            ctx.fillStyle = '#ffffff';
            ctx.font = '24px "Playfair Display"';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('Scratch Me', canvas.width/2, canvas.height/2);

            // Essential for erasing 
            ctx.globalCompositeOperation = 'destination-out';
        }

        // Initialize with a slight delay to ensure CSS has calculated layout
        setTimeout(initCanvas, 300);
        window.addEventListener('resize', () => { if(!isRevealed) initCanvas(); });

        function getMousePos(e) {
            const rect = canvas.getBoundingClientRect();
            let clientX = e.clientX;
            let clientY = e.clientY;
            
            if (e.touches && e.touches.length > 0) {
                clientX = e.touches[0].clientX;
                clientY = e.touches[0].clientY;
            }
            
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        }

        function scratch(e) {
            if (!isDrawing || isRevealed) return;
            if(e.cancelable) e.preventDefault(); // Prevent scrolling on touch

            const pos = getMousePos(e);
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI); // Brush size
            ctx.fill();
            
            // Hide overlay on first interaction
            const overlay = document.getElementById('scratch-overlay');
            if(overlay) overlay.style.opacity = '0';
            
            // Throttle checking reveal for performance
            if (Math.random() > 0.8) {
                checkReveal();
            }
        }

        function checkReveal() {
            if (isRevealed) return;
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            let transparent = 0;
            const step = 32; // sampling rate
            
            for (let i = 3; i < imageData.data.length; i += step * 4) {
                if (imageData.data[i] === 0) transparent++;
            }
            
            // If > 40% scratched
            if (transparent / (imageData.data.length / (step * 4)) > 0.40) {
                isRevealed = true;
                canvas.style.opacity = '0';
                setTimeout(() => canvas.remove(), 1000);
                
                // Explode flowers on reveal!
                fireFlowerBomb();
                
                // Pop up the "We're getting married!" text directly under the date!
                const marriedText = document.getElementById('married-text');
                if (marriedText) {
                    marriedText.classList.add('pop-visible');
                }
                
                // Unlock and show the rest of the invitation!
                const lockedContent = document.getElementById('locked-content');
                if(lockedContent) {
                    lockedContent.style.display = 'block';
                    // Wait 3.5 seconds so they can actually read the date AND enjoy the flower bomb!
                    setTimeout(() => {
                        lockedContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 3500); 
                }
            }
        }

        // Mouse Events
        canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('mousemove', scratch);
        canvas.addEventListener('mouseup', () => { isDrawing = false; checkReveal(); });
        canvas.addEventListener('mouseleave', () => { isDrawing = false; });

        // Touch Events
        canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, {passive: false});
        canvas.addEventListener('touchmove', scratch, {passive: false});
        canvas.addEventListener('touchend', () => { isDrawing = false; checkReveal(); });
    }

    // RSVP Form Logic
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            const fullName = document.getElementById('fullName').value;
            const attendance = document.querySelector('input[name="attendance"]:checked').value;
            const message = document.getElementById('message').value;

            // Construct WhatsApp payload
            let waText = `Hello! I am RSVP'ing for Samruddhi & Shashank's Wedding.\n\nName: ${fullName}\nStatus: ${attendance}`;
            if (message) {
                waText += `\nMessage: ${message}`;
            }

            const waUrl = `https://wa.me/?text=${encodeURIComponent(waText)}`;
            
            // Navigate to Whatsapp
            window.open(waUrl, '_blank');
        });
    }
});
