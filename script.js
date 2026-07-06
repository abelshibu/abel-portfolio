/* ==========================================================================
   ABEL SHIBU PORTFOLIO — SCRIPT
   Lean vanilla JS. No libraries. No dependencies.
   ========================================================================== */

(function () {
  'use strict';

  /* ── Splash Screen ────────────────────────────────────────────────────── */
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 800);
    }, 2500);
  }

  /* ── Project Data (for detail modal) ──────────────────────────────────── */
  const projects = [
    {
      title: 'CCTV VAPT Platform',
      problem: 'CCTV cameras and DVRs are frequently deployed with default credentials and unpatched firmware, leaving them exposed to exploitation. Manual security audits are slow and inconsistent.',
      solution: 'Built an automated vulnerability assessment and penetration testing platform that scans CCTV devices to identify exposed services, matches them against CVE databases, and uses ML-driven risk prediction to prioritize threats.',
      role: 'Lead Developer — designed the scanning architecture, built the FastAPI backend, integrated Nmap for service discovery, and trained the ML risk-scoring model.',
      outcome: 'Reduced assessment time from hours to minutes per device. Generates actionable PDF reports with risk ratings and remediation steps.',
      tech: ['Python', 'FastAPI', 'React', 'ML', 'Nmap', 'CVE Database'],
      github: 'https://github.com/abelshibu/Automated-Vulnerability-Assessment-and-Penetration-Testing-tool-for-CCTV-cameras-DVRs.git'
    },
    {
      title: 'Water Forecasting Web App',
      problem: 'Indian cities struggle with water resource planning due to lack of predictive tools for future demand based on population growth and seasonal patterns.',
      solution: 'Developed an ML-powered dashboard that forecasts future water requirements for cities using historical data, population trends, and reservoir capacity analysis with interactive visualizations.',
      role: 'ML Engineer & Frontend Developer — built the prediction model, designed the data visualization dashboard, and implemented the React frontend.',
      outcome: 'Enabled planners to forecast water needs up to 5 years ahead with visual reservoir capacity analysis.',
      tech: ['Python', 'ML', 'React', 'Data Visualization'],
      github: 'https://github.com/abelshibu/Forecasting-Future-Water-Requirements-and-Assessing-Storage-Capacities-in-Reservoirs.git'
    },
    {
      title: 'Agiss Trivia Quiz Game',
      problem: 'Wanted to create a fun, educational quiz experience with multiple categories, real-time scoring, and a responsive interface — entirely client-side.',
      solution: 'Built an interactive trivia application with dynamic question generation, category selection, score tracking, and immediate feedback on answers.',
      role: 'Solo Developer — designed and implemented the full application with vanilla web technologies.',
      outcome: 'Deployed on Netlify. Clean, fast, and works across all devices.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      demo: 'https://agisstriviaverse38.netlify.app/'
    },
    {
      title: 'Portfolio Website',
      problem: 'Needed a personal portfolio that stands out from template-based sites — something handcrafted, fast, and distinctive.',
      solution: 'Designed and built this portfolio from scratch with a dark-first aesthetic, warm copper accent palette, custom scroll animations, and zero framework dependencies.',
      role: 'Designer & Developer — every pixel, every line of code.',
      outcome: 'The site you are looking at right now. Fast, accessible, and under 50KB total CSS+JS.',
      tech: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'IoT-Based Crop Protection',
      problem: 'Stored agricultural produce is vulnerable to spoilage from temperature and moisture fluctuations, causing significant post-harvest losses.',
      solution: 'Designed an Arduino-based monitoring system with temperature and moisture sensors that detects adverse conditions and triggers automated alerts to farmers.',
      role: 'Hardware & Software Developer — assembled the sensor array, wrote the embedded C++ firmware, and built the alert notification system.',
      outcome: 'Prototype successfully detected and alerted on adverse storage conditions in real-time testing.',
      tech: ['Arduino', 'IoT Sensors', 'C++']
    },
    {
      title: 'Smart Pill Organizer',
      problem: 'Elderly patients frequently miss medication doses due to complex schedules and lack of timely reminders.',
      solution: 'Built an IoT-powered pill organizer with automated scheduling, LED/buzzer reminders, and mobile app notifications for caregivers.',
      role: 'Full-Stack IoT Developer — designed the hardware enclosure, wrote the firmware, and integrated mobile push notifications.',
      outcome: 'Working prototype demonstrated reliable medication reminders with caregiver notification functionality.',
      tech: ['Arduino', 'IoT', 'Mobile App Integration']
    },
    {
      title: 'VR IoT Laboratory',
      problem: 'Traditional hardware labs are expensive to maintain, present safety risks, and limit remote student learning access for IoT and circuitry experimentation.',
      solution: 'Developed a browser-based, immersive Virtual Reality simulation platform using WebXR and Three.js. Students can wire components, run real-time logic simulations, and visualize sensor data in an interactive 3D laboratory environment.',
      role: 'Lead Developer — designed the WebXR spatial interaction mechanics, built the modular circuit connection logic using Three.js, and integrated real-time state tracking.',
      outcome: 'Enabled fully interactive remote hardware testing. Reduced equipment requirements and provided safety-first testing environments with live circuit validations.',
      tech: ['React', 'Three.js', 'WebXR', 'IoT', 'CSS3', 'JavaScript'],
      demo: 'https://virtual-iot-lab.netlify.app/',
      video: 'https://drive.google.com/file/d/1y34gZ9qdm-jpulZAenzurw5G_u0vn4L7/view?usp=sharing'
    }
  ];

  /* ── Theme Toggle ─────────────────────────────────────────────────────── */
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeToggleIcon = document.getElementById('themeToggleIcon');
  const themeToggleText = document.getElementById('themeToggleText');

  // Default: light mode (added class). If dark mode was previously selected, apply it.
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.remove('light-mode');
    if (themeToggleText) themeToggleText.textContent = 'Light Mode';
    if (themeToggleIcon) {
      themeToggleIcon.className = 'fas fa-sun';
    }
  } else {
    body.classList.add('light-mode');
    if (themeToggleText) themeToggleText.textContent = 'Dark Mode';
    if (themeToggleIcon) {
      themeToggleIcon.className = 'fas fa-moon';
    }
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    if (isLight) {
      if (themeToggleText) themeToggleText.textContent = 'Dark Mode';
      if (themeToggleIcon) {
        themeToggleIcon.className = 'fas fa-moon';
      }
    } else {
      if (themeToggleText) themeToggleText.textContent = 'Light Mode';
      if (themeToggleIcon) {
        themeToggleIcon.className = 'fas fa-sun';
      }
    }
  });

  /* ── Mobile Menu ──────────────────────────────────────────────────────── */
  const menuToggle = document.getElementById('menuToggle');
  const menuIcon = document.getElementById('menuIcon');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuIcon.classList.replace(
      isOpen ? 'fa-bars' : 'fa-times',
      isOpen ? 'fa-times' : 'fa-bars'
    );
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuIcon.classList.replace('fa-times', 'fa-bars');
    });
  });

  /* ── Scroll Spy ───────────────────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksAll.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => spyObserver.observe(s));

  /* ── Scroll Reveal ────────────────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ── Typing Effect ────────────────────────────────────────────────────── */
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const phrases = [
      'Full-Stack Developer',
      'IoT Engineer',
      'AI/ML Enthusiast',
      'Problem Solver',
      'SIH 2024 Finalist'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
      if (!typedEl) return;
      const current = phrases[phraseIndex];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIndex--);
      } else {
        typedEl.textContent = current.substring(0, charIndex++);
      }

      let delay = isDeleting ? 30 : 60;

      if (!isDeleting && charIndex > current.length) {
        delay = 2000; // pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 400; // pause before next phrase
      }

      setTimeout(typeLoop, delay);
    }
    typeLoop();
  }

  /* ── Back to Top ──────────────────────────────────────────────────────── */
  const backBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  }, { passive: true });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Testimonial Carousel ─────────────────────────────────────────────── */
  const testimonials = document.querySelectorAll('.testimonial');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentSlide = 0;
  let autoSlideTimer;

  // Create dots
  testimonials.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dotsContainer.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    currentSlide = index;
    testimonials[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].classList.add('active');
    resetAutoSlide();
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % testimonials.length);
  }

  function prevSlide() {
    goToSlide((currentSlide - 1 + testimonials.length) % testimonials.length);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 6000);
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);
  resetAutoSlide();

  /* ── Project Detail Modal ─────────────────────────────────────────────── */
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalClose');

  function openProjectModal(index) {
    const p = projects[index];
    if (!p) return;

    let linksHTML = '';
    if (p.github) {
      linksHTML += `<a href="${p.github}" target="_blank" class="btn btn-outline"><i class="fab fa-github"></i> GitHub</a>`;
    }
    if (p.video) {
      linksHTML += `<a href="${p.video}" target="_blank" class="btn btn-outline"><i class="fas fa-video"></i> Video Demo</a>`;
    }
    if (p.demo) {
      linksHTML += `<a href="${p.demo}" target="_blank" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Live Demo</a>`;
    }

    modalBody.innerHTML = `
      <h3>${p.title}</h3>
      <h4>Problem</h4>
      <p>${p.problem}</p>
      <h4>Solution</h4>
      <p>${p.solution}</p>
      <h4>My Role</h4>
      <p>${p.role}</p>
      <h4>Outcome</h4>
      <p>${p.outcome}</p>
      <div class="modal-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
      ${linksHTML ? `<div class="modal-links">${linksHTML}</div>` : ''}
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open modal from card click or detail button
  document.querySelectorAll('.btn-detail').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openProjectModal(parseInt(btn.dataset.project));
    });
  });

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = card.dataset.project;
      if (idx !== undefined) openProjectModal(parseInt(idx));
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  /* ── Image Lightbox ───────────────────────────────────────────────────── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCloseBtn = document.getElementById('lightboxClose');

  document.querySelectorAll('.lightbox-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      lightboxImg.src = trigger.dataset.full || trigger.src || "";
      lightboxImg.alt = trigger.alt || trigger.dataset.alt || "Certificate preview";
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ── Keyboard: Escape closes overlays ─────────────────────────────────── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      if (modal.classList.contains('open')) closeModal();
    }
  });

  /* ── Skills Interactivity ─────────────────────────────────────────────── */
  const skillTags = document.querySelectorAll('.skill-node');
  const detailCard = document.getElementById('skillDetailCard');

  const skillsData = {
    python: {
      name: "Python",
      icon: "fab fa-python",
      level: "Core (Advanced)",
      percentage: 90,
      about: "Primary programming language for backends, custom security scripts, and data engineering pipelines. Experienced with clean coding standards, object-oriented concepts, and concurrency.",
      used: "Integrated across the CCTV VAPT Platform (scripting and analytics), Water Forecasting model pipelines, and Web Scraping pipelines."
    },
    javascript: {
      name: "JavaScript",
      icon: "fab fa-js",
      level: "Core (Advanced)",
      percentage: 85,
      about: "Primary frontend scripting language. Well-versed in asynchronous operations, DOM manipulation, state management, and modern ES6+ paradigms.",
      used: "Used extensively for the frontends of CCTV VAPT Platform, Water Forecasting dashboard, Agiss Trivia Quiz Game, and this portfolio."
    },
    html: {
      name: "HTML5",
      icon: "fab fa-html5",
      level: "Core (Advanced)",
      percentage: 95,
      about: "Semantic HTML5 markup. Essential foundation for building web applications that adhere to accessibility (a11y), clean structure, and strong SEO best practices.",
      used: "Used as structural layouts in CCTV VAPT Platform front-end, Agiss Trivia Quiz Game, and portfolio design."
    },
    css: {
      name: "CSS3",
      icon: "fab fa-css3-alt",
      level: "Core (Advanced)",
      percentage: 90,
      about: "Responsive layout systems (Flexbox, CSS Grid), native variables, keyframe animations, responsive design media queries, and themes management.",
      used: "Crafted layout structures, slide controllers, dark modes, and modular variables for this portfolio, VAPT, and the Trivia quiz application."
    },
    sql: {
      name: "SQL",
      icon: "fas fa-database",
      level: "Comfortable (Intermediate)",
      percentage: 75,
      about: "Database management including relational schema design, query structure planning, join statements optimizations, index definitions, and operations logic.",
      used: "Implemented in database modeling for IoT sensor logs, and full-stack application development workflows."
    },
    c: {
      name: "C",
      icon: "fa-solid fa-c",
      level: "Comfortable (Intermediate)",
      percentage: 75,
      about: "Structured, mid-level programming language. Solid understanding of memory allocation, pointers, compiler workflows, and system-level operations.",
      used: "B.Tech coursework, data structures implementations, and hardware firmware design validation."
    },
    java: {
      name: "Java",
      icon: "fab fa-java",
      level: "Comfortable (Intermediate)",
      percentage: 75,
      about: "Object-Oriented Programming (OOP) language. Experienced with class hierarchies, exception handling, data structures, and multi-threading models.",
      used: "B.Tech academic projects, algorithm practice, and basic back-end web development modules."
    },
    react: {
      name: "React",
      icon: "fab fa-react",
      level: "Core (Advanced)",
      percentage: 85,
      about: "Component-based architecture, modular hooks (useState, useEffect), structural state management, clean routing, virtualized DOM handling, and reusable UX patterns.",
      used: "Core framework for the CCTV VAPT Platform front-end dashboard, Water Forecasting Web App, and the Immersive VR IoT Laboratory simulations."
    },
    fastapi: {
      name: "FastAPI",
      icon: "fas fa-bolt",
      level: "Core (Advanced)",
      percentage: 85,
      about: "High-performance Python backend framework. Experienced with asynchronous routing, secure endpoint creation, dependency injection, and auto OpenAPI docs (Swagger).",
      used: "Developed the core backend server APIs for the CCTV VAPT Platform to enable multi-threaded scanner controls and reporting pipelines."
    },
    git: {
      name: "Git & GitHub",
      icon: "fab fa-git-alt",
      level: "Core (Advanced)",
      percentage: 90,
      about: "Distributed version control system. Proficient with repository architectures, branching layouts, push-pull requests, rebasing logic, conflicts resolution, and collaboration workflows.",
      used: "Used across all projects for remote collaboration, deployment versioning, and codebase tracking."
    },
    arduino: {
      name: "Arduino",
      icon: "fas fa-microchip",
      level: "Core (Advanced)",
      percentage: 90,
      about: "Physical computing and microcontrollers prototyping. Proficient in firmware compilation in C++, sensor integrations (serial ports, analog/digital), and hardware assemblies.",
      used: "Designed and built the Smart Pill Organizer, IoT-Based Crop Protection systems, and multiple prototypes for academic workshops."
    },
    vscode: {
      name: "VS Code",
      icon: "fa-solid fa-laptop-code",
      level: "Core (Advanced)",
      percentage: 95,
      about: "Primary Integrated Development Environment (IDE). Well-versed in workspace customization, shortcut productivity, extensions management, and multi-language linting/debugging configurations.",
      used: "Used for compiling and coding all frontend layouts, back-end servers, embedded IoT scripts, and configurations in this workspace."
    },
    render: {
      name: "Render",
      icon: "fa-solid fa-server",
      level: "Comfortable (Intermediate)",
      percentage: 75,
      about: "Cloud application hosting platform. Experienced with continuous deployment (CD) via GitHub integrations, environment variables routing, server logs auditing, and static site configurations.",
      used: "Deploying live FastAPI backends, database connections, and web-app frontends for portfolio reviews."
    },
    powerbi: {
      name: "Power BI",
      icon: "fa-solid fa-chart-column",
      level: "Comfortable (Intermediate)",
      percentage: 80,
      about: "Business intelligence and data visualization tool. Experienced with data importing, cleaning (Power Query), relational modeling, writing DAX expressions, and designing interactive executive dashboards.",
      used: "Built analytical dashboards for visualizing reservoir capacities and predicting water demand trends."
    },
    fullstack: {
      name: "Full-Stack Development",
      icon: "fas fa-layer-group",
      level: "Core (Advanced)",
      percentage: 90,
      about: "End-to-end web architectures, combining clean RESTful backend microservices, database schemas planning, and modular responsive client interfaces.",
      used: "Implemented in CCTV VAPT Platform (FastAPI + React), Water Forecasting Web App, and personal portfolio site designs."
    },
    iot: {
      name: "IoT (Internet of Things)",
      icon: "fas fa-microchip",
      level: "Core (Advanced)",
      percentage: 90,
      about: "Developing integrated hardware-software nodes, compiling microcontrollers (C++ code bases), reading/calibrating analog/digital sensors, and syncing records to backends.",
      used: "B.Tech CSE IoT Specialization core. Built Smart Pill Organizer with voice alerts, IoT Crop Protection, and Immersive VR IoT Lab."
    },
    aiml: {
      name: "AI / ML",
      icon: "fas fa-brain",
      level: "Comfortable (Intermediate)",
      percentage: 80,
      about: "Training and fine-tuning machine learning models, deploying predictive models, evaluating scores, and using Google Cloud Generative AI and prompt engineering APIs.",
      used: "Built risk classification algorithms in CCTV VAPT Platform, and urban demand predictions in Water Forecasting Web App."
    },
    cybersecurity: {
      name: "Cybersecurity",
      icon: "fas fa-user-shield",
      level: "Comfortable (Intermediate)",
      percentage: 80,
      about: "Vulnerability assessment, pen-testing strategies, automated vulnerability checking frameworks, studying CVEs databases, and securing web server configurations.",
      used: "Core pillar of the Automated CCTV VAPT Platform, auditing CCTV cameras and DVR vulnerabilities."
    }
  };

  if (skillTags.length > 0 && detailCard) {
    skillTags.forEach(tag => {
      tag.addEventListener('click', () => {
        // Toggle active state
        skillTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');

        const skillKey = tag.dataset.skill;
        const data = skillsData[skillKey];

        if (data) {
          // Render data in the card with micro-animation
          detailCard.innerHTML = `
            <div class="skill-detail-active">
              <div class="skill-detail-header">
                <i class="${data.icon}"></i>
                <h3>${data.name}</h3>
              </div>
              
              <div class="skill-proficiency-wrap">
                <div class="skill-proficiency-text">
                  <span>Proficiency</span>
                  <span>${data.level}</span>
                </div>
                <div class="skill-proficiency-bar-bg">
                  <div class="skill-proficiency-bar-fill" id="skillBarFill"></div>
                </div>
              </div>

              <div class="skill-detail-section">
                <h4>About the Skill</h4>
                <p>${data.about}</p>
              </div>

              <div class="skill-detail-section" style="margin-bottom: 0;">
                <h4>Where I Have Used It</h4>
                <p>${data.used}</p>
              </div>
            </div>
          `;

          // Animate progress bar fill width
          setTimeout(() => {
            const barFill = document.getElementById('skillBarFill');
            if (barFill) {
              barFill.style.width = `${data.percentage}%`;
            }
          }, 50);
        }
      });
    });
  }

  /* ── Gallery Slider ────────────────────────────────────────────────────── */
  const gallerySlider = document.getElementById('gallerySlider');
  const gallerySlides = document.querySelectorAll('.gallery-slide');
  const galleryDotsContainer = document.getElementById('gallerySliderDots');
  const prevGalleryBtn = document.getElementById('prevGallerySlide');
  const nextGalleryBtn = document.getElementById('nextGallerySlide');
  let currentGalleryIndex = 0;

  if (gallerySlides.length > 0) {
    // Generate dots
    gallerySlides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `gallery-dot${idx === 0 ? ' active' : ''}`;
      dot.addEventListener('click', () => showGallerySlide(idx));
      galleryDotsContainer.appendChild(dot);
    });

    const galleryDots = document.querySelectorAll('.gallery-dot');

    function showGallerySlide(index) {
      // Reset any flipped cards first
      document.querySelectorAll('.gallery-card-3d').forEach(c => c.classList.remove('flipped'));
      
      currentGalleryIndex = (index + gallerySlides.length) % gallerySlides.length;
      
      if (gallerySlider) {
        gallerySlider.style.transform = `translateX(-${currentGalleryIndex * 100}%)`;
      }

      gallerySlides.forEach((slide, idx) => {
        if (idx === currentGalleryIndex) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });

      galleryDots.forEach((dot, idx) => {
        if (idx === currentGalleryIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    if (prevGalleryBtn) {
      prevGalleryBtn.addEventListener('click', () => {
        showGallerySlide(currentGalleryIndex - 1);
      });
    }

    if (nextGalleryBtn) {
      nextGalleryBtn.addEventListener('click', () => {
        showGallerySlide(currentGalleryIndex + 1);
      });
    }

    // Toggle 3D flip card pages
    document.querySelectorAll('.btn-gallery-open').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.gallery-card-3d');
        if (card) {
          card.classList.add('flipped');
          startCardSlideshow(card);
        }
      });
    });

    document.querySelectorAll('.btn-gallery-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.gallery-card-3d');
        if (card) {
          card.classList.remove('flipped');
          stopCardSlideshow(card);
        }
      });
    });

    function startCardSlideshow(card) {
      stopCardSlideshow(card);
      const images = card.querySelectorAll('.story-slideshow-img');
      const wrap = card.querySelector('.story-slideshow-wrap');
      if (images.length <= 1) return;
      let idx = 0;
      const intervalId = setInterval(() => {
        images[idx].classList.remove('active');
        idx = (idx + 1) % images.length;
        images[idx].classList.add('active');
        if (wrap) {
          wrap.dataset.full = images[idx].src || images[idx].dataset.full || "";
        }
      }, 2500);
      card.dataset.intervalId = intervalId;
    }

    function stopCardSlideshow(card) {
      if (card.dataset.intervalId) {
        clearInterval(parseInt(card.dataset.intervalId));
        delete card.dataset.intervalId;
      }
      const images = card.querySelectorAll('.story-slideshow-img');
      const wrap = card.querySelector('.story-slideshow-wrap');
      images.forEach((img, idx) => {
        if (idx === 0) {
          img.classList.add('active');
          if (wrap) {
            wrap.dataset.full = img.src || img.dataset.full || "";
          }
        }
        else img.classList.remove('active');
      });
    }

    // Handles story tabs interaction
    document.querySelectorAll('.story-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const details = btn.closest('.story-details-col');
        if (!details) return;

        details.querySelectorAll('.story-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const targetTab = btn.dataset.tab;
        details.querySelectorAll('.story-tab-pane').forEach(p => {
          if (p.dataset.pane === targetTab) {
            p.classList.add('active');
          } else {
            p.classList.remove('active');
          }
        });
      });
    });
  }

  /* ── Smooth scroll for anchor links ───────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = this.getAttribute('href');
      if (target === '#') return;
      const el = document.querySelector(target);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
