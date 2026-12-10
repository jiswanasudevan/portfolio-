/* ============================================================
   HEADER — sticky header, mobile menu, scroll-spy nav
   ============================================================ */
(function () {
  const header = document.getElementById('siteHeader');
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileClose = document.getElementById('mobileClose');
  const body = document.body;

  /* ---------- open / close mobile menu ---------- */
  function openMenu() {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('active');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileOverlay.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('active');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileOverlay.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    if (mobileMenu.classList.contains('open')) closeMenu();
    else openMenu();
  });
  mobileClose.addEventListener('click', closeMenu);
  mobileOverlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });

  /* ---------- mobile menu: close, then smooth-scroll to the section ---------- */
  mobileMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      setTimeout(function () {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) history.replaceState(null, '', href);
      }, 220);
    });
  });

  /* ---------- sticky header style + active link (scroll spy) ---------- */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link'));

  // sections in page order -> the nav item they belong to
  const spyMap = [
    ['home', 'home'],
    ['services', 'services'],
    ['portfolio', 'portfolio'],
    ['about', 'about'],
    ['tools', 'about'],
    ['testimonials', 'about'],
    ['achievements', 'about'],
    ['faq', 'about'],
    ['contact', 'contact']
  ];

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 20);

    const offset = header.offsetHeight + 120;
    let current = 'home';
    spyMap.forEach(function (pair) {
      const el = document.getElementById(pair[0]);
      if (el && el.getBoundingClientRect().top <= offset) current = pair[1];
    });
    setActive(current);
  }

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  onScroll();

  /* ---------- close menu on resize to desktop ---------- */
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (window.innerWidth > 860 && mobileMenu.classList.contains('open')) closeMenu();
    }, 150);
  });
})();

/* ============================================================
   PORTFOLIO — category tabs
   ============================================================ */
(function() {
      // ---------- PROJECT DATA ----------
      // Each category has exactly 4 projects with unique images, titles, descriptions.
      const projectsData = {
        seo: [
          {
            title: "E‑commerce SEO Overhaul",
            description: "Technical audit, on-page optimization and content strategy that boosted organic traffic by 187%.",
            image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEO"
          },
          {
            title: "Local SEO Domination",
            description: "Google Business Profile optimization and local citations for a multi‑location service brand.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEO"
          },
          {
            title: "SaaS Keyword Strategy",
            description: "Long‑tail keyword clustering and pillar pages for a B2B SaaS, resulting in 3x more MQLs.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEO"
          },
          {
            title: "International SEO",
            description: "Hreflang implementation and multilingual content for a global brand entering 5 new markets.",
            image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEO"
          }
        ],
        smm: [
          {
            title: "Luxury Brand Instagram",
            description: "Curated visual storytelling and influencer collaborations that grew followers by 220%.",
            image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SMM"
          },
          {
            title: "LinkedIn B2B Campaign",
            description: "Thought leadership content and employee advocacy program driving 500+ qualified leads.",
            image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SMM"
          },
          {
            title: "Viral TikTok Challenge",
            description: "User‑generated content campaign with 2.3M views and 45k new followers for a fashion brand.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SMM"
          },
          {
            title: "Community Management",
            description: "24/7 social listening and engagement for a gaming brand, boosting sentiment by 62%.",
            image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SMM"
          }
        ],
        sem: [
          {
            title: "Search Ads Restructure",
            description: "Rebuilt campaign structure and negative keywords, decreasing CPA by 34% while scaling.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEM"
          },
          {
            title: "Shopping Ads Expansion",
            description: "Product feed optimization and smart bidding for a retailer, achieving 5.2x ROAS.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEM"
          },
          {
            title: "Remarketing Funnel",
            description: "Multi‑channel remarketing sequence that recovered 28% of abandoned carts.",
            image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEM"
          },
          {
            title: "Competitor Conquesting",
            description: "Targeted competitor keywords and ad copy testing, increasing market share by 11%.",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "SEM"
          }
        ],
        content: [
          {
            title: "Fintech Blog Series",
            description: "12‑part educational series demystifying investing, driving 35k organic visits per month.",
            image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Content"
          },
          {
            title: "SaaS Whitepaper",
            description: "In‑depth research report with original data, used as a lead magnet generating 800+ downloads.",
            image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Content"
          },
          {
            title: "E‑book: Growth Playbook",
            description: "Comprehensive 40‑page guide with actionable strategies, increasing email signups by 47%.",
            image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Content"
          },
          {
            title: "Video Script Writing",
            description: "Product launch video scripts for a tech startup, achieving 1.2M views on YouTube.",
            image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Content"
          }
        ],
        google: [
          {
            title: "Performance Max Campaign",
            description: "Asset group optimization and audience signals for a retail brand, 4.8x ROAS.",
            image: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Google Ads"
          },
          {
            title: "YouTube Video Ads",
            description: "Skippable in‑stream campaign with compelling creative, 2.4M impressions and 12k clicks.",
            image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Google Ads"
          },
          {
            title: "Local Services Ads",
            description: "Google Guaranteed setup for a home services company, generating 150+ qualified calls.",
            image: "https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Google Ads"
          },
          {
            title: "Display Retargeting",
            description: "Dynamic remarketing with tailored creative, reducing cost per conversion by 29%.",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Google Ads"
          }
        ],
        meta: [
          {
            title: "Facebook Lead Gen Ads",
            description: "Lead form optimization and lookalike audiences, reducing CPL by 41% for a B2B client.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Meta Ads"
          },
          {
            title: "Instagram Story Ads",
            description: "Interactive polls and swipe‑up campaigns that increased brand awareness by 78%.",
            image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Meta Ads"
          },
          {
            title: "Advantage+ Shopping",
            description: "AI‑driven campaign for e‑commerce, delivering 6.1x ROAS during peak season.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Meta Ads"
          },
          {
            title: "Catalog Sales Ads",
            description: "Dynamic product ads with cross‑selling, increasing AOV by 22% for a fashion brand.",
            image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "Meta Ads"
          }
        ],
        wordpress: [
          {
            title: "Elementor Landing Page",
            description: "Custom, conversion‑focused landing page built with Elementor, increasing signups by 36%.",
            image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "WordPress"
          },
          {
            title: "WooCommerce Store",
            description: "Complete online store setup with payment gateway and inventory management.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "WordPress"
          },
          {
            title: "Speed Optimization",
            description: "Caching, image compression and CDN integration, improving PageSpeed score to 96.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "WordPress"
          },
          {
            title: "Custom Theme Dev",
            description: "Bespoke WordPress theme with ACF and custom post types for a creative agency.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
            categoryLabel: "WordPress"
          }
        ]
      };

      // ---------- DOM ELEMENTS ----------
      const tabs = document.querySelectorAll('.tab-btn');
      const cardsGrid = document.getElementById('cardsGrid');

      // ---------- RENDER FUNCTION ----------
      function renderCards(category) {
        const projects = projectsData[category];
        if (!projects) return;

        // Build HTML for all 4 cards
        let cardsHTML = '';
        projects.forEach((project) => {
          cardsHTML += `
            <div class="project-card" data-category="${category}">
              <div class="card-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <span class="category-badge">${project.categoryLabel}</span>
              </div>
              <div class="card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <span class="card-link">View project <i class="fas fa-arrow-right"></i></span>
              </div>
            </div>
          `;
        });

        cardsGrid.innerHTML = cardsHTML;
      }

      // ---------- UPDATE ACTIVE TAB & RENDER ----------
      function setActiveTabAndRender(clickedTab) {
        // remove active class from all tabs
        tabs.forEach(tab => tab.classList.remove('active'));
        // add active to clicked tab
        clickedTab.classList.add('active');
        // get category and render
        const category = clickedTab.dataset.category;
        renderCards(category);
      }

      // ---------- ATTACH CLICK LISTENERS (7 TABS) ----------
      tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          setActiveTabAndRender(tab);
        });
      });

      // ---------- INITIAL LOAD: SEO (first tab) ----------
      // Make sure the first tab is active (already has 'active' in HTML) and render its content.
      renderCards('seo');
    })();

/* ============================================================
   TOOLS — infinite carousel
   ============================================================ */
(function() {
      const track = document.getElementById('carouselTrack');
      if (!track) return;

      // duplicate the existing 8 cards once for seamless infinite loop
      const originalCards = Array.from(track.children);
      originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
      });

      // The animation uses translateX(-50%) which equals one full set width
      // Since we now have 16 cards (2 sets), -50% shifts exactly one set.
      // This creates a perfect loop.
    })();

/* ============================================================
   TESTIMONIALS — infinite carousel
   ============================================================ */
(function() {
      const track = document.getElementById('reviewTrack');
      if (!track) return;

      // Duplicate the 6 original cards once for a seamless infinite loop
      const originalCards = Array.from(track.children);
      originalCards.forEach(function(card) {
        const clone = card.cloneNode(true);
        // ensure aria labels stay correct (duplicates are decorative for screen readers)
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });

      // The CSS animation moves the track by -50%, which equals exactly
      // one full set of cards since we duplicated them once.
      // This creates a perfect, seamless loop.
    })();

/* ============================================================
   FAQ — accordion
   ============================================================ */
(function() {
      const faqItems = document.querySelectorAll('.faq-item');

      faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');

        questionBtn.addEventListener('click', () => {
          const isCurrentlyActive = item.classList.contains('active');

          // close all items (accordion behaviour)
          faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
            const btn = otherItem.querySelector('.faq-question');
            btn.setAttribute('aria-expanded', 'false');
            // reset icon to plus
            const icon = btn.querySelector('.faq-icon i');
            if (icon) {
              icon.className = 'fas fa-plus';
            }
          });

          // if clicked item was not active, open it
          if (!isCurrentlyActive) {
            item.classList.add('active');
            questionBtn.setAttribute('aria-expanded', 'true');
            const icon = questionBtn.querySelector('.faq-icon i');
            if (icon) {
              icon.className = 'fas fa-plus'; // rotation handles visual change
            }
          }
        });
      });
    })();

/* ============================================================
   CONTACT — form → WhatsApp
   ============================================================ */
(function() {
      const form = document.getElementById('contactForm');
      const statusEl = document.getElementById('formStatus');
      const WHATSAPP_NUMBER = '919207456017'; // country code + number (no + or spaces)

      function showStatus(message, isError = false) {
        statusEl.textContent = message;
        statusEl.classList.add('show');
        statusEl.classList.toggle('error', isError);
        // auto-hide after a while
        clearTimeout(showStatus._timer);
        showStatus._timer = setTimeout(() => {
          statusEl.classList.remove('show');
        }, 6000);
      }

      form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();

        // basic validation
        if (!name || !phone || !email) {
          showStatus('Please fill in all fields before submitting.', true);
          return;
        }

        // simple email pattern check
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          showStatus('Please enter a valid email address.', true);
          return;
        }

        // Build the WhatsApp message
        const message =
          `New Contact Form Submission:%0A%0A` +
          `*Name:* ${encodeURIComponent(name)}%0A` +
          `*Phone:* ${encodeURIComponent(phone)}%0A` +
          `*Email:* ${encodeURIComponent(email)}`;

        // WhatsApp API URL (wa.me)
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        // Show success message and reset form
        showStatus('Opening WhatsApp with your details...', false);

        // Optional: reset form after a brief delay
        setTimeout(() => {
          form.reset();
        }, 800);
      });
    })();

/* ============================================================
   FOOTER — year + back to top
   ============================================================ */
(function() {
      // auto-update copyright year
      const yearEl = document.getElementById('year');
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }

      // smooth back-to-top
      const backToTop = document.getElementById('backToTop');
      if (backToTop) {
        backToTop.addEventListener('click', function(e) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    })();
