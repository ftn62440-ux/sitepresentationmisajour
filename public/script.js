// Animations et interactions cyberpunk neon
document.addEventListener('DOMContentLoaded', function() {
    // Matrix rain
    initMatrixRain();
    
    // Particles neon trails
    initParticles();
    
    // Theme toggle
    initThemeToggle();
    
    // Animation des compteurs
    animateCounters();
    
    // Glitch effects
    initGlitchEffects();
    
    // Animations au scroll
    initScrollAnimations();
    
    // Navbar scroll effect
    window.addEventListener('scroll', navbarScrollEffect);
    
    // Smooth scroll
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Envoi stats visiteur
    sendVisitorStats();
    
    // Remove skeleton after load
    setTimeout(() => {
        document.querySelectorAll('.skeleton').forEach(el => el.classList.remove('skeleton'));
    }, 1000);
    
    // Admin init if present
    if (document.querySelector('.admin-dashboard')) {
        initAdminDashboard();
    }
});

function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ffea';
        ctx.font = `${fontSize}px monospace`;
        
        drops.forEach((y, i) => {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, y * fontSize);
            
            if (y * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        });
    }
    
    function animate() {
        draw();
        requestAnimationFrame(animate);
    }
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'neon-particles';
    canvas.style.cssText = 'position:fixed;top:0;left:0;z-index:-2;pointer-events:none;opacity:0.3;';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const mouse = { x: 0, y: 0 };
    
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 3 + 1,
            color: Math.random() > 0.5 ? '#00ffea' : '#ff00ff'
        });
    }
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            // Mouse attraction
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                p.vx += dx * 0.01;
                p.vy += dy * 0.01;
            }
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            ctx.shadowBlur = 20;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function glitchEffect(element, duration = 500) {
    const originalTransform = element.style.transform;
    const glitchAnim = [
        'translate(-2px, 2px) skew(2deg)',
        'translate(2px, -2px) skew(-1deg)',
        'translate(-1px, 1px) skew(1deg)'
    ];
    
    let step = 0;
    const interval = setInterval(() => {
        element.style.transform = glitchAnim[step % glitchAnim.length];
        element.style.color = Math.random() > 0.5 ? '#00ffea' : '#ff00ff';
        step++;
    }, 50);
    
    setTimeout(() => {
        clearInterval(interval);
        element.style.transform = originalTransform;
        element.style.color = '';
    }, duration);
}

function initGlitchEffects() {
    document.querySelectorAll('.glitch, .hero-title, .nav-link, .btn-neon').forEach(el => {
        el.addEventListener('mouseenter', () => glitchEffect(el, 300));
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) rotateX(0deg)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.feature-card, .testimonial-card, .hero-content, .hero-discord').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(60px) rotateX(20deg)';
        el.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(el);
    });
}

function navbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(30px)';
        navbar.style.boxShadow = '0 10px 40px rgba(0, 255, 234, 0.3)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 0 20px rgba(0, 255, 234, 0.5)';
    }
}

async function sendVisitorStats() {
    try {
        await fetch('/api/stats/visitor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                referrer: document.referrer,
                screen: `${screen.width}x${screen.height}`
            })
        });
    } catch (error) {
        console.log('Stats not sent:', error);
    }
}

function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    const icon = toggle.querySelector('i');
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    toggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const newTheme = isDark ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        
        // Glitch transition
        document.body.classList.add('glitch-theme');
        setTimeout(() => document.body.classList.remove('glitch-theme'), 300);
    });
}

// Admin Dashboard
function initAdminDashboard() {
    loadStats();
    setupAdminForms();
}

async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();
        
        document.getElementById('totalVisitors').textContent = stats.totalVisitors?.toLocaleString() || '0';
        document.getElementById('todayVisitors').textContent = stats.todayVisitors?.toLocaleString() || '0';
        document.getElementById('uniqueVisitors').textContent = stats.uniqueVisitors?.toLocaleString() || '0';
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function setupAdminForms() {
    const forms = document.querySelectorAll('.admin-form');
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            try {
                const response = await fetch('/api/admin/add-user', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                if (response.ok) {
                    alert('✅ User ajouté avec succès !');
                    loadStats();
                    form.reset();
                } else {
                    const error = await response.text();
                    alert('❌ Erreur: ' + error);
                }
            } catch (error) {
                alert('❌ ' + error.message);
            }
        });
    });
}

// Global glitch class for theme change
document.styleSheets[0].insertRule(`
    body.glitch-theme * {
        animation: glitch 0.3s ease;
    }
`, document.styleSheets[0].cssRules.length);
