document.addEventListener("DOMContentLoaded", () => {
    // 1. BOOT SEQUENCE
    const terminalText = document.getElementById("terminal-text");
    const preloader = document.getElementById("preloader");
    const mainContent = document.querySelector(".main-content-wrapper");
    
    const bootLines = [
        "Initializing Meghana_OS...",
        "Loading Core Modules -> {AI, Hardware, VLSI}",
        "[OK] Memory allocation successful.",
        "[OK] Establishing Neural Connections...",
        "Executing root/boot.sh ...",
        "ACCESS GRANTED. Welcome."
    ];
    
    let lineIdx = 0;
    
    function typeBootLine() {
        if(lineIdx < bootLines.length) {
            const p = document.createElement("div");
            p.style.marginBottom = "10px";
            terminalText.appendChild(p);
            
            let charIdx = 0;
            const line = bootLines[lineIdx];
            
            function typeChar() {
                if(charIdx < line.length) {
                    p.textContent += line.charAt(charIdx);
                    charIdx++;
                    setTimeout(typeChar, 15); // typing speed
                } else {
                    lineIdx++;
                    setTimeout(typeBootLine, 250); // delay between lines
                }
            }
            typeChar();
        } else {
            // Finish boot
            setTimeout(() => {
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    document.body.classList.remove("loading");
                    mainContent.classList.add("visible");
                    startHeroTyping();
                    initCanvas();
                    reveal(); // Trigger initial scroll reveal
                }, 800);
            }, 500);
        }
    }
    
    // Start boot sequence
    setTimeout(typeBootLine, 400);

    // 2. HERO TYPING TEXT
    const textArray = ["an ECE Student", "a Software Hardware Architect", "an AI & Embedded Systems Developer"];
    const typedTextSpan = document.querySelector(".dynamic-text");
    let textArrayIndex = 0;
    let charIndex = 0;

    function startHeroTyping() {
        setTimeout(typeHero, 500);
    }

    function typeHero() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeHero, 80);
        } else {
            setTimeout(eraseHero, 2000);
        }
    }

    function eraseHero() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
            charIndex--;
            setTimeout(eraseHero, 40);
        } else {
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(typeHero, 800);
        }
    }

    // 3. CANVAS NEURAL NETWORK
    function initCanvas() {
        const canvas = document.getElementById("bg-canvas");
        const ctx = canvas.getContext("2d");
        let width, height;
        let particles = [];
        const connectionDistance = 140;
        const mouseObj = { x: -1000, y: -1000 };

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        }
        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('mousemove', (e) => {
            mouseObj.x = e.clientX;
            mouseObj.y = e.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouseObj.x = -1000;
            mouseObj.y = -1000;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.radius = Math.random() * 1.5 + 0.5;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
                
                // Slightly attract to mouse for interactive feel
                let dx = mouseObj.x - this.x;
                let dy = mouseObj.y - this.y;
                let dist = Math.sqrt(dx*dx + dy*dy);
                if(dist < 150) {
                    this.x += dx * 0.01;
                    this.y += dy * 0.01;
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(0, 240, 255, 0.4)";
                ctx.fill();
            }
        }

        // Initialize particles
        let particleCount = Math.floor((width * height) / 12000);
        if(particleCount > 80) particleCount = 80;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                // Draw connections between particles
                for (let j = i + 1; j < particles.length; j++) {
                    let dx = particles[i].x - particles[j].x;
                    let dy = particles[i].y - particles[j].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        let opacity = 1 - (distance / connectionDistance);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.15})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
                
                // Connect to mouse pointer
                let dxm = particles[i].x - mouseObj.x;
                let dym = particles[i].y - mouseObj.y;
                let distm = Math.sqrt(dxm*dxm + dym*dym);
                if(distm < connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouseObj.x, mouseObj.y);
                    let opacity = 1 - (distm / connectionDistance);
                    ctx.strokeStyle = `rgba(255, 0, 124, ${opacity * 0.4})`;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            }
            requestAnimationFrame(animate);
        }
        animate();
    }

    // 4. CUSTOM CURSOR
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        if(window.innerWidth > 768) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }
    });

    const interactives = document.querySelectorAll('a, button, .project-card, .skill-pill');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            follower.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            follower.classList.remove('hovered');
        });
    });

    // 5. SCROLL REVEAL
    function reveal() {
        var reveals = document.querySelectorAll(".reveal");
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = reveals[i].getBoundingClientRect().top;
            var elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
            }
        }
    }
    window.addEventListener("scroll", reveal);
    
    // 6. NAVBAR BACKGROUND SCROLL
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            nav.style.background = "rgba(5, 5, 10, 0.85)";
        } else {
            nav.style.background = "rgba(5, 5, 10, 0.4)";
        }
    });
});
