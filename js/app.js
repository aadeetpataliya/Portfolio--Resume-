/**
 * ETHAN CLARK INSPIRED PORTFOLIO & RESUME APPLICATION
 * Engineered for Aadeet Pataliya
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. Live Real-Time Clock Widget
  // =========================================================================
  const clockElement = document.getElementById('liveTimeClock');
  const tzElement = document.getElementById('liveTimeTz');

  function updateLiveClock() {
    const now = new Date();
    if (clockElement) {
      clockElement.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    }
    if (tzElement) {
      try {
        const timeZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const shortName = timeZoneName.split('/').pop().replace('_', ' ');
        tzElement.textContent = shortName.toUpperCase();
      } catch (e) {
        tzElement.textContent = 'LOCAL';
      }
    }
  }

  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // Set current copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================================
  // 2. Custom Cursor removed per design guidelines (native cursor is used)
  // =========================================================================

  // =========================================================================
  // 3. Header Scroll Effect & Active Section Tracker
  // =========================================================================
  const headerWrapper = document.getElementById('headerWrapper');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      headerWrapper?.classList.add('scrolled');
    } else {
      headerWrapper?.classList.remove('scrolled');
    }
  }, { passive: true });

  // IntersectionObserver for active section highlight
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          if (!href.startsWith('#')) return;
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach((sec) => sectionObserver.observe(sec));

  // =========================================================================
  // 4. Mobile Menu Drawer
  // =========================================================================
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // =========================================================================
  // 5. Project Filtering
  // =========================================================================
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');
  const projectCountDisplay = document.getElementById('projectCountDisplay');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const filterValue = pill.getAttribute('data-filter');
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (projectCountDisplay) {
        projectCountDisplay.textContent = visibleCount;
      }
    });
  });

  // =========================================================================
  // 6. Resume Tabs Switcher
  // =========================================================================
  const resumeTabBtns = document.querySelectorAll('.resume-tab-btn');
  const resumeTabPanels = document.querySelectorAll('.resume-tab-panel');

  resumeTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      resumeTabBtns.forEach((b) => b.classList.remove('active'));
      resumeTabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = `tab-${btn.getAttribute('data-tab')}`;
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // =========================================================================
  // 7. Interactive Form & Options Selection
  // =========================================================================
  function setupChipsGroup(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const chips = container.querySelectorAll('.form-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
      });
    });
  }

  setupChipsGroup('projectTypeChips');
  setupChipsGroup('budgetChips');

  const contactForm = document.getElementById('contactForm');
  const formStatusMsg = document.getElementById('formStatusMsg');
  const submitContactBtn = document.getElementById('submitContactBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtnSpan = submitContactBtn.querySelector('span');
      const originalText = submitBtnSpan ? submitBtnSpan.textContent : 'Send Message';

      if (submitBtnSpan) submitBtnSpan.textContent = 'Transmitting...';
      submitContactBtn.disabled = true;

      setTimeout(() => {
        if (submitBtnSpan) submitBtnSpan.textContent = 'Message Sent! ✓';
        if (formStatusMsg) {
          formStatusMsg.classList.add('success');
        }
        showToast('Message sent! Aadeet will respond within 24 hours.');
        contactForm.reset();

        setTimeout(() => {
          if (submitBtnSpan) submitBtnSpan.textContent = originalText;
          submitContactBtn.disabled = false;
        }, 3500);
      }, 900);
    });
  }

  // =========================================================================
  // 8. One-Click Copy Direct Email (Form & Thibaut Action Card & Floating Dock)
  // =========================================================================
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailTextEl = document.getElementById('emailAddressText');
  const thibautCopyEmailBtn = document.getElementById('thibautCopyEmailBtn');
  const thibautCopyEmailStatus = document.getElementById('thibautCopyEmailStatus');
  const dockCopyEmailBtn = document.getElementById('dockCopyEmailBtn');
  const dockCvBtn = document.getElementById('dockCvBtn');
  const openCallModalBtn = document.getElementById('openCallModalBtn');

  function copyDirectEmail(targetStatusEl, targetBtnEl) {
    const email = 'aadeetpataliyab@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Copied ${email} to clipboard!`);
      if (targetStatusEl) {
        const prevText = targetStatusEl.textContent;
        targetStatusEl.textContent = 'Email Copied! ✓';
        if (targetBtnEl) targetBtnEl.classList.add('copied');
        setTimeout(() => {
          targetStatusEl.textContent = prevText;
          if (targetBtnEl) targetBtnEl.classList.remove('copied');
        }, 2500);
      }
    }).catch(() => {
      showToast(`Email: ${email}`);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyDirectEmail(copyEmailBtn.querySelector('span'), copyEmailBtn);
    });
  }

  if (thibautCopyEmailBtn) {
    thibautCopyEmailBtn.addEventListener('click', () => {
      copyDirectEmail(thibautCopyEmailStatus, thibautCopyEmailBtn);
    });
  }

  if (dockCopyEmailBtn) {
    dockCopyEmailBtn.addEventListener('click', () => {
      copyDirectEmail(null, null);
    });
  }

  if (dockCvBtn) {
    dockCvBtn.addEventListener('click', () => {
      showResumeModal();
    });
  }

  // Book a Call Interactive Modal
  function showCallModal() {
    const callModalHtml = `
      <div class="modal-header">
        <div class="project-category" style="margin-bottom: 0.5rem;">Schedule &bull; 1-on-1 Consultation</div>
        <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 800; text-transform: uppercase;">Book a Call with Aadeet</h2>
        <p style="color: var(--text-secondary); margin-top: 0.5rem; line-height: 1.5;">
          Choose the call format that suits your project best. We can discuss scope, architectural decisions, design deliverables, or immediate availability.
        </p>
      </div>

      <div style="border-top: 1px solid var(--border-subtle); padding-top: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem;">
        <!-- Option 1: 15 min -->
        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 1.25rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
          <div>
            <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-primary);">15-Min Quick Intro &amp; Fit Call</div>
            <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Perfect for high-level introductions, timeline checks, and availability.</div>
          </div>
          <a href="https://calendly.com/" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 0.6rem 1.25rem; font-size: 0.82rem;">
            <span>Book 15 Min</span> &UpperRightArrow;
          </a>
        </div>

        <!-- Option 2: 30 min -->
        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 1.25rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
          <div>
            <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-primary);">30-Min Project Discovery &amp; Architecture Call</div>
            <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Deep dive into product requirements, tech stack evaluation, and project estimates.</div>
          </div>
          <a href="https://calendly.com/" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 0.6rem 1.25rem; font-size: 0.82rem;">
            <span>Book 30 Min</span> &UpperRightArrow;
          </a>
        </div>

        <div style="display: flex; gap: 0.75rem; align-items: center; justify-content: flex-end; margin-top: 0.5rem;">
          <button class="btn btn-secondary" onclick="document.getElementById('infoModal').classList.remove('open'); document.body.style.overflow='';" style="padding: 0.6rem 1.25rem; font-size: 0.82rem;">
            <span>Close</span>
          </button>
        </div>
      </div>
    `;
    openModal(callModalHtml);
  }

  if (openCallModalBtn) {
    openCallModalBtn.addEventListener('click', showCallModal);
  }

  // =========================================================================
  // 9. Case Studies & Résumé Modal System
  // =========================================================================
  const infoModal = document.getElementById('infoModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContentArea = document.getElementById('modalContentArea');
  const heroResumeModalBtn = document.getElementById('heroResumeModalBtn');
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');

  const caseStudyData = {
    kyros: {
      title: 'KYROS AI : Workflow Automation Platform',
      category: 'Creative Direction & Full-Stack Engineering',
      year: '2026',
      overview: 'Kyros AI was developed to transform complex neural graph operations and automated workflow orchestration into an intuitive, visually captivating web experience. The platform combines real-time data streaming, dynamic canvas controls, and sleek dark editorial design.',
      challenge: 'Presenting intricate SaaS functionality alongside rich visual branding often leads to slow loading times, DOM clutter, and fragmented user journeys across devices.',
      solution: 'Engineered a highly modular component pipeline with lightweight React micro-frontends, optimized WebGL background visualizations, and responsive grid layouts. The final platform achieved a 99+ Core Web Vitals score while supporting real-time collaborative canvas manipulation.',
      technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebSockets', 'Node.js']
    },
    noiri: {
      title: 'NOIRI : Cinematic Agency Showcase',
      category: 'Framer Development & WebGL',
      year: '2026',
      overview: 'An editorial digital showcase engineered to highlight cinematic media through seamless interactions, zero layout shifts, and high-performance dark layouts tailored for creative directors and luxury brands.',
      challenge: 'Working with high-resolution video and large photographic assets often causes slow initial load times, memory leaks, and stuttering scroll frame rates.',
      solution: 'Developed an intelligent progressive asset loading pipeline with adaptive bitrate media buffers, WebGL shader transitions, and GPU-accelerated motion choreography.',
      technologies: ['WebGL / Three.js', 'Framer Motion', 'Custom Shaders', 'Vite', 'Audio-reactive UI']
    },
    delane: {
      title: 'DELANE : High-Contrast Editorial Commerce',
      category: 'Design Systems & Next.js',
      year: '2025',
      overview: 'A high-contrast editorial portfolio engineered to present creative work through bold typography, responsive grid containers, and dynamic headless CMS integrations.',
      challenge: 'Maintaining razor-sharp typographic hierarchy and fluid breakpoint scaling while integrating real-time content updates from headless GraphQL endpoints.',
      solution: 'Created an atomic design system with custom CSS clamp calculations, strict accessibility compliance (WCAG 2.1 AAA), and instant server-side page hydration with Next.js.',
      technologies: ['Next.js', 'GraphQL', 'Tailwind CSS', 'Headless CMS', 'Figma Tokens']
    },
    soni: {
      title: 'SONI ARCHIVE : Experimental Spatial Exhibition',
      category: 'Spatial Design & Creative Coding',
      year: '2025',
      overview: 'An experimental digital archive exploring spatial rhythm and visual balance through organic, responsive grid layouts with custom fluid breakpoint containers.',
      challenge: 'Arranging non-standard asymmetrical grids often leads to responsiveness issues and chaotic alignment across mobile viewports.',
      solution: 'Constructed custom flexible layout containers with fluid aspect-ratio constraints and interactive cursor drag-to-pan galleries.',
      technologies: ['Creative Coding', 'CSS Grid Level 2', 'JavaScript ESNext', 'Canvas API']
    },
    pinevalley: {
      title: 'PINE VALLEY : Luxury Retreat Booking Experience',
      category: 'Full-Stack & E-Commerce',
      year: '2025',
      overview: 'A serene digital booking platform designed for luxury retreats, combining rich natural visuals with seamless reservation flows, room customizers, and secure payment processing.',
      challenge: 'Blending high-resolution scenery imagery with interactive reservation forms without sacrificing swift page speeds or mobile transaction conversion.',
      solution: 'Designed a friction-free step-by-step reservation state machine with Stripe Elements checkout, date-range collision detection, and automated transactional emails.',
      technologies: ['Node.js', 'PostgreSQL', 'Stripe API', 'React', 'Tailwind CSS']
    },
    yumiko: {
      title: 'YUMIKO : Boutique Studio Brand & Gallery',
      category: 'UI/UX & Web Showcase',
      year: '2024',
      overview: 'An intimate digital showcase designed for boutique studios, pairing warm editorial typography with seamless interactive gallery experiences and fluid motion.',
      challenge: 'Creating a portfolio structure that feels expressive and distinct while staying lightweight, maintainable, and effortlessly navigable.',
      solution: 'Built a bespoke portfolio template featuring custom fluid typographic scaling, smooth page transitions, and interactive photo lightbox states.',
      technologies: ['Framer', 'UI/UX Architecture', 'Typography Engineering', 'Micro-Interactions']
    }
  };

  function openModal(htmlContent) {
    if (modalContentArea && infoModal) {
      modalContentArea.innerHTML = htmlContent;
      infoModal.classList.add('open');
      infoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (infoModal) {
      infoModal.classList.remove('open');
      infoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  modalCloseBtn?.addEventListener('click', closeModal);
  infoModal?.addEventListener('click', (e) => {
    if (e.target === infoModal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && infoModal?.classList.contains('open')) {
      closeModal();
    }
  });

  // Attach case study modal buttons
  document.querySelectorAll('.project-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      const data = caseStudyData[projectId];
      if (!data) return;

      const techBadges = data.technologies.map(t => `<span class="project-tag">${t}</span>`).join(' ');

      const content = `
        <div class="modal-header">
          <div class="project-category" style="margin-bottom: 0.5rem;">${data.category} &bull; ${data.year}</div>
          <h2 style="font-size: clamp(1.8rem, 3.5vw, 2.5rem); font-weight: 800; letter-spacing: -0.03em; text-transform: uppercase;">${data.title}</h2>
        </div>
        <div style="border-top: 1px solid var(--border-subtle); padding-top: 1.25rem;">
          <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.08em;">Overview</h4>
          <p style="color: var(--text-secondary); line-height: 1.65; margin-bottom: 1.5rem;">${data.overview}</p>

          <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.08em;">The Challenge</h4>
          <p style="color: var(--text-secondary); line-height: 1.65; margin-bottom: 1.5rem;">${data.challenge}</p>

          <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.08em;">Solution &amp; Architecture</h4>
          <p style="color: var(--text-secondary); line-height: 1.65; margin-bottom: 1.5rem;">${data.solution}</p>

          <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.08em;">Technologies Used</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem;">${techBadges}</div>

          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <a href="${document.getElementById('contact') ? '#contact' : 'index.html#contact'}" class="btn btn-primary" onclick="document.getElementById('infoModal').classList.remove('open'); document.body.style.overflow='';">
              <span>Discuss Similar Project</span>
              &UpperRightArrow;
            </a>
          </div>
        </div>
      `;
      openModal(content);
    });
  });

  // Résumé modal button
  function showResumeModal() {
    const resumeContent = `
      <div class="modal-header">
        <div class="project-category" style="margin-bottom: 0.5rem;">Curriculum Vitae &bull; Professional Summary</div>
        <h2 style="font-size: 2.2rem; font-weight: 800; letter-spacing: -0.03em;">AADEET PATALIYA</h2>
        <p style="color: var(--text-secondary); margin-top: 0.5rem;">Digital Designer &amp; Senior Software Engineer</p>
      </div>

      <div style="border-top: 1px solid var(--border-subtle); padding-top: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <h4 style="font-size: 0.82rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.08em; margin-bottom: 0.4rem;">Professional Overview</h4>
          <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
            Software engineer and digital designer focused on full-stack web applications, refined frontend systems, and modern interaction design. Background documentation and historical milestones are currently being compiled.
          </p>
        </div>

        <div>
          <h4 style="font-size: 0.82rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.08em; margin-bottom: 0.6rem;">Focus Areas</h4>
          <ul style="color: var(--text-secondary); font-size: 0.92rem; display: flex; flex-direction: column; gap: 0.5rem; padding-left: 1.2rem; list-style: disc;">
            <li>Full-stack architectures &amp; modern component-driven frontends.</li>
            <li>Tactile interaction design, fluid motion, and accessible user experiences.</li>
            <li>Design systems, component libraries, and clean codebase practices.</li>
            <li>Work experience &amp; past client credentials documentation in progress.</li>
          </ul>
        </div>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem;">
          <button class="btn btn-primary" onclick="window.print()">
            <span>Print / Save PDF</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          </button>
          <a href="${document.getElementById('contact') ? '#contact' : 'index.html#contact'}" class="btn btn-secondary" onclick="document.getElementById('infoModal').classList.remove('open'); document.body.style.overflow='';">
            <span>Contact Directly</span>
          </a>
        </div>
      </div>
    `;
    openModal(resumeContent);
  }

  heroResumeModalBtn?.addEventListener('click', showResumeModal);
  downloadResumeBtn?.addEventListener('click', showResumeModal);

  // =========================================================================
  // 10. Reusable Toast Notification System
  // =========================================================================
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-dot"></span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Remove toast after delay
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }

  // Back to top smooth scroll
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =========================================================================
  // 11. RETRO-FUTURISTIC HARDWARE COMMAND CONSOLE & RADAR (THIBAUT.COOL STYLE)
  // =========================================================================
  let audioCtx = null;
  let isSoundEnabled = true;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Synthesize realistic mechanical keypress audio (transient snap + resonant thock body)
  function playMechanicalSound(isWide = false) {
    if (!isSoundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // 1. Transient click snap (filtered noise burst)
      const bufferSize = Math.floor(ctx.sampleRate * 0.012);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(isWide ? 2200 : 3400, now);
      noiseFilter.Q.setValueAtTime(3.5, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(isWide ? 0.35 : 0.45, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      whiteNoise.start(now);

      // 2. Body resonance "thock"
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      osc.type = isWide ? 'triangle' : 'sine';
      const startFreq = isWide ? 170 : 260;
      const endFreq = isWide ? 65 : 95;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.045);

      oscGain.gain.setValueAtTime(isWide ? 0.4 : 0.28, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.046);
    } catch (err) {
      // Audio not permitted or supported; silent fallback
    }
  }

  // Synthesize electronic sonar pulse for radar clicks
  function playSonarPing() {
    if (!isSoundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.28);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);
    } catch (e) { }
  }

  // Radar Scopes Animation Engine
  const radarCanvases = document.querySelectorAll('.radar-canvas');
  const radarInstances = [];

  class RadarController {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.angle = 0;
      this.sweepSpeed = 0.026;
      this.blips = [
        { angle: 0.85, dist: 0.65, alpha: 0 },
        { angle: 2.3, dist: 0.42, alpha: 0 },
        { angle: 4.1, dist: 0.78, alpha: 0 },
        { angle: 5.4, dist: 0.3, alpha: 0 },
      ];
      this.ripple = { active: false, radius: 0, maxRadius: 0, alpha: 0 };
      this.resize();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      this.width = rect.width || this.canvas.width;
      this.height = rect.height || this.canvas.height;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.radius = Math.min(this.width, this.height) / 2 - 2;
      this.cx = this.width / 2;
      this.cy = this.height / 2;
    }

    triggerPing() {
      this.ripple = {
        active: true,
        radius: 2,
        maxRadius: this.radius,
        alpha: 1.0
      };
      // Brighten blips
      this.blips.forEach(b => b.alpha = 1);
    }

    speedBurst() {
      this.sweepSpeed = 0.08;
      setTimeout(() => {
        this.sweepSpeed = 0.026;
      }, 2000);
    }

    draw() {
      const { ctx, cx, cy, radius } = this;
      if (!ctx || radius <= 0) return;

      ctx.clearRect(0, 0, this.width, this.height);

      // Deep CRT Background - Clean architectural dark
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#08090a';
      ctx.fill();

      // Range Rings - Clean subtle contrast
      const ringSteps = [0.25, 0.5, 0.75, 0.95];
      ringSteps.forEach(step => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * step, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Crosshairs - Subtle clean lines
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.95, cy);
      ctx.lineTo(cx + radius * 0.95, cy);
      ctx.moveTo(cx, cy - radius * 0.95);
      ctx.lineTo(cx, cy + radius * 0.95);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Sweeping beam trail (fading sector)
      const trailAngle = 0.65;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, this.angle - trailAngle, this.angle, false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
      ctx.fill();
      ctx.restore();

      // Sweeping Beam Line - Clean Phosphor Green
      const beamX = cx + Math.cos(this.angle) * radius;
      const beamY = cy + Math.sin(this.angle) * radius;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(beamX, beamY);
      ctx.strokeStyle = '#10b981';
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 6;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Update & Draw Blips - Clean Emerald
      this.blips.forEach(blip => {
        const angleDiff = Math.abs((this.angle % (Math.PI * 2)) - blip.angle);
        if (angleDiff < 0.08 || angleDiff > Math.PI * 2 - 0.08) {
          blip.alpha = 1.0;
        } else {
          blip.alpha = Math.max(0, blip.alpha - 0.008);
        }

        if (blip.alpha > 0.01) {
          const bx = cx + Math.cos(blip.angle) * (radius * blip.dist);
          const by = cy + Math.sin(blip.angle) * (radius * blip.dist);
          ctx.beginPath();
          ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(16, 185, 129, ${blip.alpha})`;
          ctx.shadowColor = '#10b981';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Expand Sonar Ripple if Active
      if (this.ripple.active) {
        ctx.beginPath();
        ctx.arc(cx, cy, this.ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${this.ripple.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        this.ripple.radius += 2.8;
        this.ripple.alpha -= 0.024;
        if (this.ripple.alpha <= 0 || this.ripple.radius >= this.ripple.maxRadius) {
          this.ripple.active = false;
        }
      }

      ctx.restore();

      // Advance Sweep Angle
      this.angle = (this.angle + this.sweepSpeed) % (Math.PI * 2);
    }
  }

  radarCanvases.forEach(canvas => {
    const radar = new RadarController(canvas);
    radarInstances.push(radar);
  });

  function renderRadars() {
    radarInstances.forEach(r => r.draw());
    requestAnimationFrame(renderRadars);
  }
  if (radarInstances.length > 0) {
    renderRadars();
    window.addEventListener('resize', () => {
      radarInstances.forEach(r => r.resize());
    });
  }

  // Handle Key Actions
  function executeKeyAction(action) {
    switch (action) {
      case 'home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'g3':
        radarInstances.forEach(r => r.speedBurst());
        window.open('https://github.com/aadeetpataliya', '_blank', 'noopener,noreferrer');
        showToast('Connected: GitHub Profile');
        break;
      case 'ig':
        window.open('https://www.instagram.com/aadeetpataliya/', '_blank', 'noopener,noreferrer');
        break;
      case 'email':
        copyDirectEmail(null, null);
        break;
      case 'hire': {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = 'index.html#contact';
        }
        break;
      }
      case 'x':
        window.open('https://x.com/AadeetPataliya', '_blank', 'noopener,noreferrer');
        break;
      case 'call':
        showCallModal();
        break;
      case 'dribbble':
        window.open('https://dribbble.com/', '_blank', 'noopener,noreferrer');
        break;
      case 'behance':
        window.open('https://behance.net/', '_blank', 'noopener,noreferrer');
        break;
      default:
        break;
    }
  }

  // Attach Keycap Listeners across both consoles
  const allKeycaps = document.querySelectorAll('.keycap');
  allKeycaps.forEach(key => {
    const action = key.getAttribute('data-action');
    const isWide = key.classList.contains('keycap-wide');

    key.addEventListener('mousedown', () => {
      playMechanicalSound(isWide);
      key.classList.add('is-pressed');
    });

    key.addEventListener('mouseup', () => {
      key.classList.remove('is-pressed');
    });

    key.addEventListener('mouseleave', () => {
      key.classList.remove('is-pressed');
    });

    key.addEventListener('click', (e) => {
      e.preventDefault();
      executeKeyAction(action);
    });

    // Touch support for mobile
    key.addEventListener('touchstart', () => {
      playMechanicalSound(isWide);
      key.classList.add('is-pressed');
    }, { passive: true });

    key.addEventListener('touchend', () => {
      key.classList.remove('is-pressed');
    }, { passive: true });
  });

  // Radar Screen Click: Trigger Sonar Ping
  document.querySelectorAll('.console-radar-module').forEach(module => {
    module.addEventListener('click', () => {
      playSonarPing();
      radarInstances.forEach(r => r.triggerPing());
      showToast('Sonar Pulse Transmitted // Ping Recv');
    });
  });

  // Sound Dial Toggles
  const soundToggleBtns = document.querySelectorAll('.sound-toggle-btn');
  const audioStatusText = document.getElementById('audioStatusText');

  soundToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      isSoundEnabled = !isSoundEnabled;
      soundToggleBtns.forEach(b => {
        b.classList.toggle('muted', !isSoundEnabled);
      });
      if (audioStatusText) {
        audioStatusText.textContent = isSoundEnabled ? 'AUDIO FX: ON' : 'AUDIO FX: MUTED';
        audioStatusText.style.color = isSoundEnabled ? '#10b981' : '#ef4444';
      }
      showToast(isSoundEnabled ? 'Mechanical Audio FX: Active' : 'Mechanical Audio FX: Muted');
      if (isSoundEnabled) {
        playMechanicalSound(false);
      }
    });
  });

  // Floating Dock Collapse/Expand Button
  const dockCollapseBtn = document.getElementById('dockCollapseBtn');
  const floatingDock = document.getElementById('floatingDock');

  dockCollapseBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    floatingDock?.classList.toggle('collapsed');
    playMechanicalSound(false);
  });

  // Scroll Sync: Hide floating dock when showcase section is in view
  const hardwareSection = document.getElementById('hardwareConsoleSection');
  if (hardwareSection && floatingDock) {
    const dockObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          floatingDock.classList.add('dock-hidden');
        } else {
          floatingDock.classList.remove('dock-hidden');
        }
      });
    }, { threshold: 0.15 });

    dockObserver.observe(hardwareSection);
  }

  // =========================================================================
  // 12. Campione 3D Hover Cards "SERVICES" Controller
  // =========================================================================
  const campioneCards = document.querySelectorAll('.campione-card-wrapper');
  const dynamicTitle = document.getElementById('campioneDynamicTitle');
  const hoverBadge = document.getElementById('campioneHoverBadge');
  const badgeText = document.getElementById('campioneBadgeText');
  const cardsHolder = document.getElementById('campioneCardsHolder');

  let titleTimeout = null;

  function updateCampioneHeader(serviceName, isHovered) {
    if (!dynamicTitle || !hoverBadge || !badgeText) return;

    clearTimeout(titleTimeout);
    dynamicTitle.classList.add('title-fading');

    titleTimeout = setTimeout(() => {
      if (isHovered && serviceName) {
        dynamicTitle.textContent = serviceName;
        badgeText.textContent = 'See Work';
        hoverBadge.classList.add('see-work-mode');
      } else {
        dynamicTitle.textContent = 'SERVICES';
        badgeText.textContent = 'Hover Cards';
        hoverBadge.classList.remove('see-work-mode');
      }
      dynamicTitle.classList.remove('title-fading');
    }, 120);
  }

  campioneCards.forEach((card) => {
    const serviceName = card.getAttribute('data-service') || 'SERVICES';

    card.addEventListener('mouseenter', () => {
      updateCampioneHeader(serviceName, true);
    });

    card.addEventListener('focus', () => {
      updateCampioneHeader(serviceName, true);
    });

    card.addEventListener('click', () => {
      const title = card.querySelector('.campione-card-title')?.textContent || serviceName;
      showToast(`Selected: ${title} | Let's collaborate!`);
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  cardsHolder?.addEventListener('mouseleave', () => {
    updateCampioneHeader(null, false);
  });

});


