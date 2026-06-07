/* ==========================================================================
   PORTFOLIO INTERACTION LOGIC (HTML5 / CSS3 / ES6 JS)
   ========================================================================== */

// Set up PDF.js Worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initTheme();
    initTypingEffect();
    initMobileNav();
    initScrollReveal();
    initPdfRendering();
    initLightbox();
    initContactForm();
    initBackToTop();
});

/* ==========================================================================
   1. LOADING SCREEN LOADER
   ========================================================================== */
function initLoader() {
    const loadingScreen = document.getElementById('loading-screen');
    const loaderBar = document.getElementById('loader-bar');
    const statusText = document.querySelector('.loader-status');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Wait slightly for visual completion
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                // Remove from DOM layout after transition
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 400);
        }
        loaderBar.style.width = progress + '%';
        
        // Dynamic loading statuses
        if (progress > 30 && progress <= 60) {
            statusText.textContent = 'Analyzing algorithms...';
        } else if (progress > 60 && progress <= 85) {
            statusText.textContent = 'Rendering neural assets...';
        } else if (progress > 85) {
            statusText.textContent = 'Configuring details...';
        }
    }, 80);
}

/* ==========================================================================
   2. THEME MANAGER (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const theme = body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('portfolio-theme', theme);
    });
}

/* ==========================================================================
   3. TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
    const typedTextSpan = document.getElementById('typed-text');
    const toType = ['Software Developer', 'Data Analyst', 'Machine Learning Enthusiast'];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newWordDelay = 2000;
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = toType[wordIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let delay = isDeleting ? erasingSpeed : typingSpeed;
        
        if (!isDeleting && charIndex === currentWord.length) {
            // Word completely typed, wait and start deleting
            delay = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word deleted, move to next
            isDeleting = false;
            wordIndex = (wordIndex + 1) % toType.length;
            delay = 500; // Small break before typing next word
        }
        
        setTimeout(type, delay);
    }
    
    // Start the typing loop
    setTimeout(type, 1000);
}

/* ==========================================================================
   4. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileNav() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    
    // Toggle menu
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navbar.classList.toggle('active');
    });
    
    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navbar.classList.remove('active');
        });
    });
    
    // Close menu on resize or click outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && !mobileToggle.contains(e.target)) {
            mobileToggle.classList.remove('active');
            navbar.classList.remove('active');
        }
    });
    
    // Header scrolled state styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   5. SCROLL REVEAL & NAVIGATION HIGHLIGHT
   ========================================================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-hidden');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const skillProgressBars = document.querySelectorAll('.skill-progress-bar');
    
    // Observer options
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Observer for reveal animations
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                
                // If the target is the skills section, animate its progress bars
                if (entry.target.id === 'skills') {
                    skillProgressBars.forEach(bar => {
                        const progress = bar.getAttribute('data-progress');
                        bar.style.width = progress;
                    });
                }
                
                // If it is the about section, trigger statistics counter increment
                if (entry.target.id === 'about') {
                    animateCounters();
                }
                
                // Stop observing after reveal to optimize performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    reveals.forEach(element => revealObserver.observe(element));
    
    // Active Navigation Highlight on Scroll
    const sectionObserverOptions = {
        root: null,
        threshold: 0.35,
        rootMargin: '-20% 0px -60% 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);
    
    sections.forEach(section => sectionObserver.observe(section));
    
    // Numerical statistics counter animation
    let countersAnimated = false;
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1500; // ms
            const step = target / (duration / 16); // ~60fps
            let count = 0;
            
            const updateCount = () => {
                count += step;
                if (count >= target) {
                    counter.textContent = target;
                } else {
                    counter.textContent = Math.floor(count);
                    requestAnimationFrame(updateCount);
                }
            };
            updateCount();
        });
    }
}

/* ==========================================================================
   6. PDF RENDERING (CERTIFICATES & RESUME PREVIEW)
   ========================================================================== */
function initPdfRendering() {
    // Render Certificate 1
    renderPdfPage('certificate1.pdf', 1, 'cert-canvas-1', '.certificate-card[data-pdf="certificate1.pdf"] .cert-loader');
    // Render Certificate 2
    renderPdfPage('certificate2.pdf', 1, 'cert-canvas-2', '.certificate-card[data-pdf="certificate2.pdf"] .cert-loader');
    // Render Certificate 3
    renderPdfPage('certificate3.pdf', 1, 'cert-canvas-3', '.certificate-card[data-pdf="certificate3.pdf"] .cert-loader');
    
    // Render Resume Preview
    renderPdfPage('resume.pdf', 1, 'resume-canvas', '.resume-loader');
}

/**
 * Loads a PDF page and renders it to a target canvas.
 * @param {string} url - PDF URL or local path.
 * @param {number} pageNumber - Page number to render.
 * @param {string} canvasId - HTML ID of target canvas.
 * @param {string} loaderQuery - CSS selector of loading spinner to hide.
 */
function renderPdfPage(url, pageNumber, canvasId, loaderQuery) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    const loader = document.querySelector(loaderQuery);
    
    pdfjsLib.getDocument(url).promise.then(pdf => {
        return pdf.getPage(pageNumber);
    }).then(page => {
        // Dynamic scaling based on canvas container width
        const parent = canvas.parentElement;
        const parentWidth = parent.clientWidth || 300;
        
        // Get viewport dimensions at scale=1
        const unscaledViewport = page.getViewport({ scale: 1 });
        const scale = parentWidth / unscaledViewport.width;
        const viewport = page.getViewport({ scale: scale * window.devicePixelRatio });
        
        // Set canvas sizing
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        
        // Scale context to handle device pixel ratio for sharp rendering
        context.scale(window.devicePixelRatio, window.devicePixelRatio);
        
        const renderContext = {
            canvasContext: context,
            viewport: page.getViewport({ scale: scale })
        };
        
        return page.render(renderContext).promise;
    }).then(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 300);
        }
    }).catch(err => {
        console.error('Error rendering PDF page: ' + url, err);
        if (loader) {
            loader.innerHTML = '<span style="color: #ef4444; font-size: 0.8rem;">Preview Failed</span>';
        }
    });
}

/* ==========================================================================
   7. LIGHTBOX MODAL CONTROLLER (PDF VIEWER)
   ========================================================================== */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    const closeBtn = document.getElementById('lightbox-close');
    const lightboxTitle = document.getElementById('lightbox-title');
    
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const pageInfo = document.getElementById('lightbox-page-info');
    
    const zoomInBtn = document.getElementById('lightbox-zoom-in');
    const zoomOutBtn = document.getElementById('lightbox-zoom-out');
    const zoomValText = document.getElementById('lightbox-zoom-val');
    
    const downloadBtn = document.getElementById('lightbox-download');
    const loader = document.getElementById('lightbox-loader');
    const canvas = document.getElementById('lightbox-canvas');
    const ctx = canvas.getContext('2d');
    
    let activePdfDoc = null;
    let activePageNum = 1;
    let activeZoom = 1.0;
    let activePdfUrl = '';
    
    // Open Lightbox on certificate card click
    const certCards = document.querySelectorAll('.certificate-card');
    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const pdfUrl = card.getAttribute('data-pdf');
            const title = card.getAttribute('data-title');
            openViewer(pdfUrl, title);
        });
    });
    
    // Open Lightbox on resume button clicks
    const viewResumeBtn = document.getElementById('btn-view-resume-card');
    const fullscreenResumeBtn = document.getElementById('btn-fullscreen-resume');
    if (viewResumeBtn) {
        viewResumeBtn.addEventListener('click', () => {
            openViewer('resume.pdf', 'Curriculum Vitae Preview');
        });
    }
    if (fullscreenResumeBtn) {
        fullscreenResumeBtn.addEventListener('click', () => {
            openViewer('resume.pdf', 'Curriculum Vitae Preview');
        });
    }
    
    // Close actions
    closeBtn.addEventListener('click', closeViewer);
    lightboxBackdrop.addEventListener('click', closeViewer);
    
    // Prev / Next actions
    prevBtn.addEventListener('click', () => {
        if (activePageNum <= 1) return;
        activePageNum--;
        renderLightboxPage();
    });
    
    nextBtn.addEventListener('click', () => {
        if (activePageNum >= activePdfDoc.numPages) return;
        activePageNum++;
        renderLightboxPage();
    });
    
    // Zoom actions
    zoomInBtn.addEventListener('click', () => {
        if (activeZoom >= 2.0) return;
        activeZoom += 0.2;
        renderLightboxPage();
    });
    
    zoomOutBtn.addEventListener('click', () => {
        if (activeZoom <= 0.6) return;
        activeZoom -= 0.2;
        renderLightboxPage();
    });
    
    function openViewer(pdfUrl, title) {
        activePdfUrl = pdfUrl;
        activePageNum = 1;
        activeZoom = 1.0;
        
        lightboxTitle.textContent = title;
        downloadBtn.setAttribute('href', pdfUrl);
        downloadBtn.setAttribute('download', pdfUrl);
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
        
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        
        pdfjsLib.getDocument(pdfUrl).promise.then(pdf => {
            activePdfDoc = pdf;
            renderLightboxPage();
        }).catch(err => {
            console.error('Error opening PDF in lightbox:', err);
            loader.innerHTML = '<span style="color: #ef4444;">Failed to load PDF</span>';
        });
    }
    
    function renderLightboxPage() {
        if (!activePdfDoc) return;
        
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        
        activePdfDoc.getPage(activePageNum).then(page => {
            // Sizing calculation
            const container = document.getElementById('lightbox-canvas-wrapper');
            const containerWidth = container.clientWidth || 700;
            const containerHeight = container.clientHeight || 500;
            
            const unscaledViewport = page.getViewport({ scale: 1 });
            
            // Calc best fit scaling
            const widthScale = containerWidth / unscaledViewport.width;
            const heightScale = containerHeight / unscaledViewport.height;
            const fitScale = Math.min(widthScale, heightScale) * 0.95; // 5% padding margins
            
            const finalScale = fitScale * activeZoom;
            const viewport = page.getViewport({ scale: finalScale * window.devicePixelRatio });
            
            // Set canvas sizes
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            canvas.style.width = (unscaledViewport.width * finalScale) + 'px';
            canvas.style.height = (unscaledViewport.height * finalScale) + 'px';
            
            ctx.resetTransform();
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
            
            const renderContext = {
                canvasContext: ctx,
                viewport: page.getViewport({ scale: finalScale })
            };
            
            return page.render(renderContext).promise;
        }).then(() => {
            // Update Page displays
            pageInfo.textContent = `Page ${activePageNum} of ${activePdfDoc.numPages}`;
            zoomValText.textContent = Math.round(activeZoom * 100) + '%';
            
            // Toggle next / prev buttons
            prevBtn.disabled = activePageNum <= 1;
            nextBtn.disabled = activePageNum >= activePdfDoc.numPages;
            
            // Hide spinner
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 300);
        }).catch(err => {
            console.error('Render page error:', err);
            loader.innerHTML = '<span style="color: #ef4444;">Failed to render page</span>';
        });
    }
    
    function closeViewer() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock background scrolling
        activePdfDoc = null;
        // Clean canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

/* ==========================================================================
   8. CONTACT FORM VALIDATION & ANIMATIONS
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success-overlay');
    const closeSuccessBtn = document.getElementById('btn-success-close');
    const submitBtn = document.getElementById('btn-submit-contact');
    const submitText = submitBtn.querySelector('.submit-text');
    const submitIcon = submitBtn.querySelector('.submit-icon');
    
    const inputs = form.querySelectorAll('.form-control');
    
    // Listen for inputs to dynamically clear error styles
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const group = input.parentElement;
            if (group.classList.contains('has-error')) {
                validateField(input);
            }
        });
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        // Validate each input field
        inputs.forEach(input => {
            const isFieldValid = validateField(input);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });
        
        if (isFormValid) {
            // Disable submit button and trigger fake pending feedback
            submitBtn.disabled = true;
            submitText.textContent = 'Sending...';
            submitIcon.className = 'fa-solid fa-spinner fa-spin submit-icon';
            
            // Simulate network submission
            setTimeout(() => {
                // Success! Reset submit button
                submitBtn.disabled = false;
                submitText.textContent = 'Send Message';
                submitIcon.className = 'fa-regular fa-paper-plane submit-icon';
                
                // Show glass success window
                successOverlay.classList.add('active');
                
                // Clear input contents
                form.reset();
                inputs.forEach(input => input.blur());
            }, 1800);
        }
    });
    
    closeSuccessBtn.addEventListener('click', () => {
        successOverlay.classList.remove('active');
    });
    
    function validateField(input) {
        const value = input.value.trim();
        const group = input.parentElement;
        let isValid = true;
        
        if (input.required && !value) {
            isValid = false;
        } else if (input.type === 'email' && value) {
            // Regex match email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
        }
        
        if (isValid) {
            group.classList.remove('has-error');
        } else {
            group.classList.add('has-error');
        }
        
        return isValid;
    }
}

/* ==========================================================================
   9. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
