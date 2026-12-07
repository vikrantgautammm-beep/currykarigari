/* =========================================================
   CURRY KARIGARI® — MULTI-PAGE INTERACTIVE SCRIPT
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Curtain (Plays once per session for smooth multi-page navigation)
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hasVisited = sessionStorage.getItem('ck_visited');
    if (hasVisited) {
      preloader.style.display = 'none';
      document.querySelectorAll('.hero .reveal-up, .page-hero .reveal-up').forEach((el) => {
        el.classList.add('in-view');
      });
    } else {
      sessionStorage.setItem('ck_visited', 'true');
      setTimeout(() => {
        preloader.classList.add('done');
        document.querySelectorAll('.hero .reveal-up, .page-hero .reveal-up').forEach((el) => {
          el.classList.add('in-view');
        });
      }, 1250);
    }
  } else {
    document.querySelectorAll('.page-hero .reveal-up').forEach((el) => {
      el.classList.add('in-view');
    });
  }

  // 2. Navbar Scroll State
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Mobile Drawer Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleDrawer = (forceClose = false) => {
    if (!mobileDrawer || !menuToggle) return;
    const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  menuToggle?.addEventListener('click', () => toggleDrawer());
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(true));
  });

  // 4. IntersectionObserver for Scroll Reveals
  const revealEls = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => {
    if (!el.closest('.hero') && !el.closest('.page-hero')) {
      observer.observe(el);
    } else {
      el.classList.add('in-view');
    }
  });

  // 5. Tasting Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dishCards = document.querySelectorAll('.dish-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      dishCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-item', !match);
      });
    });
  });

  // 6. Tasting Notes Modal Data & Controls
  const dishData = {
    nihari: {
      eyebrow: 'ROYAL CURRIES • PREVIEW',
      title: 'Royal Mutton Nihari',
      img: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=1200&q=85',
      desc: 'Tender lamb shanks slow-cooked overnight in clarified ghee with saffron and warm whole spices until rich and melt-in-the-mouth.',
      spice: 'Saffron, Star Anise & Ginger',
      vessel: 'Copper Handi',
      pairing: 'Flaky Paratha & Pickled Onions',
    },
    makhani: {
      eyebrow: 'HOUSE CLASSIC • PREVIEW',
      title: 'Smoked Butter Chicken',
      img: 'https://images.unsplash.com/photo-1742599361498-79824d24e355?auto=format&fit=crop&w=1200&q=85',
      desc: 'Char-grilled tandoori chicken folded into a smooth, slow-simmered tomato butter gravy with roasted kasuri methi.',
      spice: 'Kasuri Methi & Green Cardamom',
      vessel: 'Charcoal Tandoor & Copper Pot',
      pairing: 'Garlic Butter Naan',
    },
    kebab: {
      eyebrow: 'LIVE GRILL • PREVIEW',
      title: 'Lamb Chops & Kebabs',
      img: 'https://images.unsplash.com/photo-1763951718950-c536b1295213?auto=format&fit=crop&w=1200&q=85',
      desc: 'Juicy marinated lamb chops and soft kebabs grilled over live charcoal, served hot with fresh mint chutney.',
      spice: 'Black Pepper, Clove & Smoked Garlic',
      vessel: 'Live Charcoal Grill',
      pairing: 'Roomali Roti & Mint Chutney',
    },
    rogan: {
      eyebrow: 'HERITAGE • PREVIEW',
      title: 'Mutton Rogan Josh',
      img: 'https://images.unsplash.com/photo-1773419808002-bab9e1f840a0?auto=format&fit=crop&w=1200&q=85',
      desc: 'Slow-cooked mutton in a rich, aromatic Kashmiri spice gravy — deeply flavorful without being overly spicy.',
      spice: 'Kashmiri Chilli, Fennel & Dry Ginger',
      vessel: 'Clay Handi',
      pairing: 'Jeera Rice or Butter Naan',
    },
    naan: {
      eyebrow: 'FRESH BREADS • PREVIEW',
      title: 'Garlic Butter Naan',
      img: 'https://images.unsplash.com/photo-1794336515860-c3584f85ded7?auto=format&fit=crop&w=1200&q=85',
      desc: 'Soft, blistered clay-oven naan brushed with roasted garlic and melted butter right before serving.',
      spice: 'Roasted Garlic & Kalonji Seeds',
      vessel: 'Clay Tandoor',
      pairing: 'Any Signature Curry',
    },
    dum: {
      eyebrow: 'DUM COOKED • PREVIEW',
      title: 'Lucknowi Mutton Biryani',
      img: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=1200&q=85',
      desc: 'Aged basmati rice layered with tender spiced mutton, fried onions, and saffron, slow-cooked in a sealed pot.',
      spice: 'Saffron, Cardamom & Nutmeg',
      vessel: 'Sealed Copper Deg',
      pairing: 'Garlic Raita',
    },
  };

  const modal = document.getElementById('dishModal');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpice = document.getElementById('modalSpice');
  const modalVessel = document.getElementById('modalVessel');
  const modalPairing = document.getElementById('modalPairing');
  const modalReserveBtn = document.getElementById('modalReserveBtn');

  const openModal = (key) => {
    const item = dishData[key];
    if (!item || !modal) return;
    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalSpice.textContent = item.spice;
    modalVessel.textContent = item.vessel;
    modalPairing.textContent = item.pairing;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-dish]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openDish));
  });

  modalClose?.addEventListener('click', closeModal);
  modalReserveBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 7. VIP Founding Guest List Form
  const vipForm = document.getElementById('vipForm');
  const guestPass = document.getElementById('guestPass');
  const passName = document.getElementById('passName');
  const passParty = document.getElementById('passParty');
  const passVibe = document.getElementById('passVibe');
  const passContact = document.getElementById('passContact');
  const passCode = document.getElementById('passCode');
  const resetFormBtn = document.getElementById('resetFormBtn');

  vipForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const contact = document.getElementById('guestContact').value.trim();
    const party = document.getElementById('partySize').value;
    const vibe = document.getElementById('diningVibe').value;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    passCode.textContent = `CK-VIP-${randomNum}`;
    passName.textContent = name || 'Guest';
    passParty.textContent = party;
    passVibe.textContent = vibe;
    passContact.textContent = contact;

    vipForm.hidden = true;
    guestPass.hidden = false;
  });

  resetFormBtn?.addEventListener('click', () => {
    vipForm.reset();
    guestPass.hidden = true;
    vipForm.hidden = false;
  });

  // 8. FAQ Accordion (Reserve Page)
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
});
