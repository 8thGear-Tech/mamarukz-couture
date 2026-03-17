 // ── MOBILE MENU ──
  function toggleMenu(el) {
    document.querySelector('.nav-links').classList.toggle('open');
    el.classList.toggle('active');
  }

  // style mobile open
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 900px) {
      .nav-links.open {
        display: flex !important;
        flex-direction: column;
        position: fixed;
        top: 70px; left: 0; right: 0;
        background: rgba(255,255,255,0.98);
        padding: 20px 5%;
        box-shadow: 0 8px 30px rgba(84,60,84,0.1);
        gap: 20px;
        z-index: 999;
      }
      .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px,5px); }
      .hamburger.active span:nth-child(2) { opacity: 0; }
      .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px,-5px); }
    }
  `;
  document.head.appendChild(style);

  // ── COLLECTIONS FILTER ──
  function showCollection(name, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const cards = document.querySelectorAll('.product-card');
    const labels = document.querySelectorAll('.collection-section-label');

    if (name === 'all') {
      cards.forEach(c => c.style.display = '');
      labels.forEach(l => l.style.display = '');
    } else {
      cards.forEach(c => {
        c.style.display = c.dataset.col === name ? '' : 'none';
      });
      labels.forEach(l => {
        l.style.display = l.dataset.col === name ? '' : 'none';
      });
    }
  }

  const galleries = {
    corporate: {
      title: 'The Young Corporate Dress',
      images: [
        './images/young corporate dress 1.jpg',
        './images/young corporate dress 2.png',
        './images/young corporate dress 3.png',
        './images/young corporate dress 4.png',
        './images/young corporate dress 5.png',
      ]
    },
    professional: {
      title: 'The Classy Professional Dress',
      images: [
        './images/classy professional dress (1).png',
        './images/classy professional dress (2).png',
        './images/classy professional dress (3).png',
        './images/classy professional dress 4.png',
        './images/classy professional dress 5.png',
        './images/classy professional dress 6.png',
      ]
    },
    mum: {
      title: 'The Chic Mum Dress',
      images: [
        './images/chic mom 3.png',
        './images/chic mom dress 1.png',
        './images/chic mom 2.png',
        './images/chic mom 4.png',
      ]
    }
  };

  function openGallery(name) {
    const data = galleries[name];
    document.getElementById('galleryTitle').textContent = data.title;
    const scroll = document.getElementById('galleryScroll');
    scroll.innerHTML = data.images.map(src => `
      <div class="gallery-item">
        <img src="${src}" alt="${data.title}" loading="lazy">
      </div>
    `).join('');
    document.getElementById('galleryModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeGallery() {
    document.getElementById('galleryModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('galleryModal').addEventListener('click', function(e) {
    if (e.target === this) closeGallery();
  });

  // ── FAQ ──
  function toggleFaq(btn) {
    const item = btn.parentElement;
    item.classList.toggle('open');
  }

  // ── SCROLL ANIMATION ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));