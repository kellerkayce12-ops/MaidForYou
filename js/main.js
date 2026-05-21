document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());

            console.log('Booking Request Received:', data);

            // Save to localStorage
            const bookings = JSON.parse(localStorage.getItem('mfy_bookings') || '[]');
            bookings.push({
                ...data,
                id: Date.now(),
                status: 'pending'
            });
            localStorage.setItem('mfy_bookings', JSON.stringify(bookings));

            // Simulate form submission
            bookingForm.style.opacity = '0.5';
            bookingForm.querySelector('button').disabled = true;
            bookingForm.querySelector('button').textContent = 'Processing...';

            setTimeout(() => {
                bookingForm.style.display = 'none';
                formMessage.style.display = 'block';
                formMessage.style.color = 'var(--mfy-navy)';
                formMessage.innerHTML = `
                    <div style="font-size: 3rem; color: var(--color-accent); margin-bottom: 1rem;">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3>Thank You, ${data.name}!</h3>
                    <p>Your booking request for a ${data.service} clean on ${data.date} at ${data.time} has been received. We will contact you at ${data.phone} shortly to confirm your appointment.</p>
                    <br>
                    <button onclick="location.reload()" class="btn btn-secondary">Send Another Request</button>
                `;
            }, 1500);
        });
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Review form handling
    const reviewForm = document.getElementById('reviewForm');
    const reviewMessage = document.getElementById('reviewMessage');

    function getStarString(rating) {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    }

    function loadReviews() {
        const reviewsGrid = document.getElementById('reviewsGrid');
        const savedReviews = JSON.parse(localStorage.getItem('mfy_reviews') || '[]');
        
        savedReviews.forEach(review => {
            const card = document.createElement('div');
            card.className = 'review-card review-card-new';
            card.innerHTML = `
                <div class="review-stars">${getStarString(review.rating)}</div>
                <p class="review-text">"${review.text}"</p>
                <p class="review-author">— ${review.name}</p>
            `;
            reviewsGrid.appendChild(card);
        });
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('reviewName').value.trim();
            const rating = parseInt(document.getElementById('reviewRating').value);
            const text = document.getElementById('reviewText').value.trim();

            // Save to localStorage
            const reviews = JSON.parse(localStorage.getItem('mfy_reviews') || '[]');
            reviews.push({ name, rating, text, id: Date.now() });
            localStorage.setItem('mfy_reviews', JSON.stringify(reviews));

            // Show success
            reviewForm.style.display = 'none';
            reviewMessage.style.display = 'block';
            reviewMessage.innerHTML = `
                <div style="font-size: 3rem; margin-bottom: 1rem;">
                    <i class="fas fa-heart" style="color: #e91e63;"></i>
                </div>
                <h3>Thank you, ${name}!</h3>
                <p>Your review means the world to us. We appreciate your feedback!</p>
                <br>
                <button onclick="location.reload()" class="btn btn-secondary">Write Another Review</button>
            `;
        });
    }

    // Load saved reviews on page load
    loadReviews();
});
