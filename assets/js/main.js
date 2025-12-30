/**
 * YAA GROUP INSTITUTIONAL WEBSITE
 * Minimal vanilla JavaScript for navigation interactivity
 */

(function() {
  'use strict';

  // Mobile menu toggle functionality
  function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileClose = document.querySelector('.mobile-nav-close');
    
    if (!menuToggle || !mobileNav) return;
    
    menuToggle.addEventListener('click', function() {
      mobileNav.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Focus trap - focus first link
      const firstLink = mobileNav.querySelector('a');
      if (firstLink) {
        setTimeout(() => firstLink.focus(), 100);
      }
    });
    
    if (mobileClose) {
      mobileClose.addEventListener('click', function() {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        menuToggle.focus();
      });
    }
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        menuToggle.focus();
      }
    });
    
    // Close when clicking outside
    mobileNav.addEventListener('click', function(e) {
      if (e.target === mobileNav) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Header scroll behavior
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll <= 0) {
        header.style.boxShadow = 'var(--shadow-sm)';
        return;
      }
      
      if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down - add more shadow for depth
        header.style.boxShadow = 'var(--shadow-md)';
      } else {
        // Scrolling up
        header.style.boxShadow = 'var(--shadow-sm)';
      }
      
      lastScroll = currentScroll;
    });
  }

  // Smooth scroll for anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Ignore empty anchors
        if (href === '#' || href === '#!') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          
          // Close mobile menu if open
          const mobileNav = document.querySelector('.mobile-nav');
          if (mobileNav && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
          }
          
          // Smooth scroll to target
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          
          // Update focus
          target.focus();
        }
      });
    });
  }

  // Form validation (basic)
  function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
      form.addEventListener('submit', function(e) {
        let isValid = true;
        
        // Check required fields
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
          if (!field.value.trim()) {
            isValid = false;
            field.classList.add('form-error');
            
            // Add error message if not exists
            if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('form-help')) {
              const errorMsg = document.createElement('span');
              errorMsg.className = 'form-help form-error';
              errorMsg.textContent = 'This field is required';
              field.parentNode.insertBefore(errorMsg, field.nextSibling);
            }
          } else {
            field.classList.remove('form-error');
            const errorMsg = field.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains('form-error')) {
              errorMsg.remove();
            }
          }
        });
        
        // Email validation
        const emailFields = form.querySelectorAll('input[type="email"]');
        emailFields.forEach(field => {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (field.value && !emailPattern.test(field.value)) {
            isValid = false;
            field.classList.add('form-error');
          }
        });
        
        if (!isValid) {
          e.preventDefault();
          
          // Focus first error field
          const firstError = form.querySelector('.form-error');
          if (firstError) {
            firstError.focus();
          }
        }
      });
      
      // Remove error styling on input
      const inputs = form.querySelectorAll('input, textarea, select');
      inputs.forEach(input => {
        input.addEventListener('input', function() {
          this.classList.remove('form-error');
          const errorMsg = this.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('form-error')) {
            errorMsg.remove();
          }
        });
      });
    });
  }

  // Highlight current page in navigation
  function initActiveNavigation() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-primary a, .mobile-nav-menu a');
    
    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      
      // Exact match or parent match
      if (linkPath === currentPath || 
          (currentPath.startsWith(linkPath) && linkPath !== '/')) {
        link.style.color = 'var(--color-accent)';
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // Initialize all features when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initMobileMenu();
    initHeaderScroll();
    initSmoothScroll();
    initFormValidation();
    initActiveNavigation();
  }

})();
