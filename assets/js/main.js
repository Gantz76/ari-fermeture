/* ===================================================
   ARI FERMETURE - Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar scroll effect --- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* --- Mobile menu toggle --- */
  const hamburger = document.getElementById('hamburger');
  const navWrapper = document.getElementById('navMenuWrapper');
  if (hamburger && navWrapper) {
    hamburger.addEventListener('click', () => {
      navWrapper.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navWrapper.classList.contains('open'));
      document.body.style.overflow = navWrapper.classList.contains('open') ? 'hidden' : '';
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navWrapper.classList.contains('open')) {
        navWrapper.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* --- FAQ Accordion --- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  /* --- Scroll Animations (IntersectionObserver) --- */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay || 0);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
    el.dataset.delay = (i % 4) * 80;
    observer.observe(el);
  });

  /* --- Devis Form --- */
  const devisForm = document.getElementById('devisForm');
  if (devisForm) {
    devisForm.addEventListener('submit', handleFormSubmit);
  }

  /* --- File upload display --- */
  const fileInput = document.getElementById('photoUpload');
  const fileLabel = document.getElementById('fileLabel');
  if (fileInput && fileLabel) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        const names = Array.from(fileInput.files).map(f => f.name).join(', ');
        fileLabel.textContent = `📎 ${names}`;
        fileLabel.style.color = 'var(--primary)';
      }
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Close mobile menu if open
        if (navWrapper) {
          navWrapper.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });
  });

  /* --- Quick devis button (scroll to form) --- */
  document.querySelectorAll('.scroll-to-form').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const form = document.getElementById('devis') || document.getElementById('devisSection');
      if (form) {
        const offset = 90;
        const top = form.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});

/* --- Form Handler --- */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('.form-submit');
  const originalText = submitBtn.innerHTML;

  // Validate required fields
  const required = form.querySelectorAll('[required]');
  let valid = true;
  required.forEach(field => {
    field.classList.remove('error');
    if (!field.value.trim()) {
      field.classList.add('error');
      field.style.borderColor = 'var(--error)';
      valid = false;
    } else {
      field.style.borderColor = '';
    }
  });

  if (!valid) {
    showToast('⚠️ Veuillez remplir tous les champs obligatoires.', 'error');
    return;
  }

  // Email validation
  const emailField = form.querySelector('[type="email"]');
  if (emailField) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value)) {
      emailField.style.borderColor = 'var(--error)';
      showToast('⚠️ Adresse email invalide.', 'error');
      return;
    }
  }

  // Loading state
  submitBtn.innerHTML = '⏳ Envoi en cours...';
  submitBtn.disabled = true;

  // Simulate sending (replace with real backend/emailjs)
  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Show success
    const formWrapper = form.closest('.form-card') || form.parentElement;
    const formContent = formWrapper.querySelector('.form-content') || form;
    const successMsg = formWrapper.querySelector('.form-success');

    if (successMsg) {
      formContent.style.display = 'none';
      successMsg.style.display = 'block';
    } else {
      form.reset();
    }

    showToast('✅ Votre demande a bien été envoyée !', 'success');
  }, 1800);
}

/* --- Toast Notification --- */
function showToast(message, type = 'success') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background = type === 'error' ? 'var(--error)' : 'var(--success)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}
