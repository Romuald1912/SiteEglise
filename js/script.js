// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation fluide pour les ancres
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Ajuster pour la navbar fixe
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Changement de style de la navbar au scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('bg-white', 'shadow');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('bg-white', 'shadow');
            navbar.classList.add('bg-transparent');
        }
    });
    
    // Animation des éléments au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.card, .ministry-card, .about-image, .contact-item');
    animatedElements.forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
    
    // Gestion des boutons de don
    const donationAmounts = document.querySelectorAll('.donation-amount');
    const customAmountInput = document.querySelector('input[type="number"]');
    
    donationAmounts.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            donationAmounts.forEach(btn => {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline-primary');
            });
            
            // Ajouter la classe active au bouton cliqué
            this.classList.remove('btn-outline-primary');
            this.classList.add('btn-primary');
            
            // Mettre à jour le champ de montant personnalisé
            const amount = this.getAttribute('data-amount');
            if (customAmountInput) {
                customAmountInput.value = amount;
            }
        });
    });
    
    // Gestion du formulaire de don
    const donationForm = document.querySelector('.donation-form');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simuler l'envoi du formulaire
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Traitement...';
            submitBtn.disabled = true;
            
            // Simuler un délai de traitement
            setTimeout(() => {
                alert('Merci pour votre don ! Vous serez redirigé vers notre plateforme de paiement sécurisée.');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Gestion du formulaire de contact
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Envoi...';
            submitBtn.disabled = true;
            
            // Simuler l'envoi
            setTimeout(() => {
                alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Gestion du formulaire newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && isValidEmail(email)) {
                alert('Merci de vous être inscrit à notre newsletter !');
                emailInput.value = '';
            } else {
                alert('Veuillez entrer une adresse email valide.');
            }
        });
    }
    
    // Validation d'email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Gestion des boutons d'inscription aux événements
    const eventButtons = document.querySelectorAll('.btn-primary');
    eventButtons.forEach(button => {
        if (button.textContent.includes('S\'inscrire')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const eventTitle = this.closest('.card').querySelector('.card-title').textContent;
                const originalText = this.textContent;
                
                this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Inscription...';
                this.disabled = true;
                
                setTimeout(() => {
                    alert(`Merci de votre inscription à "${eventTitle}" ! Vous recevrez une confirmation par email.`);
                    this.innerHTML = originalText;
                    this.disabled = false;
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-success');
                    this.textContent = 'Inscrit';
                }, 1500);
            });
        }
    });
    
    // Gestion des boutons de sermons
    const sermonButtons = document.querySelectorAll('.sermon-card .btn');
    sermonButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const action = this.textContent.trim();
            const sermonTitle = this.closest('.card').querySelector('.card-title').textContent;
            
            if (action.includes('Écouter')) {
                alert(`Lecture audio de "${sermonTitle}" en cours de chargement...`);
            } else if (action.includes('Regarder')) {
                alert(`Lecture vidéo de "${sermonTitle}" en cours de chargement...`);
            } else if (action.includes('Transcription')) {
                alert(`Transcription de "${sermonTitle}" en cours de téléchargement...`);
            }
        });
    });
    
    // Compteur animé pour les statistiques
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Observer les statistiques pour les animer
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statElement = entry.target.querySelector('h4');
                const statText = statElement.textContent;
                const statValue = parseInt(statText.replace(/[^\d]/g, ''));
                
                if (statValue) {
                    animateCounter(statElement, statValue);
                }
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        statsObserver.observe(item);
    });
    
    // Retour en haut de page
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'btn btn-primary position-fixed';
    scrollToTopBtn.style.cssText = 'bottom: 20px; right: 20px; z-index: 1000; border-radius: 50%; width: 50px; height: 50px; display: none;';
    
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Préchargement des images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
    
    // Gestion des erreurs d'images
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/400x300?text=Image+non+disponible';
        });
    });
    
    // Amélioration de l'accessibilité
    document.addEventListener('keydown', function(e) {
        // Navigation au clavier
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Mode sombre (optionnel)
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.className = 'btn btn-outline-secondary position-fixed';
    darkModeToggle.style.cssText = 'top: 20px; right: 20px; z-index: 1000; border-radius: 50%; width: 50px; height: 50px;';
    darkModeToggle.title = 'Mode sombre';
    
    document.body.appendChild(darkModeToggle);
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = this.querySelector('i');
        
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            icon.className = 'fas fa-moon';
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    // Restaurer le mode sombre si activé
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.querySelector('i').className = 'fas fa-sun';
    }
    
    // Initialisation terminée
    console.log('Site d\'église initialisé avec succès !');
});

// Styles CSS pour le mode sombre
const darkModeStyles = `
    .dark-mode {
        background-color: #1a1a1a !important;
        color: #ffffff !important;
    }
    
    .dark-mode .navbar {
        background-color: #2d2d2d !important;
    }
    
    .dark-mode .card {
        background-color: #2d2d2d !important;
        color: #ffffff !important;
    }
    
    .dark-mode .bg-light {
        background-color: #2d2d2d !important;
    }
    
    .dark-mode .text-muted {
        color: #b0b0b0 !important;
    }
    
    .dark-mode .form-control,
    .dark-mode .form-select {
        background-color: #3d3d3d !important;
        border-color: #555 !important;
        color: #ffffff !important;
    }
    
    .dark-mode .btn-outline-primary {
        color: #8e9aaf !important;
        border-color: #8e9aaf !important;
    }
    
    .dark-mode .btn-outline-primary:hover {
        background-color: #8e9aaf !important;
        color: #1a1a1a !important;
    }
`;

// Ajouter les styles du mode sombre
const styleSheet = document.createElement('style');
styleSheet.textContent = darkModeStyles;
document.head.appendChild(styleSheet);
