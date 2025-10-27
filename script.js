/// ------------------- MÉGA-MENU -------------------
// Sélection des liens principaux
const compagnieLink = document.querySelector('.dropdown-toggle');
const lubrifiantsLink = document.querySelector('.dropdown-toggle-lubrifiants');
const produitsLink = document.querySelector('.dropdown-toggle-produits');
const durableLink = document.querySelector('.dropdown-toggle-durable');
const engagementsLink = document.querySelector('.dropdown-toggle-engagements');
const actualitesLink = document.querySelector('.dropdown-toggle-actualites');
const contactLink = document.querySelector('.dropdown-toggle-contact');

const megaMenu = document.querySelector('.mega-menu-fullscreen');
const closeBtn = document.querySelector('.close-menu');
const hero = document.querySelector('.hero'); // Hero

// Toutes les colonnes du méga-menu
const sections = document.querySelectorAll('.mega-menu-column');

// Fonction pour ouvrir une section principale du méga-menu
function openMegaMenu(sectionId) {
    sections.forEach(sec => sec.style.display = 'none'); // masquer toutes les colonnes
    document.getElementById(sectionId).style.display = 'block'; // afficher la colonne cliquée

    megaMenu.style.display = 'flex';
    setTimeout(() => megaMenu.classList.add('active'), 10);

    // Cacher le hero
    hero.style.display = 'none';
}

// Fonction pour fermer le méga-menu
function closeMegaMenu() {
    megaMenu.classList.remove('active');
    setTimeout(() => {
        megaMenu.style.display = 'none';
        // Réafficher le hero
        hero.style.display = 'flex';
    }, 300);
}

// Événements sur chaque lien principal
compagnieLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('compagnie-column'); });
lubrifiantsLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('lubrifiants-column'); });
produitsLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('produits-column'); });
durableLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('durable-column'); });
engagementsLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('engagements-column'); });
actualitesLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('actualites-column'); });
contactLink.addEventListener('click', e => { e.preventDefault(); openMegaMenu('contact-column'); });

// Fermer le menu en cliquant sur la croix ou le fond
[closeBtn, megaMenu].forEach(el => {
    el.addEventListener('click', e => {
        if (e.target === el) closeMegaMenu();
    });
});

// ------------------- SOUS-THEMES -------------------
// Sélection des liens et sections sous-thèmes
const submenuLinks = document.querySelectorAll('.submenu-link');
const submenuSections = document.querySelectorAll('.submenu-section');

submenuLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);

        if (!targetSection) return;

        // Si la section est déjà visible, la refermer et afficher le hero
        if (targetSection.classList.contains('active')) {
            targetSection.classList.remove('active');
            hero.style.display = 'flex';
        } else {
            // Masquer toutes les sections sous-thèmes
            submenuSections.forEach(sec => sec.classList.remove('active'));

            // Afficher uniquement la section cliquée
            targetSection.classList.add('active');
            targetSection.scrollIntoView({ behavior: 'smooth' });

            // Fermer le méga-menu
            megaMenu.classList.remove('active');
            megaMenu.style.display = 'none';

            // Cacher le hero
            hero.style.display = 'none';
        }
    });
});

