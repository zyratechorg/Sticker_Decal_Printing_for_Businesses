const HEADER_HTML = `
<header class="global-header">
  <div class="container header-container">
    <a href="index.html" class="brand">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
      ApexPrint
    </a>
    
    <nav class="nav-links">
      <a href="index.html">Home</a>
      <a href="home-2.html">Home 2</a>
      <a href="about.html">About</a>
      <a href="products.html">Products</a>
      <a href="portfolio.html">Portfolio</a>
      <a href="contact.html">Contact</a>

      <!-- Mobile-only action row inside hamburger menu -->
      <div class="nav-mobile-actions">
        <button class="theme-toggle nav-theme-toggle" aria-label="Toggle Theme">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="moon-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          <span>Toggle Theme</span>
        </button>
        <button class="rtl-toggle nav-rtl-toggle" aria-label="Toggle RTL">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 11 21 7 17 3"/><line x1="21" y1="7" x2="9" y2="7"/><polyline points="7 21 3 17 7 13"/><line x1="15" y1="17" x2="3" y2="17"/></svg>
          <span>RTL</span>
        </button>
        <a href="signup.html" class="btn btn-primary nav-signup-btn" style="padding: 0.65rem 1.25rem; width: 100%; justify-content: center;">Sign Up</a>
      </div>
    </nav>
    
    <div class="header-actions">
      <button class="theme-toggle desktop-only-action" aria-label="Toggle Theme">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="moon-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
      </button>
      <button class="rtl-toggle desktop-only-action" aria-label="Toggle RTL">RTL</button>
      <a href="signup.html" class="btn btn-primary desktop-only-action" style="padding: 0.5rem 1rem;">Sign Up</a>
      
      <button class="mobile-toggle" aria-label="Menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
    </div>
  </div>
</header>
`;

const FOOTER_HTML = `
<footer class="global-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <a href="index.html" class="brand" style="color: white; margin-bottom: 1rem; display: inline-flex;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          ApexPrint
        </a>
        <p style="color: #9CA3AF; margin-bottom: 1.5rem; max-width: 300px;">
          Premium B2B sticker and decal printing services. High-quality materials, fast turnaround, and reliable bulk production for businesses worldwide.
        </p>
        <form style="display: flex; gap: 0.5rem;">
          <input type="email" placeholder="Email address" style="padding: 0.5rem; border-radius: 4px; border: none; flex: 1;">
          <button type="button" class="btn btn-primary" style="padding: 0.5rem 1rem;">Subscribe</button>
        </form>
      </div>
      
      <div class="footer-col">
        <h4>Products</h4>
        <ul>
          <li><a href="products.html">Product Labels</a></li>
          <li><a href="products.html">Barcode Stickers</a></li>
          <li><a href="products.html">Die-Cut Stickers</a></li>
          <li><a href="products.html">Window Decals</a></li>
          <li><a href="products.html">Packaging Labels</a></li>
        </ul>
      </div>
      
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="portfolio.html">Our Work</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      
      <div class="footer-col">
        <h4>Contact Us</h4>
        <ul style="color: #9CA3AF;">
          <li>1-800-APEX-PRT</li>
          <li>sales@apexprintworks.com</li>
          <li>123 Print Avenue, Industrial Park</li>
          <li>Monday - Friday, 9am - 6pm EST</li>
        </ul>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div>&copy; 2026 ApexPrint. All rights reserved.</div>
      <div style="display: flex; gap: 1rem; align-items: center;">
        <a href="#" aria-label="LinkedIn" style="display: flex;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
        <a href="#" aria-label="X (Twitter)" style="display: flex;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
        </a>
        <a href="#" aria-label="Instagram" style="display: flex;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
      </div>
      <div style="display: flex; gap: 1rem;">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms & Conditions</a>
      </div>
    </div>
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  // Inject Header and Footer if they are not explicitly excluded (like on Login/Signup pages)
  const hideGlobalNav = document.body.hasAttribute('data-hide-nav');
  
  if (!hideGlobalNav) {
    document.body.insertAdjacentHTML('afterbegin', HEADER_HTML);
    document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);
    document.body.style.paddingTop = '60px';
  }

  // Theme Toggle Helper
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('apex-theme', theme);
    
    const moonSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="moon-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    const sunSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sun-icon"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    
    document.querySelectorAll('.theme-toggle').forEach(toggle => {
      const span = toggle.querySelector('span');
      if (span) {
        toggle.innerHTML = `${theme === 'dark' ? sunSVG : moonSVG} <span>Toggle Theme</span>`;
      } else {
        toggle.innerHTML = theme === 'dark' ? sunSVG : moonSVG;
      }
    });
  }

  // RTL Toggle Helper
  function setDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('apex-dir', dir);
    
    const rtlSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="rtl-icon"><polyline points="17 11 21 7 17 3"/><line x1="21" y1="7" x2="9" y2="7"/><polyline points="7 21 3 17 7 13"/><line x1="15" y1="17" x2="3" y2="17"/></svg>`;
    
    document.querySelectorAll('.rtl-toggle').forEach(toggle => {
      const span = toggle.querySelector('span');
      if (span) {
        toggle.innerHTML = `${rtlSVG} <span>RTL</span>`;
      } else {
        toggle.innerHTML = rtlSVG;
      }
    });
  }

  // Check saved states on load
  const savedTheme = localStorage.getItem('apex-theme') || 'light';
  setTheme(savedTheme);

  const savedDir = localStorage.getItem('apex-dir') || 'ltr';
  setDirection(savedDir);

  // Setup click event delegation for theme and RTL toggle actions
  document.addEventListener('click', (e) => {
    const themeToggle = e.target.closest('.theme-toggle');
    if (themeToggle) {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    }

    const rtlToggle = e.target.closest('.rtl-toggle');
    if (rtlToggle) {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      setDirection(newDir);
    }
  });

  // Mobile Nav Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('is-open', isOpen);
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('is-open');
      });
    });
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
  });

  // Active Nav Link Highlighter
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Back to Top Button
  const backToTopBtn = document.createElement('button');
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Back to Top');
  backToTopBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Password Visibility Toggle
  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
      const input = this.previousElementSibling;
      const eyeIcon = this.querySelector('.eye-icon');
      const eyeOffIcon = this.querySelector('.eye-off-icon');
      
      if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.style.display = 'none';
        eyeOffIcon.style.display = 'block';
      } else {
        input.type = 'password';
        eyeIcon.style.display = 'block';
        eyeOffIcon.style.display = 'none';
      }
    });
  });
});

