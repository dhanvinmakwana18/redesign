/* =========================================
   EcoSathi Premium — Frontend Logic
   ========================================= */

(() => {
  'use strict';

  // --- Mobile Menu ---
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Submenu toggle buttons
    navMenu.querySelectorAll('.submenu-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
      });
    });
  }

  // --- Load Collections in Live-Site Order ---
  async function loadCollections() {
    try {
      const response = await fetch('data/collections.json');
      const data = await response.json();
      const allCollections = data.collections.filter(c => c.handle !== 'frontpage');

      // Match live homepage order:
      // Row 1: Natural Face Packs, Natural Hair Packs, Natural Soaps, Natural Oral Care
      // Row 2: Bamboo & Wooden Products, Sustainable Home Essentials, Eco-Friendly Packaging, Natural Essential Oils
      const order = [
        'face-care',
        'natural-hair-packs',
        'natural-soaps',
        'natural-oral-care',
        'bamboo-wooden-products',
        'sustainable-home-essentials',
        'eco-friendly-packaging',
        'natural-essential-oils',
      ];

      const collections = order
        .map(handle => allCollections.find(c => c.handle === handle))
        .filter(Boolean);

      // Explicit local image filename mapping (matches copied assets)
      const imageMap = {
        'face-care': 'face-packs.png',
        'natural-hair-packs': 'hair-packs.png',
        'natural-soaps': 'soaps.png',
        'natural-oral-care': 'oral-care.png',
        'bamboo-wooden-products': 'bamboo-wooden.png',
        'sustainable-home-essentials': 'home-essentials.png',
        'eco-friendly-packaging': 'packaging.png',
        'natural-essential-oils': 'essential-oils.png',
      };

      // Collection URL mapping (live destinations)
      const urlMap = {
        'face-care': 'https://ecosathi.com/collections/face-care',
        'natural-hair-packs': 'https://ecosathi.com/collections/natural-hair-packs',
        'natural-soaps': 'https://ecosathi.com/collections/natural-soaps',
        'natural-oral-care': 'https://ecosathi.com/collections/natural-oral-care',
        'bamboo-wooden-products': 'https://ecosathi.com/collections/bamboo-wooden-products',
        'sustainable-home-essentials': 'https://ecosathi.com/collections/sustainable-home-essentials',
        'eco-friendly-packaging': 'https://ecosathi.com/collections/eco-friendly-packaging',
        'natural-essential-oils': 'https://ecosathi.com/collections/natural-essential-oils',
      };

      const grid = document.getElementById('collections-grid');
      if (!grid) return;

      grid.innerHTML = collections.map((collection, index) => {
        const imageFile = imageMap[collection.handle] || `${slugify(collection.handle)}.png`;
        const cardUrl = urlMap[collection.handle] || '#';
        return `
          <article class="collection-card" data-index="${index}">
            <a href="${cardUrl}" class="collection-link" target="_blank" rel="noopener">
              <img src="assets/images/collections/${imageFile}"
                   alt="${escapeHtml(collection.title)}"
                   class="collection-image"
                   loading="lazy"
                   onerror="this.style.display='none'; this.parentElement.querySelector('.collection-title-fallback').style.display='block';">
              <div class="collection-content">
                <h3 class="collection-title">${escapeHtml(collection.title)}</h3>
                <span class="collection-title-fallback" style="display:none;">${escapeHtml(collection.title)}</span>
              </div>
            </a>
          </article>
        `;
      }).join('');
    } catch (error) {
      console.error('Failed to load collections:', error);
      document.getElementById('collections-grid').innerHTML = `
        <p style="text-align:center; color:var(--color-text-muted);">
          Unable to load collections at this time.
        </p>
      `;
    }
  }

  // --- Helpers ---
  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // --- Initialize ---
  loadCollections();
})();