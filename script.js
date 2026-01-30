// Inkwell Books - Interactive JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Cart functionality
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartCountEl.textContent = cartCount;
            
            // Button feedback animation
            button.textContent = 'Added!';
            button.style.background = '#2d4a3e';
            button.style.color = 'white';
            
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.style.background = '';
                button.style.color = '';
            }, 1500);
            
            // Cart count pop animation
            cartCountEl.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCountEl.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-links a, .hero-buttons a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            
            if (input.value) {
                button.textContent = 'Subscribed!';
                button.style.background = '#2d4a3e';
                input.value = '';
                
                setTimeout(() => {
                    button.textContent = 'Subscribe';
                    button.style.background = '';
                }, 3000);
            }
        });
    }
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe book cards and category cards
    const animatedElements = document.querySelectorAll('.book-card, .category-card, .about-grid, .contact-grid');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            if (navLinksContainer.style.display === 'flex') {
                navLinksContainer.style.display = 'none';
                mobileMenuBtn.textContent = '☰';
            } else {
                navLinksContainer.style.display = 'flex';
                navLinksContainer.style.flexDirection = 'column';
                navLinksContainer.style.position = 'absolute';
                navLinksContainer.style.top = '100%';
                navLinksContainer.style.left = '0';
                navLinksContainer.style.right = '0';
                navLinksContainer.style.background = 'rgba(248, 244, 233, 0.98)';
                navLinksContainer.style.padding = '24px';
                navLinksContainer.style.gap = '16px';
                navLinksContainer.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                mobileMenuBtn.textContent = '✕';
            }
        });
    }
    
    // Cart button click
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            alert(`You have ${cartCount} item(s) in your cart.`);
        });
    }
    
    // Add hover effect sound (optional - commented out)
    // const hoverSound = new Audio('hover.mp3');
    // document.querySelectorAll('.book-card').forEach(card => {
    //     card.addEventListener('mouseenter', () => hoverSound.play());
    // });
    
    console.log('📚 Inkwell Books loaded successfully!');
});
