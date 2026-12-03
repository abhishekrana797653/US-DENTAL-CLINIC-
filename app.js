document.addEventListener('DOMContentLoaded', () => {
  // 1. Staggered Scroll Reveal + Animated Stat Counters
  const staggerContainers = '.dd2-spec-grid, .dd2-steps, .dd2-intl-grid, .dd2-srv-grid, .dd2-team-grid, .dd2-test-grid, .dd2-highlights-grid, .dd-shorts-grid';
  document.querySelectorAll(staggerContainers).forEach((grid) => {
    grid.querySelectorAll('[data-reveal]').forEach((item, idx) => {
      item.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
    });
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // Animated Stat Counters
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const raw = el.textContent.trim();
    const match = raw.match(/^([\d,]+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1].replace(/,/g, ''), 10);
    const suffix = match[2] || '';
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString('en-US') + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const statEls = document.querySelectorAll('.dd2-hero-stat-val, .dd2-stat-big');
  if ('IntersectionObserver' in window) {
    const statObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    statEls.forEach((el) => statObs.observe(el));
  }

  // 2. Sticky Navbar Shadow + Scroll Progress + Active Nav Highlight
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.dd-nv-links > li > a.dd-nv-link');
  const trackedSections = ['home', 'about', 'services', 'testimonials', 'results', 'faq', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScrollUpdate = () => {
    const scrollY = window.scrollY;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollY > 12);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
    let currentId = 'home';
    const offset = scrollY + 160;
    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= offset) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', isMatch);
    });
  };
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  // 3. Mobile Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('is-open');
    });
    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
    });
    document.addEventListener('pointerdown', (e) => {
      if (mobileDrawer.classList.contains('is-open') && !e.target.closest('#navbar')) {
        mobileDrawer.classList.remove('is-open');
      }
    });
  }

  // 4. Hero Photo Carousel
  const slides = document.querySelectorAll('.dd2-hero-slide');
  const dots = document.querySelectorAll('[data-hero-dot]');
  let heroIdx = 0;

  const setHeroSlide = (idx) => {
    heroIdx = idx % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === heroIdx));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === heroIdx));
  };

  if (slides.length > 0) {
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        setHeroSlide(Number(dot.dataset.heroDot));
      });
    });
    setInterval(() => setHeroSlide(heroIdx + 1), 4600);
  }

  // 5. Default Date Inputs to Today
  const todayISO = new Date().toISOString().split('T')[0];
  ['qbDate', 'mbDate'].forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.value = todayISO;
      input.min = todayISO;
    }
  });

  // 6. Quick Slot Picker Popover
  const slotTrigger = document.getElementById('slotTrigger');
  const slotPopover = document.getElementById('slotPopover');
  const slotText = document.getElementById('slotText');
  let selectedSlot = '11:30 AM';

  if (slotTrigger && slotPopover) {
    slotTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      slotPopover.classList.toggle('is-open');
    });

    slotPopover.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot;
        slotText.textContent = selectedSlot;
        slotPopover.querySelectorAll('[data-slot]').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        slotPopover.classList.remove('is-open');
      });
    });

    document.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('#quickBookWidget')) {
        slotPopover.classList.remove('is-open');
      }
    });
  }

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-shown'), 3600);
  };

  // Quick Booking Submit
  const qbSubmit = document.getElementById('qbSubmit');
  if (qbSubmit) {
    qbSubmit.addEventListener('click', () => {
      const name = (document.getElementById('qbName')?.value || '').trim();
      const phone = (document.getElementById('qbPhone')?.value || '').trim();
      const date = document.getElementById('qbDate')?.value || todayISO;
      if (!name || !phone) {
        showToast('Please enter your name and phone number to reserve a slot.');
        return;
      }
      showToast(`Slot reserved for ${name} on ${date} at ${selectedSlot}!`);
    });
  }

  // 7. Gallery Horizontal Scroll Controls
  const galTrack = document.getElementById('galTrack');
  const galPrev = document.getElementById('galPrev');
  const galNext = document.getElementById('galNext');
  if (galTrack && galPrev && galNext) {
    galPrev.addEventListener('click', () => {
      galTrack.scrollBy({ left: -380, behavior: 'smooth' });
    });
    galNext.addEventListener('click', () => {
      galTrack.scrollBy({ left: 380, behavior: 'smooth' });
    });
  }

  // 8. Interactive Before / After Comparison Slider
  const cases = [
    {
      beforeTitle: 'Midline Diastema & Enamel Discoloration',
      beforeDesc: 'Uneven tooth edges, visible gap, and worn incisal margins.',
      afterTitle: 'Symmetrical Natural B1 Smile Line',
      afterDesc: 'Hand-layered E-max porcelain veneers aligned to lip curvature.'
    },
    {
      beforeTitle: 'Severe Posterior Bone Loss & Missing Teeth',
      beforeDesc: 'Difficulty chewing and collapsed lower facial support.',
      afterTitle: 'Immediate Fixed Full-Arch Zirconia Bridge',
      afterDesc: '4 guided titanium implants restoring confident bite & aesthetics.'
    },
    {
      beforeTitle: 'Lower Arch Crowding & Deep Overbite',
      beforeDesc: 'Rotated incisors causing uneven enamel wear and plaque traps.',
      afterTitle: 'Aligned Bite After 8 Months of Clear Aligners',
      afterDesc: 'Completed with gentle laser brightening for a radiant finish.'
    }
  ];

  const baBox = document.getElementById('baBox');
  const baAfter = document.getElementById('baAfter');
  const baHandle = document.getElementById('baHandle');

  const setSliderPct = (pct) => {
    const clamped = Math.max(8, Math.min(92, pct));
    if (baAfter) baAfter.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    if (baHandle) {
      baHandle.style.left = `${clamped}%`;
      baHandle.setAttribute('aria-valuenow', Math.round(clamped));
    }
  };

  if (baBox && baHandle) {
    let dragging = false;
    const updateFromClientX = (clientX) => {
      const rect = baBox.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPct(pct);
    };

    baHandle.addEventListener('pointerdown', (e) => {
      dragging = true;
      baHandle.setPointerCapture(e.pointerId);
    });
    baBox.addEventListener('pointermove', (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
    });
    window.addEventListener('pointercancel', () => {
      dragging = false;
    });
    baBox.addEventListener('click', (e) => {
      updateFromClientX(e.clientX);
    });
  }

  document.querySelectorAll('[data-case]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const c = cases[Number(tab.dataset.case)];
      if (!c) return;
      document.querySelectorAll('[data-case]').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      document.getElementById('baBeforeTitle').textContent = c.beforeTitle;
      document.getElementById('baBeforeDesc').textContent = c.beforeDesc;
      document.getElementById('baAfterTitle').textContent = c.afterTitle;
      document.getElementById('baAfterDesc').textContent = c.afterDesc;
      setSliderPct(50);
    });
  });

  // 9. Appointment Booking Modal
  const bookingModal = document.getElementById('bookingModal');
  const mbService = document.getElementById('mbService');
  const openModal = (serviceName) => {
    if (!bookingModal) return;
    if (serviceName && mbService) {
      mbService.value = serviceName;
    }
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
  };
  const closeModal = () => {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  document.querySelectorAll('[data-book-service]').forEach((el) => {
    el.addEventListener('click', () => {
      openModal(el.dataset.bookService);
    });
  });

  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      if (mbService) mbService.value = link.dataset.service;
    });
  });

  document.getElementById('closeModal')?.addEventListener('click', closeModal);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  document.getElementById('modalBookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('mbName').value.trim();
    const service = document.getElementById('mbService').value;
    const date = document.getElementById('mbDate').value;
    const slot = document.getElementById('mbSlot').value;
    closeModal();
    showToast(`Confirmed! ${name}, your ${service} consultation is booked for ${date} at ${slot}.`);
    e.target.reset();
    document.getElementById('mbDate').value = todayISO;
  });

  // 10. Footer Quick Callback Form
  document.getElementById('footerQuickForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fqName').value.trim();
    showToast(`Thank you ${name}! Our clinic coordinator will call you back shortly.`);
    e.target.reset();
  });

  // 11. Clinic Story Shorts Modal
  const storyModal = document.getElementById('storyModal');
  document.querySelectorAll('[data-short-title]').forEach((card) => {
    card.addEventListener('click', () => {
      document.getElementById('storyTitle').textContent = card.dataset.shortTitle;
      document.getElementById('storyDesc').textContent = card.dataset.shortDesc;
      storyModal.classList.add('is-open');
      storyModal.setAttribute('aria-hidden', 'false');
    });
  });
  document.getElementById('closeStoryModal')?.addEventListener('click', () => {
    storyModal.classList.remove('is-open');
    storyModal.setAttribute('aria-hidden', 'true');
  });
  document.getElementById('storyBookBtn')?.addEventListener('click', () => {
    storyModal.classList.remove('is-open');
    openModal();
  });
  storyModal?.addEventListener('click', (e) => {
    if (e.target === storyModal) storyModal.classList.remove('is-open');
  });
});
