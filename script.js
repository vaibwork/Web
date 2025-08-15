/*
 * Main JavaScript file for Vaibwork Pvt Ltd website
 *
 * Responsible for basic interactivity such as mobile menu toggling,
 * accordion functionality on the About page and animated counters.
 * All scripts are executed after the DOM has fully loaded to
 * ensure elements are present before event listeners are attached.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks  = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Accordion functionality
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      item.classList.toggle('open');
      // Close other items to behave like a true accordion
      accordionItems.forEach(other => {
        if (other !== item) other.classList.remove('open');
      });
    });
  });

  // Animated counters
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const duration = 1500; // animation duration in ms
    const frameRate = 30;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;
    const count = () => {
      frame++;
      const progress = frame / totalFrames;
      const current = Math.round(target * progress);
      counter.innerText = current;
      if (frame < totalFrames) {
        setTimeout(count, frameRate);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    // Lazy trigger: animate when counter appears in viewport
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          count();
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(counter);
  });
});