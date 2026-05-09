    /**
     * Portfolio Website - Main JavaScript
     * Implements: Navigation, Scroll Animations, Project Details
     */

    document.addEventListener('DOMContentLoaded', () => {
      // ============================================
      // Mobile Navigation Toggle
      // ============================================
      const menuBtn = document.getElementById('menuBtn');
      const navLinks = document.getElementById('navLinks');

      menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        menuBtn.classList.toggle('is-open', isOpen);
        menuBtn.setAttribute('aria-expanded', isOpen);
      });

      // Close mobile menu when clicking a link
      navLinks.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('is-open');
          menuBtn.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // ============================================
      // Smooth Scroll for Navigation Links
      // ============================================
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href');
          if (href === '#') return;
          
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      });

      // ============================================
      // Scroll Reveal Animation
      // Uses IntersectionObserver for performance
      // ============================================
      const revealElements = document.querySelectorAll('.reveal');
      
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(el => revealObserver.observe(el));

      // ============================================
      // Active Navigation Link on Scroll
      // ============================================
      const sections = document.querySelectorAll('section[id]');
      const navLinkElements = document.querySelectorAll('.nav__link');

      const updateActiveNav = () => {
        let current = '';
        
        sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;
          
          if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
          }
        });

        navLinkElements.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
          }
        });
      };

      window.addEventListener('scroll', updateActiveNav);
      updateActiveNav();

      // ============================================
      // Project Detail Panels
      // ============================================
      const projectCards = document.querySelectorAll('.project-card');
      const projectDetails = document.querySelectorAll('.project-detail');
      const closeButtons = document.querySelectorAll('.project-detail__close');

      // Open project detail
      projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
          e.preventDefault();
          const projectId = card.dataset.project;
          const detailPanel = document.getElementById(`project-${projectId}`);
          
          if (detailPanel) {
            detailPanel.classList.add('is-active');
            document.body.style.overflow = 'hidden';
            detailPanel.scrollTop = 0;
          }
        });
      });

      // Close project detail
      closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          projectDetails.forEach(panel => {
            panel.classList.remove('is-active');
          });
          document.body.style.overflow = '';
        });
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          projectDetails.forEach(panel => {
            panel.classList.remove('is-active');
          });
          document.body.style.overflow = '';
        }
      });

      // ============================================
      // Navigation Background on Scroll
      // ============================================
      const nav = document.querySelector('.nav');
      
      const updateNavStyle = () => {
        if (window.scrollY > 50) {
          nav.style.borderBottomColor = 'var(--color-gray-200)';
        } else {
          nav.style.borderBottomColor = 'transparent';
        }
      };

      window.addEventListener('scroll', updateNavStyle);
      updateNavStyle();

      // ============================================
      // Initialize - Trigger initial animations
      // ============================================
      setTimeout(() => {
        document.querySelector('.hero__content').style.opacity = '1';
      }, 100);
    });
