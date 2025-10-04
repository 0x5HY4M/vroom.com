function openChargingPartnership() {
    // Direct devis modal open karo with charging station pre-selected
    openDevisModal();
    
    // Optional: Auto-select charging service in the form
    setTimeout(() => {
        const serviceSelect = document.getElementById('devisService');
        if (serviceSelect) {
            serviceSelect.value = 'autre'; // 'autre' means 'other' - charging station
        }
        
        const vehicleInput = document.getElementById('devisVehicle');
        if (vehicleInput) {
            vehicleInput.value = 'Station de Recharge Véhicule Électrique';
        }
        
        const messageInput = document.getElementById('devisMessage');
        if (messageInput) {
            messageInput.value = 'Je suis intéressé par le partenariat de stations de recharge électrique.';
        }
    }, 100);
    
    showNotification('Partenariat stations de recharge - Remplissez le formulaire', 'info');
}
// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main Initialization Function
function initializeApp() {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        document.querySelector('.loading-screen').classList.add('loaded');
        setTimeout(() => {
            document.querySelector('.loading-screen').style.display = 'none';
        }, 500);
    }, 2000);

    // Initialize all components
    initTheme();
    initSmoothScroll();
    initCounters();
    initForms();
    initModals();
    initMobileMenu();
    initParallax();
    initSocialLinks();
    
    // Add scroll event listener for navbar
    window.addEventListener('scroll', handleScroll);
    
    console.log('🚗 VROOM Website Initialized Successfully!');
}

// Theme Management
function initTheme() {
    const themeBtn = document.getElementById('themeBtn');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    // Theme toggle event
    themeBtn.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeBtn i');
    if (theme === 'light') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

// Smooth Scroll Functionality
function initSmoothScroll() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                scrollToElement(target);
            }
        });
    });
}

function scrollToElement(element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        scrollToElement(element);
    }
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.getAttribute('data-count') === '98' ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.getAttribute('data-count') === '98' ? '%' : '+');
        }
    }, 16);
}

// Form Handling
function initForms() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Devis Form
    const devisForm = document.getElementById('devisForm');
    if (devisForm) {
        devisForm.addEventListener('submit', handleDevisForm);
    }

    // Location Form
    const locationForm = document.getElementById('locationForm');
    if (locationForm) {
        locationForm.addEventListener('submit', handleLocationForm);
    }
}

async function handleContactForm(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('.btn-submit');
    
    // Show loading state
    submitBtn.classList.add('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Show success state
    submitBtn.classList.remove('loading');
    submitBtn.classList.add('success');
    
    setTimeout(() => {
        submitBtn.classList.remove('success');
        showNotification('Message envoyé avec succès! Nous vous contacterons bientôt.', 'success');
        this.reset();
    }, 1500);
}

async function handleDevisForm(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('.btn-submit');
    
    submitBtn.classList.add('loading');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    submitBtn.classList.remove('loading');
    submitBtn.classList.add('success');
    
    setTimeout(() => {
        submitBtn.classList.remove('success');
        showNotification('Demande de devis soumise avec succès! Nous vous contacterons sous 24h.', 'success');
        this.reset();
        closeDevisModal();
    }, 1500);
}

async function handleLocationForm(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('.btn-submit');
    
    submitBtn.classList.add('loading');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    submitBtn.classList.remove('loading');
    submitBtn.classList.add('success');
    
    setTimeout(() => {
        submitBtn.classList.remove('success');
        showNotification('Réservation confirmée! Un conseiller vous contactera pour finaliser les détails.', 'success');
        this.reset();
        closeLocationModal();
    }, 1500);
}

// Modal Management
function initModals() {
    // Close modals on outside click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });

    // Close modals on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openDevisModal() {
    const modal = document.getElementById('devisModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeDevisModal() {
    const modal = document.getElementById('devisModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openLocationModal() {
    const modal = document.getElementById('locationModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeLocationModal() {
    const modal = document.getElementById('locationModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openServiceModal(serviceName) {
    showNotification(`Service ${serviceName} sélectionné! Remplissez le formulaire de devis.`, 'info');
    openDevisModal();
}

function closeAllModals() {
    closeDevisModal();
    closeLocationModal();
}

// Mobile Menu Management
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const mobileNav = document.getElementById('mobileNav');
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
    
    // Toggle body scroll
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
}

// Parallax Effect
function initParallax() {
    const parallaxBg = document.querySelector('.parallax-bg');
    
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            parallaxBg.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Social Media & Contact Links
function initSocialLinks() {
    // WhatsApp functionality is handled by openWhatsApp()
}

function openWhatsApp() {
    const phone = '+2252720212223';
    const message = 'Bonjour VROOM, je suis intéressé par vos services automobiles.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function makeCall() {
    const phone = '+2252720212223';
    window.open(`tel:${phone}`, '_self');
}

function sendEmail() {
    const email = 'contact@vroom.ci';
    const subject = 'Demande d\'information - VROOM';
    const body = 'Bonjour VROOM,\n\nJe souhaiterais obtenir des informations sur vos services.';
    window.open(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_self');
}

function openSocial(platform) {
    const urls = {
        facebook: 'https://facebook.com/vroomci',
        instagram: 'https://instagram.com/vroomci',
        linkedin: 'https://linkedin.com/company/vroomci',
        twitter: 'https://twitter.com/vroomci',
        whatsapp: 'https://wa.me/+2252720212223'
    };
    
    if (urls[platform]) {
        window.open(urls[platform], '_blank');
    }
}

function callEmergency() {
    if (confirm('Appeler l\'assistance routière 24h/24 ?')) {
        window.open('tel:+2250707070707', '_self');
    }
}

function rentVehicle(vehicleName) {
    openLocationModal();
    
    // Auto-fill vehicle selection
    setTimeout(() => {
        const vehicleSelect = document.getElementById('locationVehicle');
        if (vehicleSelect) {
            const option = Array.from(vehicleSelect.options).find(opt => 
                opt.text.includes(vehicleName)
            );
            if (option) {
                vehicleSelect.value = option.value;
            }
        }
    }, 100);
}

// Search Functionality
function performSearch() {
    const searchTerm = document.getElementById('vehicleSearch').value.trim();
    const searchType = document.getElementById('searchType').value;
    const vehicleType = document.getElementById('vehicleType').value;
    
    if (!searchTerm) {
        showNotification('Veuillez entrer un terme de recherche', 'warning');
        return;
    }
    
    showNotification(`Recherche "${searchTerm}" en cours...`, 'info');
    
    // Simulate search process
    setTimeout(() => {
        const results = simulateSearch(searchTerm, searchType, vehicleType);
        
        if (results.length > 0) {
            showNotification(`${results.length} résultats trouvés pour "${searchTerm}"`, 'success');
            // Auto-scroll to services section
            scrollToSection('services');
        } else {
            showNotification('Aucun résultat trouvé. Essayez avec d\'autres termes.', 'info');
        }
    }, 1500);
}

function simulateSearch(term, type, vehicle) {
    // Mock search results
    const allServices = [
        'Vidange complète', 'Remplacement plaquettes frein', 'Révision technique',
        'Changement pneus', 'Diagnostic électronique', 'Recharge climatisation',
        'Contrôle technique', 'Carrosserie', 'Peinture', 'Nettoyage',
        'Entretien courant', 'Système de freinage', 'Transmission', 'Distribution',
        'Suspension', 'Pneumatiques', 'Batterie', 'Climatisation'
    ];
    
    return allServices.filter(service => 
        service.toLowerCase().includes(term.toLowerCase())
    ).map(service => ({
        id: Math.random(),
        title: service,
        category: 'Services',
        price: 'À partir de 25,000 FCFA',
        duration: '1-2 heures',
        match: '85%'
    }));
}

// Scroll Effects
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    // Navbar background on scroll
    if (scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Parallax effect
    updateParallax();
}

function updateParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translateY(${rate}px)`;
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid ${getNotificationBorderColor(type)};
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

function getNotificationBorderColor(type) {
    const colors = {
        success: '#059669',
        error: '#dc2626',
        warning: '#d97706',
        info: '#2563eb'
    };
    return colors[type] || '#2563eb';
}

// Add notification animations to CSS
const notificationStyles = `
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

.notification-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 4px;
    transition: background 0.3s ease;
}

.notification-close:hover {
    background: rgba(255,255,255,0.2);
}
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Language Toggle
document.getElementById('languageBtn').addEventListener('click', function() {
    const currentLang = this.textContent.trim();
    const newLang = currentLang === 'FR' ? 'EN' : 'FR';
    
    this.innerHTML = newLang === 'FR' 
        ? '<i class="fas fa-globe"></i> FR' 
        : '<i class="fas fa-globe"></i> EN';
    
    showNotification(`Language switched to ${newLang}`, 'info');
});

// Performance Optimization
// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Website Error:', e.error);
});

// Service Worker Registration (for PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Utility Functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.openDevisModal = openDevisModal;
window.closeDevisModal = closeDevisModal;
window.openLocationModal = openLocationModal;
window.closeLocationModal = closeLocationModal;
window.openServiceModal = openServiceModal;
window.toggleMobileMenu = toggleMobileMenu;
window.openWhatsApp = openWhatsApp;
window.makeCall = makeCall;
window.sendEmail = sendEmail;
window.openSocial = openSocial;
window.performSearch = performSearch;
window.rentVehicle = rentVehicle;
window.callEmergency = callEmergency;

console.log('');

// Electric Charging Station Partnership Function - SIMPLE
function openChargingPartnership() {
    showNotification('📞 Contactez-nous pour les opportunités de partenariat stations de recharge!', 'info');
    
    // Optional: Open contact section
    setTimeout(() => {
        scrollToSection('contact');
    }, 1000);
}
// Charging Station Functions
function findNearestCharging() {
    if (navigator.geolocation) {
        showNotification('📍 Localisation en cours...', 'info');
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                showNotification('🚗 Stations de recharge trouvées près de vous!', 'success');
                
                // Simulate opening map with charging stations
                setTimeout(() => {
                    alert(`Stations de recharge trouvées près de:\nLatitude: ${lat.toFixed(4)}\nLongitude: ${lng.toFixed(4)}\n\nFonctionnalité carte à intégrer.`);
                }, 1000);
            },
            function(error) {
                showNotification('❌ Localisation non disponible. Activez la géolocalisation.', 'error');
            }
        );
    } else {
        showNotification('❌ Géolocalisation non supportée par votre navigateur.', 'error');
    }
}

function openPurchaseModal() {
    showNotification('🛒 Redirection vers la boutique des bornes de recharge...', 'info');
    
    // Simulate opening purchase page
    setTimeout(() => {
        openDevisModal();
        
        // Auto-fill form for charging station purchase
        setTimeout(() => {
            const serviceSelect = document.getElementById('devisService');
            const messageInput = document.getElementById('devisMessage');
            
            if (serviceSelect) serviceSelect.value = 'autre';
            if (messageInput) messageInput.value = 'Je souhaite acheter une borne de recharge électrique.';
            
            showNotification('📝 Formulaire pré-rempli pour achat borne de recharge', 'success');
        }, 200);
    }, 1000);
}

// ELECTRIC CHARGING STATION FUNCTIONS
function findNearestCharging() {
    showNotification('🔍 Recherche des stations de recharge à proximité...', 'info');
    
    // Simulate API call for charging stations
    setTimeout(() => {
        const stations = [
            { name: "Station VROOM Premium", distance: "0.8 km", available: 4 },
            { name: "Station Électrique Centre", distance: "1.2 km", available: 2 },
            { name: "ChargePoint Express", distance: "2.1 km", available: 6 }
        ];
        
        showNotification(`⚡ ${stations.length} stations trouvées près de vous!`, 'success');
        
        // Open a modal or show results
        openChargingStationsModal(stations);
    }, 2000);
}

function openChargingStationsModal(stations) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="chargingStationsModal" style="display: flex;">
            <div class="modal-content charging-modal">
                <div class="modal-header">
                    <h3>⚡ Stations de Recharge à Proximité</h3>
                    <button class="modal-close" onclick="closeChargingStationsModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    ${stations.map(station => `
                        <div class="station-card">
                            <div class="station-info">
                                <h4>${station.name}</h4>
                                <p>📍 ${station.distance} • ${station.available} bornes disponibles</p>
                            </div>
                            <button class="btn-station" onclick="navigateToStation('${station.name}')">
                                <i class="fas fa-map-marker-alt"></i>
                                Y Aller
                            </button>
                        </div>
                    `).join('')}
                </div>
                <div class="modal-footer">
                    <button class="btn-charging secondary" onclick="closeChargingStationsModal()">
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
}

function closeChargingStationsModal() {
    const modal = document.getElementById('chargingStationsModal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

function navigateToStation(stationName) {
    showNotification(`🗺️ Navigation vers ${stationName}`, 'info');
    closeChargingStationsModal();
    
    // Simulate opening maps
    setTimeout(() => {
        alert(`Ouverture de l'application de navigation vers:\n${stationName}\n\n(Intégration Google Maps/Apple Maps)`);
    }, 1000);
}

function openChargingPartnership() {
    showNotification('💎 Traitement de votre demande de partenariat...', 'info');
    
    setTimeout(() => {
        openDevisModal();
        
        // Auto-fill partnership form
        setTimeout(() => {
            const serviceSelect = document.getElementById('devisService');
            const vehicleInput = document.getElementById('devisVehicle');
            const messageInput = document.getElementById('devisMessage');
            
            if (serviceSelect) serviceSelect.value = 'autre';
            if (vehicleInput) vehicleInput.value = 'Partnership - Station Recharge Électrique';
            if (messageInput) {
                messageInput.value = 'Je souhaite devenir partenaire pour les stations de recharge électrique VROOM Premium.';
            }
            
            showNotification('📝 Formulaire partenariat pré-rempli!', 'success');
        }, 200);
    }, 1500);
}

// Add CSS for charging modal
const chargingModalStyles = `
.charging-modal {
    max-width: 500px;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 20px;
    overflow: hidden;
}

.charging-modal .modal-header {
    background: rgba(255,255,255,0.05);
    padding: 20px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}

.charging-modal .modal-header h3 {
    color: white;
    margin: 0;
    font-size: 1.5rem;
}

.charging-modal .modal-body {
    padding: 20px;
    max-height: 400px;
    overflow-y: auto;
}

.station-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255,255,255,0.05);
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 10px;
    border: 1px solid rgba(255,255,255,0.1);
}

.station-info h4 {
    color: white;
    margin: 0 0 5px 0;
    font-size: 1.1rem;
}

.station-info p {
    color: #94a3b8;
    margin: 0;
    font-size: 0.9rem;
}

.btn-station {
    background: linear-gradient(45deg, #00ff88, #00ccff);
    color: #0f172a;
    border: none;
    padding: 8px 15px;
    border-radius: 25px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
    transition: all 0.3s ease;
}

.btn-station:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,204,255,0.3);
}

.charging-modal .modal-footer {
    padding: 20px;
    background: rgba(255,255,255,0.05);
    border-top: 1px solid rgba(255,255,255,0.1);
    text-align: center;
}

@keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
}
`;

// Inject styles
const chargingStyleSheet = document.createElement('style');
chargingStyleSheet.textContent = chargingModalStyles;
document.head.appendChild(chargingStyleSheet);

// Make functions globally available
window.findNearestCharging = findNearestCharging;
window.openChargingPartnership = openChargingPartnership;
window.closeChargingStationsModal = closeChargingStationsModal;
window.navigateToStation = navigateToStation;