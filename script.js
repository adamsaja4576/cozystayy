// ===== GOOGLE SHEETS INTEGRATION =====
// WEB APP URL - GANTIKAN INI DENGAN URL ANDA
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbw6w4iMBoOf_x3AIMwpqBsX1tBYLjg7jdbp3qK3xE2NDxYP9155LarTppHzFMqrp0Wstw/exec';

// ===== LANGUAGE TRANSLATIONS =====
const translations = {
    ms: {
        // Navigation
        'lang-text': 'English',
        
        // Hero
        'hero-title': 'Ketenangan Kampung, Kemesraan Keluarga',
        'hero-subtitle': 'Penginapan selesa & mesra keluarga di kawasan kampung yang tenang',
        'hero-book-btn': 'Tempah Sekarang',
        
        // About
        'about-title': 'Tentang CozyStay Homestay',
        'about-desc': 'CozyStay Homestay menyediakan penginapan selesa dan mesra keluarga di kawasan kampung yang tenang, sesuai untuk percutian santai atau staycation pendek. Nikmati pengalaman unik hidup di kampung dengan keselesaan moden.',
        'feature-1': 'Penginapan Harian & Mingguan',
        'feature-2': 'Standard & Suite Keluarga',
        'feature-3': 'Wi-Fi Percuma',
        'feature-4': 'Dapur Lengkap',
        
        // Rooms
        'rooms-title': 'Pilihan Bilik Kami',
        'rooms-subtitle': 'Pilih penginapan yang sesuai untuk keperluan anda',
        'room-1-title': 'Bilik Standard',
        'room-1-desc': 'Sesuai untuk pasangan atau solo traveler. Termasuk bilik air peribadi, katil queen, dan TV.',
        'amenity-1-1': 'Bilik air peribadi',
        'amenity-1-2': 'Katil Queen Size',
        'amenity-1-3': 'TV & Wi-Fi',
        'amenity-1-4': 'Penghawa dingin',
        'price-1': 'RM120',
        'price-night-1': '/malam',
        'room-2-title': 'Suite Keluarga',
        'room-2-desc': 'Luas untuk keluarga sehingga 5 orang. Dengan ruang tamu, dapur kecil, dan 2 bilik tidur.',
        'amenity-2-1': '2 Bilik tidur',
        'amenity-2-2': 'Dapur kecil',
        'amenity-2-3': 'Ruang tamu berasingan',
        'amenity-2-4': 'Muat 5 orang',
        'price-2': 'RM220',
        'price-night-2': '/malam',
        
        // Gallery
        'gallery-title': 'Galeri CozyStay',
        'gallery-subtitle': 'Lihat kemudahan dan persekitaran homestay kami',
        
        // Booking Form
        'booking-title': 'Tempah Penginapan Anda',
        'booking-subtitle': 'Isi borang di bawah dan kami akan hubungi anda untuk pengesahan',
        'label-name': 'Nama Penuh *',
        'label-email': 'Email *',
        'label-phone': 'No. Telefon *',
        'label-guests': 'Bilangan Tetamu *',
        'label-checkin': 'Tarikh Masuk *',
        'label-checkout': 'Tarikh Keluar *',
        'label-roomtype': 'Jenis Bilik *',
        'label-nights': 'Bilangan Malam',
        'label-message': 'Mesej Khas (Pilihan)',
        'submit-text': 'Hantar Tempahan',
        'form-note': '* Kami akan menghubungi anda dalam masa 24 jam untuk pengesahan.',
        
        // Booking Info
        'info-title': 'Maklumat Tempahan',
        'info-1': 'Pengesahan dalam 24 jam',
        'info-2': 'Tiada bayaran pendahuluan',
        'info-3': 'Pembatalan percuma 48 jam',
        'info-4': 'Kemudahan lengkap disediakan',
        'contact-title': 'Hubungi Kami',
        'contact-phone': '+60 12-345 6789',
        'contact-email': 'hello@cozystay.com',
        'contact-address': 'Kampung Tenang, Malaysia',
        
        // Form Messages
        'form-success': 'Terima kasih! Tempahan anda telah berjaya dihantar. Kami akan menghubungi anda melalui email/telefon dalam masa 24 jam.',
        'form-error-date': 'Sila pastikan tarikh keluar adalah selepas tarikh masuk.',
        'form-error-future': 'Sila pilih tarikh masa hadapan.',
        'form-error-required': 'Sila isi semua maklumat yang diperlukan.',
        'form-error-server': 'Ralat menghantar data. Sila cuba lagi atau hubungi kami terus.',
        
        // Footer
        'footer-desc': 'Penginapan selesa dan mesra keluarga di kawasan kampung yang tenang.',
        'footer-links-title': 'Pautan Pantas',
        'footer-contact-title': 'Hubungi',
        'footer-hours': '24/7 Tempahan Online',
        'copyright': '© 2025 CozyStay Homestay.',
        'rights-text': 'Hak Cipta Terpelihara'
    },
    
    en: {
        // Navigation
        'lang-text': 'Bahasa Melayu',
        
        // Hero
        'hero-title': 'Village Tranquility, Family Warmth',
        'hero-subtitle': 'Comfortable & family-friendly accommodation in a peaceful village setting',
        'hero-book-btn': 'Book Now',
        
        // About
        'about-title': 'About CozyStay Homestay',
        'about-desc': 'CozyStay Homestay provides comfortable and family-friendly accommodation in a peaceful village setting, perfect for relaxing holidays or short staycations. Experience unique village living with modern comforts.',
        'feature-1': 'Daily & Weekly Stays',
        'feature-2': 'Standard & Family Suites',
        'feature-3': 'Free Wi-Fi',
        'feature-4': 'Fully Equipped Kitchen',
        
        // Rooms
        'rooms-title': 'Our Room Selection',
        'rooms-subtitle': 'Choose accommodation that suits your needs',
        'room-1-title': 'Standard Room',
        'room-1-desc': 'Perfect for couples or solo travelers. Includes private bathroom, queen bed, and TV.',
        'amenity-1-1': 'Private bathroom',
        'amenity-1-2': 'Queen Size Bed',
        'amenity-1-3': 'TV & Wi-Fi',
        'amenity-1-4': 'Air conditioning',
        'price-1': 'RM120',
        'price-night-1': '/night',
        'room-2-title': 'Family Suite',
        'room-2-desc': 'Spacious for families up to 5 people. With living area, small kitchenette, and 2 bedrooms.',
        'amenity-2-1': '2 Bedrooms',
        'amenity-2-2': 'Small kitchenette',
        'amenity-2-3': 'Separate living area',
        'amenity-2-4': 'Fits 5 people',
        'price-2': 'RM220',
        'price-night-2': '/night',
        
        // Gallery
        'gallery-title': 'CozyStay Gallery',
        'gallery-subtitle': 'View our facilities and homestay surroundings',
        
        // Booking Form
        'booking-title': 'Book Your Stay',
        'booking-subtitle': 'Fill out the form below and we will contact you for confirmation',
        'label-name': 'Full Name *',
        'label-email': 'Email *',
        'label-phone': 'Phone Number *',
        'label-guests': 'Number of Guests *',
        'label-checkin': 'Check-in Date *',
        'label-checkout': 'Check-out Date *',
        'label-roomtype': 'Room Type *',
        'label-nights': 'Number of Nights',
        'label-message': 'Special Message (Optional)',
        'submit-text': 'Submit Booking',
        'form-note': '* We will contact you within 24 hours for confirmation.',
        
        // Booking Info
        'info-title': 'Booking Information',
        'info-1': 'Confirmation within 24 hours',
        'info-2': 'No upfront payment required',
        'info-3': 'Free cancellation 48 hours',
        'info-4': 'Complete facilities provided',
        'contact-title': 'Contact Us',
        'contact-phone': '+60 12-345 6789',
        'contact-email': 'hello@cozystay.com',
        'contact-address': 'Kampung Tenang, Malaysia',
        
        // Form Messages
        'form-success': 'Thank you! Your booking has been submitted successfully. We will contact you via email/phone within 24 hours.',
        'form-error-date': 'Please ensure check-out date is after check-in date.',
        'form-error-future': 'Please select future dates.',
        'form-error-required': 'Please fill in all required information.',
        'form-error-server': 'Error submitting data. Please try again or contact us directly.',
        
        // Footer
        'footer-desc': 'Comfortable and family-friendly accommodation in a peaceful village setting.',
        'footer-links-title': 'Quick Links',
        'footer-contact-title': 'Contact',
        'footer-hours': '24/7 Online Booking',
        'copyright': '© 2025 CozyStay Homestay.',
        'rights-text': 'All Rights Reserved'
    }
};

// ===== MAIN JAVASCRIPT CODE =====
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Set minimum dates for date inputs (today)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkin').min = today;
    document.getElementById('checkout').min = today;
    
    // ===== LANGUAGE TOGGLE =====
    document.getElementById('language-toggle').addEventListener('click', function() {
        const html = document.documentElement;
        const currentLang = html.getAttribute('lang');
        const newLang = currentLang === 'ms' ? 'en' : 'ms';
        
        // Change HTML lang attribute
        html.setAttribute('lang', newLang);
        
        // Update all translatable elements
        const data = translations[newLang];
        for (const [key, value] of Object.entries(data)) {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = value;
            }
        }
        
        // Update room prices formatting
        updatePriceFormatting(newLang);
    });
    
    // ===== FORM VALIDATION & SUBMISSION =====
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const nightsInput = document.getElementById('nights');
    
    // Calculate nights when dates change
    checkinInput.addEventListener('change', calculateNights);
    checkoutInput.addEventListener('change', calculateNights);
    
    function calculateNights() {
        const checkin = new Date(checkinInput.value);
        const checkout = new Date(checkoutInput.value);
        
        if (checkin && checkout && checkout > checkin) {
            const timeDiff = checkout.getTime() - checkin.getTime();
            const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
            nightsInput.value = nights;
        } else {
            nightsInput.value = 1;
        }
    }
    
    // Form submission
    bookingForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        // Get current language for messages
        const currentLang = document.documentElement.getAttribute('lang');
        
        // Validate form
        if (!validateForm(currentLang)) {
            return;
        }
        
        // Collect form data
        const formData = {
            timestamp: new Date().toISOString(),
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            guests: document.getElementById('guests').value,
            checkin: document.getElementById('checkin').value,
            checkout: document.getElementById('checkout').value,
            nights: document.getElementById('nights').value,
            roomType: document.getElementById('room-type').value,
            message: document.getElementById('message').value.trim() || 'Tiada / None'
        };
        
        try {
            // Show loading state
            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghantar...';
            submitBtn.disabled = true;
            
    // Send to Google Sheets
    const response = await fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',  // <<< PENTING: 'no-cors' (bukan 'cors')
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    });
            
            // Show success message
            showFormMessage(translations[currentLang]['form-success'], 'success');
            
            // Reset form
            setTimeout(() => {
                bookingForm.reset();
                nightsInput.value = 1;
                formMessage.style.display = 'none';
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 3000);
            
        } catch (error) {
            // Show error message
            showFormMessage(translations[currentLang]['form-error-server'], 'error');
            
            // Reset button
            const submitBtn = document.getElementById('submit-btn');
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span id="submit-text">' + translations[currentLang]['submit-text'] + '</span>';
            submitBtn.disabled = false;
        }
    });
    
    // Form validation function
    function validateForm(lang) {
        const checkin = new Date(checkinInput.value);
        const checkout = new Date(checkoutInput.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Check if check-in is in the future
        if (checkin < today) {
            showFormMessage(translations[lang]['form-error-future'], 'error');
            return false;
        }
        
        // Check if check-out is after check-in
        if (checkout <= checkin) {
            showFormMessage(translations[lang]['form-error-date'], 'error');
            return false;
        }
        
        // Check required fields
        const requiredFields = ['name', 'email', 'phone', 'guests', 'checkin', 'checkout', 'room-type'];
        for (const fieldId of requiredFields) {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                showFormMessage(translations[lang]['form-error-required'], 'error');
                field.focus();
                return false;
            }
        }
        
        return true;
    }
    
    // Show form message
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Update price formatting based on language
    function updatePriceFormatting(lang) {
        const currencySymbol = 'RM';
        const nightText = lang === 'ms' ? '/malam' : '/night';
        
        // Update price displays
        const priceElements = document.querySelectorAll('[id^="price-"]');
        priceElements.forEach(el => {
            const id = el.id;
            if (id === 'price-1' || id === 'price-2') {
                // Keep the price value
                const price = el.textContent.replace('RM', '').replace('/malam', '').replace('/night', '').trim();
                el.textContent = `${currencySymbol}${price}`;
            }
        });
        
        // Update night text
        document.getElementById('price-night-1').textContent = nightText;
        document.getElementById('price-night-2').textContent = nightText;
    }
    
    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // ===== AUTO-FORMAT PHONE NUMBER =====
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (!value.startsWith('60')) {
                value = '60' + value;
            }
            
            // Format: +60 12-345 6789
            if (value.length <= 2) {
                e.target.value = '+' + value;
            } else if (value.length <= 4) {
                e.target.value = '+' + value.substring(0, 2) + ' ' + value.substring(2);
            } else if (value.length <= 7) {
                e.target.value = '+' + value.substring(0, 2) + ' ' + 
                               value.substring(2, 4) + '-' + 
                               value.substring(4);
            } else {
                e.target.value = '+' + value.substring(0, 2) + ' ' + 
                               value.substring(2, 4) + '-' + 
                               value.substring(4, 7) + ' ' + 
                               value.substring(7, 11);
            }
        }
    });
});