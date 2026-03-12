// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.dataset.theme = body.dataset.theme === 'light' ? 'dark' : 'light';
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Typing effect for hero
const text = "CYBERSECURITY HACKER";
const typedText = document.getElementById('typed-text');
let i = 0;

function typeWriter() {
    if (i < text.length) {
        typedText.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    } else {
        // Glow animation after typing
        typedText.style.animation = 'glow 2s infinite';
    }
}

window.addEventListener('load', typeWriter);

// Contact form - Backend
document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = {
        name: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        message: this.querySelector('textarea').value
    };
    try {
        const res = await fetch('/api/messages', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            alert('Message envoyé et sauvegardé !');
            this.reset();
        }
    } catch (err) {
        alert('Erreur envoi (lancez backend: cd backend && npm start)');
    }
});

// Load projects dynamic
async function loadProjects() {
    try {
        const res = await fetch('/api/projects');
        const projects = await res.json();
        const grid = document.querySelector('.projects-grid');
        grid.innerHTML = projects.map(p => `
            <div class="project-card">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <p><strong>Tech:</strong> ${p.tech}</p>
                <img src="assets/placeholder.jpg" alt="${p.title}">
                <div class="project-links">
                    <a href="#">Demo</a>
                    <a href="${p.github}">GitHub</a>
                </div>
            </div>
        `).join('');
    } catch {
        console.log('Backend offline - projects statiques');
    }
}

// Load comments
async function loadComments() {
    try {
        const res = await fetch('/api/comments');
        const comments = await res.json();
        // Add to page if comments section
    } catch {}
}

// Load on start
window.addEventListener('load', () => {
    loadProjects();
});


// Project card hover modal (simple)
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        alert('Détails projet: Ouvrez en modal complet ou lien externe.');
    });
});

