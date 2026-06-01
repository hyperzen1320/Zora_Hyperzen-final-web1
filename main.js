/* ============================================
   ZORA HYPERZEN — Main Interactions
   Custom Cursor, Parallax, Reveals, Counters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Preloader ---
  const preloader = document.getElementById('preloader');
  
  function hidePreloader() {
    if (preloader && preloader.style.opacity !== '0') {
      preloader.style.opacity = '0';
      preloader.style.pointerEvents = 'none';
      setTimeout(() => preloader.style.display = 'none', 600);
    }
  }

  // Hide when fully loaded
  window.addEventListener('load', hidePreloader);

  // Safety fallback: Force hide preloader after 1.2 seconds under all conditions (e.g. if CDN is slow or blocked)
  setTimeout(hidePreloader, 1200);

  // --- Custom Cursor ---
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover)').matches) {
    let cx = 0, cy = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      cx = e.clientX;
      cy = e.clientY;
      cursorDot.style.left = cx + 'px';
      cursorDot.style.top = cy + 'px';
    });

    function updateRing() {
      ringX += (cx - ringX) * 0.12;
      ringY += (cy - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(updateRing);
    }
    updateRing();

    // Hover effects
    const hoverTargets = document.querySelectorAll('a, button, .service-card, .value-card, .industry-chip, .stat-card');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // --- Scroll Progress Bar ---
  const scrollProgress = document.querySelector('.scroll-progress');

  function updateScrollProgress() {
    const scrollY = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollY / docHeight : 0;
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    handleNavScroll();
  }, { passive: true });

  handleNavScroll();
  updateScrollProgress();

  // --- Mobile Navigation Toggle ---
  const navToggle = document.getElementById('nav-toggle');
  const navCenter = document.getElementById('nav-center');

  if (navToggle && navCenter) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navCenter.classList.toggle('open');
      document.body.style.overflow = navCenter.classList.contains('open') ? 'hidden' : '';
    });

    navCenter.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navCenter.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Active Nav Link Tracking ---
  const navAnchors = document.querySelectorAll('.nav-center a');
  const currentPath = window.location.pathname.toLowerCase();
  
  navAnchors.forEach((a) => {
    a.classList.remove('active');
    const href = a.getAttribute('href').toLowerCase();
    
    // Check if the current URL ends with the href, handles index.html fallback, local file:// schemes and vercel pretty urls
    if (currentPath.endsWith('/' + href) || 
        (currentPath.endsWith('/') && href === 'index.html') ||
        (currentPath === '' && href === 'index.html') ||
        (currentPath.includes(href.replace('.html', '')) && href !== 'index.html')) {
      a.classList.add('active');
    }
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // --- Counter Animation ---
  const counters = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2200;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(update);
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navH = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- CSS Parallax for Floating Shapes ---
  const floatShapes = document.querySelectorAll('.float-shape[data-speed]');

  function updateFloatParallax() {
    const scrollY = window.scrollY;
    floatShapes.forEach((shape) => {
      const speed = parseFloat(shape.dataset.speed) || 0;
      const rect = shape.parentElement.getBoundingClientRect();
      const parentCenter = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      const offset = (parentCenter - viewCenter) * speed;
      shape.style.transform = `translateY(${-offset}px)`;
    });
  }

  if (floatShapes.length > 0) {
    window.addEventListener('scroll', updateFloatParallax, { passive: true });
    updateFloatParallax();
  }

  // --- Tilt Effect on Service Cards ---
  const tiltCards = document.querySelectorAll('.service-card, .showcase-card, .solution-card, .product-card, .about-mv-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // --- Magnetic Buttons ---
  const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta-btn, .success-close-btn');

  magneticBtns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // --- Typing Effect ---
  const typingEl = document.querySelector('.typing-text');

  if (typingEl) {
    const phrases = [
      'Digital Products',
      'AI Solutions',
      'SaaS Platforms',
      'ML Models',
      'Brand Identities',
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 90;

    function typeLoop() {
      const phrase = phrases[phraseIndex];
      if (isDeleting) {
        typingEl.textContent = phrase.substring(0, --charIndex);
        speed = 40;
      } else {
        typingEl.textContent = phrase.substring(0, ++charIndex);
        speed = 90;
      }

      if (!isDeleting && charIndex === phrase.length) {
        speed = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 500;
      }

      setTimeout(typeLoop, speed);
    }

    setTimeout(typeLoop, 1600);
  }

  // --- Parallax sections (subtle Y shift on scroll) ---
  const parallaxSections = document.querySelectorAll('[data-parallax-section]');

  function updateSectionParallax() {
    const scrollY = window.scrollY;
    parallaxSections.forEach((section) => {
      const speed = parseFloat(section.dataset.parallaxSection) || 0;
      const rect = section.getBoundingClientRect();
      const offset = rect.top * speed;
      section.style.backgroundPositionY = `${offset}px`;
    });
  }

  if (parallaxSections.length > 0) {
    window.addEventListener('scroll', updateSectionParallax, { passive: true });
  }

  // --- Start Project Modal Interactions ---
  const modalOverlay = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const successClose = document.getElementById('success-close');
  const projectForm = document.getElementById('project-start-form');
  const formSuccessCard = document.getElementById('form-success-card');
  const startProjectBtns = document.querySelectorAll('.start-project-btn');

  // Open modal
  function openModal() {
    if (modalOverlay) {
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      // Reset form and success card
      if (projectForm) {
        projectForm.style.display = 'block';
        projectForm.reset();
        // Reset service chips
        document.querySelectorAll('.service-chip').forEach(c => c.classList.remove('selected'));
        const hiddenServicesInput = document.getElementById('form-services');
        if (hiddenServicesInput) hiddenServicesInput.value = '';
      }
      if (formSuccessCard) formSuccessCard.style.display = 'none';
    }
  }

  // Close modal
  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Bind click on start project triggers
  startProjectBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Bind click on close buttons
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (successClose) successClose.addEventListener('click', closeModal);

  // Click outside to close
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Esc key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  // --- Interactive Service Chips Toggle ---
  const serviceChips = document.querySelectorAll('.service-chip');
  const formServicesInput = document.getElementById('form-services');

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      updateSelectedServices();
    });
  });

  function updateSelectedServices() {
    const selectedChips = document.querySelectorAll('.service-chip.selected');
    const selectedValues = Array.from(selectedChips).map(c => c.dataset.value);
    if (formServicesInput) {
      formServicesInput.value = selectedValues.join(', ');
    }
  }

  // --- Form Success State Renderer with robust mailto fallback ---
  function showSuccessState(isMailtoFallback, dataObj) {
    if (projectForm) {
      projectForm.style.transition = 'opacity 0.3s ease';
      projectForm.style.opacity = '0';
      setTimeout(() => {
        projectForm.style.display = 'none';
        projectForm.style.opacity = '1';
        
        if (formSuccessCard) {
          formSuccessCard.style.display = 'block';
          
          const successIcon = formSuccessCard.querySelector('.success-icon');
          const successTitle = formSuccessCard.querySelector('h3');
          const successText = formSuccessCard.querySelector('p');
          const successBtn = document.getElementById('success-close');
          
          if (isMailtoFallback && dataObj) {
            // Construct mailto link
            const emailTo = "zorahyperzen@gmail.com";
            const subject = encodeURIComponent("New Project Inquiry — Zora Hyperzen");
            
            let bodyText = `Hi Zora Hyperzen Team,\n\nI would like to start a project with you. Here are my project requirements:\n\n`;
            bodyText += `• Name: ${dataObj.name}\n`;
            bodyText += `• Email: ${dataObj.email}\n`;
            bodyText += `• Company: ${dataObj.company || 'N/A'}\n`;
            bodyText += `• Services Needed: ${dataObj.services}\n`;
            bodyText += `• Project Budget: ${dataObj.budget}\n\n`;
            bodyText += `Description of Project:\n${dataObj.message}\n\n`;
            bodyText += `Best regards,\n${dataObj.name}`;
            
            const mailtoUrl = `mailto:${emailTo}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
            
            if (successIcon) {
              successIcon.textContent = '✉';
              successIcon.style.background = 'rgba(26, 90, 245, 0.1)';
              successIcon.style.color = 'var(--accent)';
            }

            const accessKeyVal = projectForm.querySelector('input[name="access_key"]')?.value;
            const isKeyMissing = !accessKeyVal || accessKeyVal === 'YOUR_ACCESS_KEY_HERE';

            if (isKeyMissing) {
              if (successTitle) successTitle.textContent = 'Setup Auto-Emails';
              if (successText) {
                successText.innerHTML = `To send form submissions <strong>completely automatically in the background</strong>, get a free Access Key from <a href="https://web3forms.com" target="_blank" style="color:var(--accent);text-decoration:underline;font-weight:600">web3forms.com</a> and paste it into <code>index.html</code> (line 567).<br><br>Until then, click below to open your mail client and send it directly to <strong>zorahyperzen@gmail.com</strong>!`;
              }
            } else {
              if (successTitle) successTitle.textContent = 'Inquiry Compiled!';
              if (successText) {
                successText.innerHTML = `Our automatic serverless gateway is currently offline for maintenance, so we have compiled your details into a ready-to-send email. Click below to open your mail client and send it directly to <strong>zorahyperzen@gmail.com</strong>!`;
              }
            }
            
            if (successBtn) {
              successBtn.textContent = '🚀 Open Email Client';
              successBtn.className = 'btn-primary success-close-btn mailto-btn';
              
              // Remove old listeners and set action
              const newBtn = successBtn.cloneNode(true);
              successBtn.parentNode.replaceChild(newBtn, successBtn);
              newBtn.addEventListener('click', () => {
                window.location.href = mailtoUrl;
                closeModal();
              });
            }
          } else {
            // Standard success card
            if (successIcon) {
              successIcon.textContent = '✓';
              successIcon.style.background = 'rgba(46, 204, 113, 0.1)';
              successIcon.style.color = '#2ecc71';
            }
            if (successTitle) successTitle.textContent = 'Inquiry Sent Automatically!';
            if (successText) {
              successText.innerHTML = `Thank you for reaching out to Zora Hyperzen Innovation. Your details have been transmitted securely in the background. Our tech experts will contact you via email within 24 hours to schedule a discovery call.`;
            }
            if (successBtn) {
              successBtn.textContent = 'Back to Site';
              successBtn.className = 'btn-primary success-close-btn';
              
              const newBtn = successBtn.cloneNode(true);
              successBtn.parentNode.replaceChild(newBtn, successBtn);
              newBtn.addEventListener('click', closeModal);
            }
          }
        }
      }, 300);
    }
  }

  // --- Form submission via AJAX (Web3Forms API for Automatic Background Delivery) ---
  if (projectForm) {
    projectForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check if at least one service chip is selected
      const selectedChips = document.querySelectorAll('.service-chip.selected');
      if (selectedChips.length === 0) {
        alert('Please select at least one service needed for your project.');
        return;
      }

      const submitBtn = projectForm.querySelector('.form-submit-btn');
      const originalBtnHtml = submitBtn.innerHTML;

      // Show submitting loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Sending... <span style="display:inline-block;width:12px;height:12px;border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:spin 0.6s linear infinite;vertical-align:middle;margin-left:8px"></span>`;

      // Gather form data
      const formData = new FormData(projectForm);
      const dataObj = {};
      formData.forEach((value, key) => {
        dataObj[key] = value;
      });

      const accessKey = dataObj.access_key;
      const isKeyMissing = !accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE';

      // If key is missing, immediately go to mailto fallback rather than making a failing fetch
      if (isKeyMissing) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        showSuccessState(true, dataObj);
        return;
      }

      // Structure request for Web3Forms API
      const web3Data = {
        access_key: accessKey,
        name: dataObj.name,
        email: dataObj.email,
        company: dataObj.company || 'N/A',
        services: dataObj.services,
        budget: dataObj.budget,
        message: dataObj.message,
        subject: dataObj.subject || "New Project Request — Zora Hyperzen",
        from_name: dataObj.from_name || "Zora Hyperzen Portal"
      };

      fetch("https://api.web3forms.com/submit", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(web3Data)
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('API server returned error status: ' + response.status);
        }
        return response.json();
      })
      .then(data => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;

        if (data.success === 'true' || data.success === true) {
          showSuccessState(false);
        } else {
          throw new Error('API returned unsuccessful response');
        }
      })
      .catch(error => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        console.warn('Form API delivery failed, triggering mailto compiler fallback:', error);
        
        // Show mailto success card
        showSuccessState(true, dataObj);
      });
    });
  }

  // --- Advanced Testimonial Showcase Selector Logic ---
  const selectorItems = document.querySelectorAll('.selector-item');
  const showcaseCard = document.getElementById('showcase-card');
  const showcaseGlow = document.getElementById('showcase-glow');
  const showcaseText = document.getElementById('showcase-text');
  const showcaseName = document.getElementById('showcase-name');
  const showcaseRole = document.getElementById('showcase-role');

  const testimonialsData = [
    {
      name: "Elena Rostova",
      role: "Co-founder & CTO, NexusFlow",
      text: `"Zora Hyperzen transformed our product vision into a jaw-dropping WebGL experience. Their automation solutions halved our onboarding workflow time. A world-class team!"`,
      grad: "grad-1"
    },
    {
      name: "Marcus Vance",
      role: "VP of Operations, Aether Systems",
      text: `"The custom AI models built by Hyperzen have completely automated our document pipeline. The ROI was visible in the first month. Incredible precision and support."`,
      grad: "grad-2"
    },
    {
      name: "Sora Takahashi",
      role: "Founder, Hana E-Commerce",
      text: `"A masterclass in modern digital engineering. Our new scalable SaaS platform is lightning fast, handles thousands of checkout transactions, and looks stunning. Highly recommend!"`,
      grad: "grad-3"
    }
  ];

  if (selectorItems.length > 0 && showcaseCard) {
    selectorItems.forEach((item) => {
      const triggerActive = () => {
        if (item.classList.contains('active')) return;

        const idx = parseInt(item.dataset.index, 10);
        const data = testimonialsData[idx];

        // Remove active class from all selectors
        selectorItems.forEach(s => s.classList.remove('active'));
        item.classList.add('active');

        // Fade out active card content smoothly
        showcaseCard.classList.add('changing');

        setTimeout(() => {
          // Update contents
          if (showcaseText) showcaseText.textContent = data.text;
          if (showcaseName) showcaseName.textContent = data.name;
          if (showcaseRole) showcaseRole.textContent = data.role;

          // Update glow background color class
          if (showcaseGlow) {
            showcaseGlow.className = `display-glow-bg ${data.grad}`;
          }

          // Fade back in with smooth scaling
          showcaseCard.classList.remove('changing');
        }, 250);
      };

      item.addEventListener('click', triggerActive);
      item.addEventListener('mouseenter', triggerActive);
    });
  }

  // --- Dynamic cursor hovering registration ---
  function registerCursorHovers() {
    const newHoverTargets = document.querySelectorAll('.modal-close, .service-chip, .budget-option, .success-close-btn, .selector-item, a, button');
    newHoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }
  setTimeout(registerCursorHovers, 100);

  // --- Easter Egg: Triple Click Logo to open Secret Admin Console ---
  const logo = document.querySelector('.nav-logo');
  if (logo) {
    let clickCount = 0;
    let clickTimer = null;
    logo.addEventListener('click', (e) => {
      clickCount++;
      if (clickCount === 1) {
        clickTimer = setTimeout(() => {
          clickCount = 0;
        }, 1200);
      } else if (clickCount === 3) {
        e.preventDefault();
        clearTimeout(clickTimer);
        clickCount = 0;
        // Redirect secretly!
        window.location.href = 'hz-control-center-2026.html';
      }
    });
  }

  // --- Footer brand logo click redirect to Secret Admin Console ---
  const footerLogo = document.querySelector('.footer-brand a');
  if (footerLogo) {
    footerLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'hz-control-center-2026.html';
    });
  }

  // --- Dynamic Telemetry Sync Rebound Hooks ---
  document.addEventListener('hyperzen-rebound', () => {
    // 1. Re-bind mouse card tilts on updated elements
    const updatedCards = document.querySelectorAll('.service-card, .showcase-card, .solution-card, .product-card, .about-mv-card');
    updatedCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(600px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // 2. Re-bind custom cursor highlights
    registerCursorHovers();

    // 3. Immediately activate reveals for background-loaded components
    const dynamicReveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    dynamicReveals.forEach(el => el.classList.add('visible'));
    
    console.log("Hyperzen telemetry rebounds loaded.");
  });

});
