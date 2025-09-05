// Professional Night City Scene - Enhanced JavaScript

// Generate favicon dynamically
function generateFavicon() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Draw night sky background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 32, 32);
    
    // Draw stars
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(5, 5, 1, 1);
    ctx.fillRect(10, 3, 1, 1);
    ctx.fillRect(15, 7, 1, 1);
    ctx.fillRect(20, 2, 1, 1);
    ctx.fillRect(25, 6, 1, 1);
    ctx.fillRect(8, 12, 1, 1);
    ctx.fillRect(18, 15, 1, 1);
    ctx.fillRect(28, 10, 1, 1);
    
    // Draw moon
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(25, 8, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw city skyline
    ctx.fillStyle = '#4b5563';
    ctx.fillRect(2, 20, 4, 12);  // Building 1
    ctx.fillRect(8, 15, 5, 17);  // Building 2
    ctx.fillRect(15, 18, 3, 14); // Building 3
    ctx.fillRect(20, 12, 6, 20); // Building 4
    ctx.fillRect(28, 17, 3, 15); // Building 5
    
    // Draw windows
    ctx.fillStyle = '#fef9c3';
    // Building 1 windows
    ctx.fillRect(3, 22, 1, 1);
    ctx.fillRect(4, 25, 1, 1);
    
    // Building 2 windows
    ctx.fillRect(9, 17, 1, 1);
    ctx.fillRect(11, 20, 1, 1);
    ctx.fillRect(10, 23, 1, 1);
    
    // Building 3 windows
    ctx.fillRect(16, 20, 1, 1);
    ctx.fillRect(17, 23, 1, 1);
    
    // Building 4 windows
    ctx.fillRect(21, 14, 1, 1);
    ctx.fillRect(23, 17, 1, 1);
    ctx.fillRect(22, 20, 1, 1);
    ctx.fillRect(24, 23, 1, 1);
    
    // Building 5 windows
    ctx.fillRect(29, 19, 1, 1);
    ctx.fillRect(30, 22, 1, 1);
    
    // Set favicon
    const link = document.getElementById('favicon');
    link.href = canvas.toDataURL('image/png');
}

class ModernNightCityScene {
    constructor() {
        this.isDayMode = false;
        this.init();
    }

    async init() {
        generateFavicon(); // Generate favicon on initialization
        await this.showLoading();
        this.initializeStars();
        this.initializeClock();
        this.initializeControls();
        this.initializeAnimations();
        this.startMainLoop();
        await this.hideLoading();
        console.log('🌃 Modern Night City Scene Loaded');
    }

    async showLoading() {
        const progress = document.getElementById('loadingProgress');
        let value = 0;
        return new Promise(resolve => {
            const interval = setInterval(() => {
                value += Math.random() * 20;
                if (value > 100) value = 100;
                progress.style.width = `${value}%`;
                if (value >= 100) {
                    clearInterval(interval);
                    setTimeout(resolve, 500);
                }
            }, 150);
        });
    }

    async hideLoading() {
        return new Promise(resolve => {
            const screen = document.getElementById('loadingScreen');
            screen.classList.add('hidden');
            setTimeout(() => {
                screen.style.display = 'none';
                resolve();
            }, 500);
        });
    }

    initializeStars() {
        const container = document.getElementById('starsField');
        for (let i = 0; i < 120; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 70}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.animationDuration = `${2 + Math.random() * 3}s`;
            if (Math.random() > 0.8) {
                star.style.background = '#fbbf24';
                star.style.boxShadow = '0 0 8px rgba(251, 191, 36, 0.8)';
            }
            container.appendChild(star);
        }
    }

    initializeClock() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }

    updateClock() {
        const now = new Date();
        document.getElementById('currentTime').textContent = now.toLocaleTimeString();
    }

    initializeControls() {
        document.getElementById('timeControlBtn').addEventListener('click', () => this.toggleDayNight());
        document.getElementById('soundControlBtn').addEventListener('click', () => this.toggleSound());
        document.getElementById('resetControlBtn').addEventListener('click', () => location.reload());
        
        document.addEventListener('keydown', (e) => {
            switch(e.key.toLowerCase()) {
                case 'd': this.toggleDayNight(); break;
                case 's': this.toggleSound(); break;
                case ' ': e.preventDefault(); location.reload(); break;
            }
        });
        
        // Interactive elements
        document.querySelector('.moon').addEventListener('click', () => this.enhanceMoonGlow());
        document.querySelectorAll('.light-bulb').forEach(light => {
            light.addEventListener('click', () => this.toggleStreetlight(light));
        });
        
        // People interactions
        document.querySelectorAll('.person').forEach(person => {
            person.addEventListener('click', () => this.makePersonWave(person));
        });
        
        // Car interactions
        document.querySelectorAll('.car').forEach(car => {
            car.addEventListener('click', () => this.makeCarHonk(car));
        });
        
        // Add click event for new cars as well
        document.querySelectorAll('.car-4, .car-5, .car-6').forEach(car => {
            car.addEventListener('click', () => this.makeCarHonk(car));
        });

        // Bird interactions
        document.querySelectorAll('.bird').forEach(bird => {
            bird.addEventListener('click', () => this.makeBirdChirp(bird));
        });
        
        // Street light interactions
        document.querySelectorAll('.streetlight').forEach(light => {
            light.addEventListener('click', () => this.toggleStreetlight(light.querySelector('.light-bulb')));
        });
        
        // Add click event for new street lights as well
        document.querySelectorAll('.streetlight-4, .streetlight-5').forEach(light => {
            light.addEventListener('click', () => this.toggleStreetlight(light.querySelector('.light-bulb')));
        });

        document.addEventListener('click', (e) => {
            if (e.ctrlKey) this.createRipple(e.clientX, e.clientY);
        });
    }

    initializeAnimations() {
        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 1000, easing: 'ease-out-cubic', once: true });
        }
        
        if (typeof gsap !== 'undefined') {
            gsap.from('.moon-container', { duration: 2, scale: 0, rotation: 180, ease: 'back.out(1.7)', delay: 0.5 });
        }
    }

    startMainLoop() {
        const loop = () => {
            this.updateAnimations();
            requestAnimationFrame(loop);
        };
        loop();
    }

    updateAnimations() {
        const time = Date.now() * 0.001;
        
        // Moon glow animation
        const moonGlow = document.querySelector('.moon-glow');
        if (moonGlow) {
            moonGlow.style.opacity = 0.6 + Math.sin(time * 0.5) * 0.2;
        }
        
        // Park light glows
        document.querySelectorAll('.light-glow').forEach((glow, index) => {
            glow.style.opacity = 0.3 + Math.sin(time * 2 + index) * 0.3;
        });
        
        // Building lights flicker
        if (Math.random() > 0.99) {
            const lights = document.querySelectorAll('.building-lights');
            const randomLight = lights[Math.floor(Math.random() * lights.length)];
            if (randomLight) {
                randomLight.style.opacity = '0.5';
                setTimeout(() => randomLight.style.opacity = '1', 100);
            }
        }
    }

    toggleDayNight() {
        this.isDayMode = !this.isDayMode;
        const container = document.querySelector('.scene-container');
        const btn = document.getElementById('timeControlBtn');
        
        if (this.isDayMode) {
            container.style.filter = 'brightness(1.3) saturate(1.2)';
            document.querySelector('.sky-gradient').style.background = 
                'linear-gradient(180deg, #87ceeb 0%, #98d8e8 50%, #b0e0e6 100%)';
            document.querySelectorAll('.star').forEach(star => star.style.opacity = '0');
            btn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            container.style.filter = 'brightness(1) saturate(1)';
            document.querySelector('.sky-gradient').style.background = 
                'linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #334155 100%)';
            document.querySelectorAll('.star').forEach(star => star.style.opacity = '1');
            btn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    toggleSound() {
        const btn = document.getElementById('soundControlBtn');
        btn.innerHTML = btn.innerHTML.includes('mute') ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
    }

    enhanceMoonGlow() {
        const moon = document.querySelector('.moon');
        const original = moon.style.boxShadow;
        moon.style.boxShadow = '0 0 40px rgba(251,191,36,0.8), 0 0 80px rgba(251,191,36,0.4), 0 0 120px rgba(251,191,36,0.2)';
        setTimeout(() => moon.style.boxShadow = original, 3000);
    }

    toggleStreetlight(light) {
        const isOn = light.style.opacity !== '0.3';
        light.style.opacity = isOn ? '0.3' : '1';
        
        // Get the computed background color to match the glow
        const bgColor = window.getComputedStyle(light).backgroundColor;
        light.style.boxShadow = isOn ? 'none' : `0 0 20px ${bgColor}`;
        
        const cone = light.parentElement.querySelector('.light-cone');
        if (cone) cone.style.opacity = isOn ? '0' : '1';
    }

    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position:fixed;left:${x}px;top:${y}px;width:10px;height:10px;
            border:2px solid rgba(251,191,36,0.8);border-radius:50%;
            pointer-events:none;z-index:1000;animation:rippleExpand 1s ease-out forwards;
        `;
        document.body.appendChild(ripple);
        
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = '@keyframes rippleExpand{0%{transform:translate(-50%,-50%) scale(0);opacity:1;}100%{transform:translate(-50%,-50%) scale(10);opacity:0;}}';
            document.head.appendChild(style);
        }
        
        setTimeout(() => ripple.remove(), 1000);
    }

    makePersonWave(person) {
        person.classList.add('waving');
        setTimeout(() => {
            person.classList.remove('waving');
        }, 4500); // 3 waves * 1.5s each
    }

    initializePeopleAnimations() {
        // Add random behaviors to people
        const people = document.querySelectorAll('.person');
        people.forEach((person, index) => {
            // Random occasional movements
            setInterval(() => {
                if (Math.random() > 0.95) {
                    this.makePersonWave(person);
                }
            }, 15000 + Math.random() * 20000);
        });
        
        // Add random car honking
        const cars = document.querySelectorAll('.car');
        cars.forEach(car => {
            setInterval(() => {
                if (Math.random() > 0.98) {
                    this.makeCarHonk(car);
                }
            }, 8000 + Math.random() * 15000);
        });
        
        // Add bird chirping
        const birds = document.querySelectorAll('.bird');
        birds.forEach(bird => {
            setInterval(() => {
                if (Math.random() > 0.97) {
                    this.makeBirdChirp(bird);
                }
            }, 15000 + Math.random() * 25000);
        });
        
        // Add random street light flickering
        const streetlights = document.querySelectorAll('.light-bulb');
        streetlights.forEach(light => {
            setInterval(() => {
                if (Math.random() > 0.99) {
                    this.flickerStreetlight(light);
                }
            }, 10000 + Math.random() * 20000);
        });
    }
    
    flickerStreetlight(light) {
        const originalOpacity = light.style.opacity || '1';
        light.style.opacity = '0.3';
        setTimeout(() => {
            light.style.opacity = originalOpacity;
        }, 200);
    }
    
    makeCarHonk(car) {
        const originalScale = car.style.transform || 'scale(1)';
        car.style.transform = 'scale(1.1)';
        
        // Create honk effect
        const honk = document.createElement('div');
        honk.style.cssText = `
            position: absolute;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            color: #fbbf24;
            font-size: 12px;
            font-weight: bold;
            z-index: 100;
            animation: honkEffect 1s ease-out forwards;
        `;
        honk.textContent = '♪';
        car.appendChild(honk);
        
        if (!document.querySelector('#honk-styles')) {
            const style = document.createElement('style');
            style.id = 'honk-styles';
            style.textContent = '@keyframes honkEffect{0%{opacity:1;transform:translateX(-50%) translateY(0);}100%{opacity:0;transform:translateX(-50%) translateY(-20px);}}';
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            car.style.transform = originalScale;
            honk.remove();
        }, 1000);
    }
    
    makeBirdChirp(bird) {
        const originalOpacity = bird.style.opacity || '0.8';
        bird.style.opacity = '1';
        bird.style.transform = 'scale(1.2)';
        
        // Create chirp effect
        const chirp = document.createElement('div');
        chirp.style.cssText = `
            position: absolute;
            top: -8px;
            left: 50%;
            transform: translateX(-50%);
            color: #f39c12;
            font-size: 10px;
            font-weight: bold;
            z-index: 100;
            animation: chirpEffect 1.5s ease-out forwards;
        `;
        chirp.textContent = '♪♫';
        bird.appendChild(chirp);
        
        if (!document.querySelector('#chirp-styles')) {
            const style = document.createElement('style');
            style.id = 'chirp-styles';
            style.textContent = '@keyframes chirpEffect{0%{opacity:1;transform:translateX(-50%) translateY(0);}100%{opacity:0;transform:translateX(-50%) translateY(-15px);}}';
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            bird.style.opacity = originalOpacity;
            bird.style.transform = 'scale(1)';
            chirp.remove();
        }, 1500);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const scene = new ModernNightCityScene();
    scene.initializePeopleAnimations();
    console.log('🎮 Controls: D=Day/Night, S=Sound, Space=Reset, Ctrl+Click=Ripple');
    console.log('🚗 Click cars for honk, 👤 click people to wave, 🐦 click birds to chirp');
});

// Performance monitoring
window.addEventListener('load', () => {
    setTimeout(() => {
        const perf = performance.getEntriesByType('navigation')[0];
        console.log('🚀 Load time:', Math.round(perf.loadEventEnd - perf.loadEventStart), 'ms');
    }, 1000);
});