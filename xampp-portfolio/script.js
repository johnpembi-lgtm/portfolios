// XAMPP PHP/MySQL APIs
const API_BASE = './api/';

// Load stats
async function loadStats() {
    try {
        const res = await fetch(API_BASE + 'stats.php');
        const stats = await res.json();
        document.getElementById('stats-indicator').innerHTML = `👀 Visiteurs: ${stats.visitors} | Messages: ${stats.messages_count}`;
    } catch(e) {
        document.getElementById('stats-indicator').innerHTML = 'XAMPP/MySQL offline';
    }
}

// Load projects
async function loadProjects() {
    try {
        const res = await fetch(API_BASE + 'projects.php');
        const projects = await res.json();
        const grid = document.getElementById('projects-grid');
        grid.innerHTML = projects.map(p => `
            <div class="project-card">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <p><strong>Tech:</strong> ${p.tech}</p>
                <img src="assets/${p.image}" alt="${p.title}" onerror="this.src='assets/placeholder.jpg'">
                <div class="project-links">
                    <a href="#">Demo</a>
                    <a href="${p.github}" target="_blank">GitHub</a>
                </div>
            </div>
        `).join('') || '<p>Aucun projet (admin ajoutez !)</p>';
    } catch(e) {
        document.getElementById('projects-grid').innerHTML = '<p>DB offline - Vérifiez XAMPP</p>';
    }
}

// Load comments
async function loadComments() {
    try {
        const res = await fetch(API_BASE + 'comments.php');
        const comments = await res.json();
        document.getElementById('comments-list').innerHTML = comments.map(c => `
            <div class="comment">
                <strong>${c.name}</strong> <small>${c.created_at}</small>
                <p>${c.comment}</p>
            </div>
        `).join('') || '<p>Aucun commentaire</p>';
    } catch {}
}

// Contact form
document.getElementById('contact-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const formData = {
        name: e.target.querySelector('input[type="text"]').value,
        email: e.target.querySelector('input[type="email"]').value,
        message: e.target.querySelector('textarea').value
    };
    try {
        const res = await fetch(API_BASE + 'messages.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            alert('✅ Message sauvé MySQL !');
            e.target.reset();
            loadStats();
        }
    } catch {
        alert('❌ XAMPP/MySQL offline');
    }
});

// Comment form
document.getElementById('comment-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('comment-name').value,
        comment: document.getElementById('comment-text').value
    };
    if (!formData.name || !formData.comment) return;
    
    try {
        const res = await fetch(API_BASE + 'comments.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            e.target.reset();
            loadComments();
        }
    } catch {
        alert('❌ DB offline');
    }
});

// Theme + scroll (existing)
const themeToggle = document.getElementById('theme-toggle');
document.body.dataset.theme = 'dark'; // Default cyber dark

themeToggle.addEventListener('click', () => {
    document.body.dataset.theme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(a.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
    });
});

// Typing + init
const typedText = document.getElementById('typed-text');
const texts = ['CYBER HACKER', 'PENTEST EXPERT', 'DEV FULLSTACK'];
let textIdx = 0, charIdx = 0;

function typeWriter() {
    if (charIdx < texts[textIdx].length) {
        typedText.textContent += texts[textIdx][charIdx++];
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            charIdx = 0;
            typedText.textContent = '';
            textIdx = (textIdx + 1) % texts.length;
            typeWriter();
        }, 2000);
    }
}

// Load all on start
window.addEventListener('load', () => {
    typeWriter();
    loadStats();
    loadProjects();
    loadComments();
});

