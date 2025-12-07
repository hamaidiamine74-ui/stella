// Stella - Birthday Website Script
document.addEventListener('DOMContentLoaded', function() {
    const giftCard = document.getElementById('giftCard');
    const openBtn = document.getElementById('openBtn');
    let isOpened = false;
    
    // Initialize animations
    createFloatingParticles();
    
    // Open/Close gift card
    function toggleGiftCard() {
        isOpened = !isOpened;
        
        if (isOpened) {
            // Open the card
            giftCard.classList.add('opened');
            openBtn.classList.add('opened');
            openBtn.innerHTML = '<span>Click to Close</span><i class="fas fa-arrow-up"></i>';
            
            // Create celebration effect
            createStarsBurst();
            
            // Play subtle sound effect (using Web Audio API)
            playCelebrationSound();
            
            // Animate message paragraphs sequentially
            animateMessageParagraphs();
        } else {
            // Close the card
            giftCard.classList.remove('opened');
            openBtn.classList.remove('opened');
            openBtn.innerHTML = '<span>Click to Open</span><i class="fas fa-arrow-down"></i>';
        }
    }
    
    // Create floating particles around the gift card
    function createFloatingParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'floating-particles';
        particlesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `;
        
        giftCard.parentElement.appendChild(particlesContainer);
        
        // Create 20 floating particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 6 + 2}px;
                height: ${Math.random() * 6 + 2}px;
                background: radial-gradient(circle, gold, transparent);
                border-radius: 50%;
                opacity: ${Math.random() * 0.5 + 0.2};
                filter: blur(${Math.random() * 2}px);
            `;
            
            // Random starting position
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            
            particle.style.left = `${startX}%`;
            particle.style.top = `${startY}%`;
            
            // Animation
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.animation = `
                floatParticle ${duration}s ease-in-out ${delay}s infinite
            `;
            
            particlesContainer.appendChild(particle);
        }
        
        // Add CSS for floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 0.2;
                }
                25% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(90deg);
                    opacity: 0.7;
                }
                50% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(180deg);
                    opacity: 0.4;
                }
                75% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(270deg);
                    opacity: 0.8;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Create stars burst effect when opening card
    function createStarsBurst() {
        const burstContainer = document.createElement('div');
        burstContainer.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(burstContainer);
        
        // Create 50 burst particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 8 + 2}px;
                height: ${Math.random() * 8 + 2}px;
                background: radial-gradient(circle, gold, #ffed4e, transparent);
                border-radius: 50%;
                opacity: 0;
                filter: blur(1px);
            `;
            
            // Calculate burst direction
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 150 + 50;
            
            burstContainer.appendChild(particle);
            
            // Animate burst
            setTimeout(() => {
                particle.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)`;
                particle.style.opacity = '0.9';
                particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                
                // Fade out
                setTimeout(() => {
                    particle.style.opacity = '0';
                    setTimeout(() => {
                        if (particle.parentNode) {
                            particle.parentNode.removeChild(particle);
                        }
                    }, 800);
                }, 500);
            }, i * 20);
        }
        
        // Remove container after animation
        setTimeout(() => {
            if (burstContainer.parentNode) {
                burstContainer.parentNode.removeChild(burstContainer);
            }
        }, 2000);
    }
    
    // Play subtle celebration sound using Web Audio API
    function playCelebrationSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Configure sound
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.exponentialRampToValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.exponentialRampToValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            // Play sound
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            // Silent fail if audio context not supported
            console.log("Audio context not supported, continuing without sound");
        }
    }
    
    // Animate message paragraphs one by one
    function animateMessageParagraphs() {
        const paragraphs = document.querySelectorAll('.message-text p');
        
        paragraphs.forEach((p, index) => {
            // Reset opacity
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px)';
            
            // Animate in sequence
            setTimeout(() => {
                p.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                p.style.opacity = '1';
                p.style.transform = 'translateY(0)';
                
                // Add subtle highlight effect
                setTimeout(() => {
                    p.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.3)';
                    setTimeout(() => {
                        p.style.textShadow = 'none';
                    }, 300);
                }, 300);
            }, index * 300);
        });
    }
    
    // Add click event listeners
    giftCard.addEventListener('click', toggleGiftCard);
    openBtn.addEventListener('click', toggleGiftCard);
    
    // Add keyboard support
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault();
            toggleGiftCard();
        }
    });
    
    // Add hover effect to gift card
    giftCard.addEventListener('mouseenter', function() {
        if (!isOpened) {
            this.style.transform = 'scale(1.02)';
        }
    });
    
    giftCard.addEventListener('mouseleave', function() {
        if (!isOpened) {
            this.style.transform = 'scale(1)';
        }
    });
    
    // Create additional floating stars