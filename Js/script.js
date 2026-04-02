AOS.init({ once: false, mirror: true, duration: 800, offset: 100 });
        
        // Menu Hamburguer
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        
        function closeMenu() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        function openMenu() {
            hamburger.classList.add('active');
            mobileMenu.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        hamburger.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        menuOverlay.addEventListener('click', closeMenu);
        
        // Fechar menu ao clicar em um link
        const mobileLinks = document.querySelectorAll('.mobile-menu ul li a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                closeMenu();
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    const element = document.querySelector(targetId);
                    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
        
        // GSAP Animations
        gsap.from(".hero .glitch-text", { opacity: 0, y: 100, duration: 1.2, ease: "back.out(1.2)" });
        gsap.from(".hero p", { opacity: 0, y: 50, duration: 1, delay: 0.6 });
        gsap.from(".hero .btn-neon", { opacity: 0, scale: 0.7, duration: 0.9, delay: 1 });
        
        // Scroll Top
        const scrollBtn = document.getElementById('scrollTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) scrollBtn.classList.add('visible');
            else scrollBtn.classList.remove('visible');
        });
        scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        
        // Smooth scroll para links desktop
        document.querySelectorAll('.nav-links a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    const element = document.querySelector(targetId);
                    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
        
        // Canvas de partículas
        const canvas = document.getElementById('electric-canvas');
        const ctxCanvas = canvas.getContext('2d');
        let w, h;
        let particles = [];
        
        function resize() {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w;
            canvas.height = h;
        }
        
        class ElectricParticle {
            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 1.2;
                this.speedY = (Math.random() - 0.5) * 0.8;
                this.color = `rgba(255, ${Math.floor(Math.random() * 80 + 20)}, 0, ${Math.random() * 0.5 + 0.2})`;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > w) this.x = 0;
                if (this.x < 0) this.x = w;
                if (this.y > h) this.y = 0;
                if (this.y < 0) this.y = h;
            }
            draw() {
                ctxCanvas.beginPath();
                ctxCanvas.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctxCanvas.fillStyle = this.color;
                ctxCanvas.fill();
                ctxCanvas.shadowBlur = 6;
                ctxCanvas.shadowColor = "#ff3300";
            }
        }
        
        function initElectric() {
            particles = [];
            for (let i = 0; i < 180; i++) particles.push(new ElectricParticle());
        }
        
        function animateElectric() {
            if (!ctxCanvas) return;
            ctxCanvas.clearRect(0, 0, w, h);
            ctxCanvas.shadowBlur = 0;
            for (let p of particles) {
                p.update();
                p.draw();
            }
            requestAnimationFrame(animateElectric);
        }
        
        window.addEventListener('resize', () => { resize(); initElectric(); });
        resize();
        initElectric();
        animateElectric();