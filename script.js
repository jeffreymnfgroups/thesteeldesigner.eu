/**
 * TheSteelDesigner.eu - Main JavaScript
 * Handles lightbox, smooth scrolling, form handling, and interactions
 */

(function() {
  'use strict';

  // Initialize on DOM load
  document.addEventListener('DOMContentLoaded', function() {
    initYear();
    initSmoothScroll();
    initLightbox();
    initFormHandling();
    initNavbarScroll();
    initAccessibility();
  });

  /**
   * Set current year in footer
   */
  function initYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  /**
   * Smooth scrolling for anchor links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') {
          e.preventDefault();
          return;
        }

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Update URL without triggering scroll
          if (history.pushState) {
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  /**
   * Lightbox functionality for portfolio images
   */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxClose = document.querySelector('.lightbox-close');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (!lightbox || !lightboxImage) return;

    // Open lightbox on portfolio item click
    portfolioItems.forEach(item => {
      item.addEventListener('click', function() {
        const imageUrl = this.getAttribute('data-image');
        const title = this.getAttribute('data-title');
        
        if (imageUrl) {
          lightboxImage.src = imageUrl;
          lightboxImage.alt = title || 'Portfolio image';
          if (lightboxTitle) {
            lightboxTitle.textContent = title || '';
          }
          
          lightbox.classList.add('active');
          lightbox.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    // Close lightbox
    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lightboxImage.src = '';
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close on overlay click
    const overlay = document.querySelector('.lightbox-overlay');
    if (overlay) {
      overlay.addEventListener('click', closeLightbox);
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });

    // Prevent lightbox content click from closing
    const lightboxContent = document.querySelector('.lightbox-content');
    if (lightboxContent) {
      lightboxContent.addEventListener('click', function(e) {
        e.stopPropagation();
      });
    }
  }

  /**
   * Form handling and validation
   */
  function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Basic validation
      if (!data.name || !data.email || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
      }

      // Create mailto link
      const subject = encodeURIComponent(`Quote Request: ${data.service || 'General Inquiry'}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\n` +
        `Company: ${data.company || 'N/A'}\n` +
        `Email: ${data.email}\n` +
        `Country: ${data.country || 'N/A'}\n` +
        `Service: ${data.service || 'N/A'}\n\n` +
        `Message:\n${data.message}`
      );
      
      const mailtoLink = `mailto:contact@thesteeldesigner.eu?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      showNotification('Opening your email client...', 'success');
      
      // Reset form after a delay
      setTimeout(() => {
        this.reset();
      }, 1000);
    });
  }

  /**
   * Show notification message
   */
  function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
      existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'error' ? '#dc3545' : '#25D366'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 8px 30px rgba(34, 34, 34, 0.2);
      z-index: 3000;
      animation: slideIn 0.3s ease-out;
      max-width: 300px;
      font-size: 0.875rem;
    `;

    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);
  }

  /**
   * Navbar scroll behavior
   */
  function initNavbarScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    const scrollThreshold = 100;

    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;

      if (currentScroll > scrollThreshold) {
        header.style.boxShadow = '0 2px 20px rgba(34, 34, 34, 0.08)';
        header.style.background = 'rgba(247, 247, 245, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
      } else {
        header.style.boxShadow = 'none';
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
      }

      lastScroll = currentScroll;
    });
  }

  /**
   * Accessibility enhancements
   */
  function initAccessibility() {
    // Keyboard navigation for CTA button
    const ctaButton = document.getElementById('cta');
    if (ctaButton) {
      ctaButton.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    }

    // Skip to main content link (if needed)
    const skipLink = document.createElement('a');
    skipLink.href = '#hero';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 0;
      background: #222222;
      color: white;
      padding: 0.5rem 1rem;
      text-decoration: none;
      z-index: 10000;
      border-radius: 0 0 4px 0;
    `;
    skipLink.addEventListener('focus', function() {
      this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
      this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add ARIA labels to interactive elements
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
      const title = item.getAttribute('data-title') || `Portfolio item ${index + 1}`;
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', `View ${title} in lightbox`);
      item.setAttribute('tabindex', '0');
      
      item.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });
  }

  // Add CSS animations for notifications
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

})();

