/* ============================================================
   Academic Homepage — Main JavaScript
   Language toggle, BibTeX, smooth scroll, nav highlight
   ============================================================ */

// --- Language switching ---
let currentLang = 'en';

function setLang(lang) {
    currentLang = lang;
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-zh').classList.toggle('active', lang === 'zh');

    // Toggle elements with .en and .zh classes
    document.querySelectorAll('.en').forEach(el => {
        el.style.display = lang === 'en' ? '' : 'none';
    });
    document.querySelectorAll('.zh').forEach(el => {
        el.style.display = lang === 'zh' ? '' : 'none';
    });

    // Update data-en/data-zh text in nav links
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
        el.textContent = el.getAttribute('data-' + lang);
    });

    // Store preference
    try { localStorage.setItem('lang-pref', lang); } catch(e) {}
}

// --- Restore language preference on load ---
document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('lang-pref');
    if (saved === 'zh' || saved === 'en') {
        setLang(saved);
    }
});

// --- BibTeX toggle ---
function toggleBibtex(btn) {
    const pre = btn.parentElement.querySelector('.bibtex');
    if (pre) {
        pre.classList.toggle('hidden');
    }
}

// --- Navbar scroll highlight ---
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function highlightNav() {
        let scrollPos = window.scrollY + 100;
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    window.addEventListener('scroll', highlight, { passive: true });
});
