/**
 * Script Utama Website Resmi XII TJKT 2 SMKN 9 Surakarta
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. NAVBAR SCROLL EFFECT
     Menambahkan class 'scrolled' pada Navbar ketika halaman discroll ke bawah.
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     2. MOBILE MENU TOGGLE (HAMBURGER MENU)
     Membuka dan menutup menu navigasi pada layar HP.
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Menutup menu mobile ketika salah satu link navigasi diklik
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  /* ==========================================================================
     3. ANIMASI SCROLL (FADE-UP INTERSECTION OBSERVER)
     Memberikan efek fade-up halus pada elemen saat masuk ke viewport.
     ========================================================================== */
  const fadeElements = document.querySelectorAll('.fade-up');

  const observerOptions = {
    threshold: 0.15, // Elemen muncul saat 15% bagiannya terlihat di layar
    rootMargin: "0px 0px -50px 0px"
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Hentikan observasi setelah animasi berjalan
      }
    });
  }, observerOptions);

  fadeElements.forEach(element => {
    scrollObserver.observe(element);
  });

  /* ==========================================================================
     4. BACK TO TOP BUTTON
     Menampilkan tombol kembali ke atas ketika posisi scroll > 300px.
     ========================================================================== */
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================================================
     5. LIGHTBOX MODAL GALLERY
     Menampilkan gambar berukuran penuh saat salah satu gambar galeri diklik.
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const galleryTriggers = document.querySelectorAll('.lightbox-trigger');

  galleryTriggers.forEach(img => {
    img.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxImg.src = img.src;
    });
  });

  // Menutup Lightbox saat tombol (X) diklik
  lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  // Menutup Lightbox saat area di luar gambar diklik
  lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
      lightbox.style.display = 'none';
    }
  });

});