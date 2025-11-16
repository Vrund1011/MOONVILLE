// Utility: scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-section').forEach((el) => observer.observe(el));

  const heroTypeEl = document.getElementById('heroType');
  let heroTypeText = '';
  if (heroTypeEl) {
    heroTypeText = heroTypeEl.textContent.trim();
    heroTypeEl.textContent = '';
  }

  function startHeroTypewriter() {
    if (!heroTypeEl || !heroTypeText) return;
    let index = 0;
    const speed = 80; // ms per character
    const step = () => {
      if (index <= heroTypeText.length) {
        heroTypeEl.textContent = heroTypeText.slice(0, index);
        index += 1;
        setTimeout(step, speed);
      }
    };
    step();
  }

  const introOverlay = document.getElementById('introOverlay');
  if (introOverlay) {
    const handleIntroEnd = () => {
      introOverlay.style.transition = 'opacity 0.35s ease';
      introOverlay.style.opacity = '0';
      introOverlay.style.pointerEvents = 'none';
      startHeroTypewriter();
      setTimeout(() => {
        if (introOverlay && introOverlay.parentElement) {
          introOverlay.parentElement.removeChild(introOverlay);
        }
      }, 380);
    };
    introOverlay.addEventListener('animationend', handleIntroEnd, { once: true });
  } else {
    startHeroTypewriter();
  }

  // Navbar mobile menu
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  const toggleMenu = () => {
    const open = mobileMenu.classList.contains('pointer-events-auto');
    if (open) {
      mobileMenu.classList.remove('pointer-events-auto', 'opacity-100', 'translate-y-0');
      mobileMenu.classList.add('pointer-events-none', 'opacity-0', '-translate-y-2');
    } else {
      mobileMenu.classList.remove('pointer-events-none', 'opacity-0', '-translate-y-2');
      mobileMenu.classList.add('pointer-events-auto', 'opacity-100', 'translate-y-0');
    }
  };
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', toggleMenu);
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', toggleMenu));
  }

  // Set current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // Booking form feedback
  const bookingForm = document.getElementById('bookingForm');
  const bookingMessage = document.getElementById('bookingMessage');
  if (bookingForm && bookingMessage) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      bookingMessage.textContent = 'We have received your details. Our reservations team will reach out shortly.';
      setTimeout(() => (bookingMessage.textContent = ''), 5000);
    });
  }

  // Contact form basic validation
  const contactForm = document.getElementById('contactForm');
  const contactMessage = document.getElementById('contactMessage');
  if (contactForm && contactMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      contactForm.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));

      const name = contactForm.elements['name'];
      const email = contactForm.elements['email'];
      const messageField = contactForm.elements['message'];

      if (!name.value.trim()) {
        name.parentElement.querySelector('.form-error').textContent = 'Please enter your name.';
        valid = false;
      }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.parentElement.querySelector('.form-error').textContent = 'Please enter a valid email.';
        valid = false;
      }
      if (!messageField.value.trim()) {
        messageField.parentElement.querySelector('.form-error').textContent = 'Please enter a message.';
        valid = false;
      }

      if (!valid) return;

      contactMessage.textContent = 'Thank you for reaching out. We will get back to you shortly.';
      contactForm.reset();
      setTimeout(() => (contactMessage.textContent = ''), 6000);
    });
  }

  // Rooms slider (mobile)
  const roomsTrack = document.querySelector('.rooms-track');
  const roomsDots = document.querySelectorAll('.rooms-dot');
  let roomsIndex = 0;
  const updateRoomsSlider = () => {
    if (!roomsTrack) return;
    roomsTrack.style.transform = `translateX(-${roomsIndex * 100}%)`;
    roomsDots.forEach((dot, idx) => {
      if (idx === roomsIndex) {
        dot.classList.add('rooms-dot-active');
      } else {
        dot.classList.remove('rooms-dot-active');
      }
    });
  };
  roomsDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      roomsIndex = idx;
      updateRoomsSlider();
    });
  });

  const setupRoomSlideshow = (elements, urls) => {
    if (!elements.length || !urls.length) return;
    let slideIndex = 0;
    const fadeDuration = 600;

    const applyBackground = (url) => {
      elements.forEach((el) => {
        el.style.backgroundImage = `url('${url}')`;
      });
    };

    applyBackground(urls[slideIndex]);

    setInterval(() => {
      elements.forEach((el) => el.classList.add('room-image-fade'));
      setTimeout(() => {
        slideIndex = (slideIndex + 1) % urls.length;
        applyBackground(urls[slideIndex]);
        elements.forEach((el) => el.classList.remove('room-image-fade'));
      }, fadeDuration);
    }, 6500);
  };

  const roomImagesPrimary = document.querySelectorAll('.room-image-primary');
  const roomImagesSecondary = document.querySelectorAll('.room-image-secondary');

  const roomSlideUrlsPrimary = [
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202301251418157550-fabb1e14838611eda1210a58a9feac02.jpg',
    'https://r1imghtlak.mmtcdn.com/c0322d3ef7a111edb4c80a58a9feac02.jpg',
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202301251418157550-fb331b6c838611ed97440a58a9feac02.jpg',
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/room-imgs/202301251418157550-7546-155d7d70841811ed9fa90a58a9feac02.jpg'
  ];

  const roomSlideUrlsSecondary = [
    'https://r1imghtlak.mmtcdn.com/2b8feef4fae011edb9150a58a9feac02.jpeg',
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202301251418157550-fadd540c838611ed9af30a58a9feac02.jpg',
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202301251418157550-fb37ad80838611edbcd80a58a9feac02.jpg',
    'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202301251418157550-472834c2838611ed96f40a58a9feac02.jpg'
  ];

  setupRoomSlideshow(roomImagesPrimary, roomSlideUrlsPrimary);
  setupRoomSlideshow(roomImagesSecondary, roomSlideUrlsSecondary);

  // Auto-advance testimonials
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let testimonialIndex = 0;
  const testimonialCount = testimonialDots.length;

  const updateTestimonialSlider = () => {
    if (!testimonialTrack) return;
    testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
    testimonialDots.forEach((dot, idx) => {
      if (idx === testimonialIndex) {
        dot.classList.add('testimonial-dot-active');
      } else {
        dot.classList.remove('testimonial-dot-active');
      }
    });
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex - 1 + testimonialCount) % testimonialCount;
      updateTestimonialSlider();
    });
    nextBtn.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex + 1) % testimonialCount;
      updateTestimonialSlider();
    });
  }

  let testimonialTimer = setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialCount;
    updateTestimonialSlider();
  }, 7000);

  [prevBtn, nextBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      clearInterval(testimonialTimer);
      testimonialTimer = setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % testimonialCount;
        updateTestimonialSlider();
      }, 7000);
    });
  });

  // Gallery lightbox
  const galleryButtons = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryImages = Array.from(galleryButtons).map((btn) => btn.querySelector('img').src);
  let lightboxIndex = 0;

  const openLightbox = (index) => {
    lightboxIndex = index;
    if (lightbox && lightboxImage) {
      lightboxImage.src = galleryImages[lightboxIndex];
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
    }
  };

  const showNext = () => {
    lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
    if (lightboxImage) lightboxImage.src = galleryImages[lightboxIndex];
  };
  const showPrev = () => {
    lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImage) lightboxImage.src = galleryImages[lightboxIndex];
  };

  galleryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.getAttribute('data-index') || '0', 10);
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Swipe support for gallery & testimonial slides (basic)
  const enableSwipe = (element, onSwipeLeft, onSwipeRight) => {
    if (!element) return;
    let startX = 0;
    let isDown = false;

    element.addEventListener('touchstart', (e) => {
      isDown = true;
      startX = e.touches[0].clientX;
    });
    element.addEventListener('touchmove', (e) => {
      if (!isDown) return;
      const diff = e.touches[0].clientX - startX;
      if (Math.abs(diff) > 60) {
        isDown = false;
        if (diff < 0) onSwipeLeft();
        else onSwipeRight();
      }
    });
    element.addEventListener('touchend', () => {
      isDown = false;
    });
  };

  enableSwipe(document.querySelector('.rooms-slider'), () => {
    roomsIndex = (roomsIndex + 1) % 3;
    updateRoomsSlider();
  }, () => {
    roomsIndex = (roomsIndex - 1 + 3) % 3;
    updateRoomsSlider();
  });

  enableSwipe(testimonialTrack, () => {
    testimonialIndex = (testimonialIndex + 1) % testimonialCount;
    updateTestimonialSlider();
  }, () => {
    testimonialIndex = (testimonialIndex - 1 + testimonialCount) % testimonialCount;
    updateTestimonialSlider();
  });

  enableSwipe(lightbox, showNext, showPrev);
});
