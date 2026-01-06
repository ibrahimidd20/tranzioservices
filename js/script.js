document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon betwen bars and times
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- Hero Slider ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    let slideTimer;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    if (slides.length > 0) {
        slideTimer = setInterval(nextSlide, slideInterval);
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideTimer);
                currentSlide = index;
                showSlide(currentSlide);
                slideTimer = setInterval(nextSlide, slideInterval);
            });
        });
    }

    // --- Quote Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                const tabId = btn.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // --- Tracking Page Logic ---
    const trackBtn = document.getElementById('trackBtn');
    if (trackBtn) {
        trackBtn.addEventListener('click', () => {
            const input = document.getElementById('trackInput').value;
            const resultBox = document.getElementById('trackResult');
            const statusBadge = document.getElementById('trackStatusBadge');
            const msg = document.getElementById('trackMsg');

            if (input.trim() === '') {
                alert('Please enter a tracking number.');
                return;
            }

            trackBtn.innerText = 'Searching...';
            setTimeout(() => {
                trackBtn.innerText = 'Track Package';
                // Show result (in production this would toggle display, here we assume style handles it)
                // We actually need to make sure basic CSS supports 'block' for track-result
                resultBox.style.display = 'block';

                const random = Math.random();
                if (random > 0.6) {
                    statusBadge.className = 'status-badge status-delivered';
                    statusBadge.innerText = 'Delivered';
                    msg.innerText = 'Package delivered at front porch. Signed by J. Doe.';
                } else if (random > 0.3) {
                    statusBadge.className = 'status-badge status-transit';
                    statusBadge.innerText = 'In Transit';
                    msg.innerText = 'On vehicle for delivery. Expected by 5:00 PM.';
                } else {
                    statusBadge.className = 'status-badge status-pending';
                    statusBadge.innerText = 'Pending';
                    msg.innerText = 'Order received. Awaiting pickup by carrier.';
                }
            }, 1000);
        });
    }

    // --- Split Login Logic ---
    // 1. Admin Form
    const adminForm = document.getElementById('adminLoginForm');
    if (adminForm) {
        adminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('adminUser').value.toLowerCase().trim();
            if (username.includes('admin')) {
                window.location.href = 'dashboard-admin.html';
            } else {
                alert('Invalid Admin credentials. Try "admin"');
            }
        });
    }

    // 2. Staff Form
    const staffForm = document.getElementById('staffLoginForm');
    if (staffForm) {
        staffForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('staffUser').value.toLowerCase().trim();
            if (username.includes('driver')) {
                window.location.href = 'dashboard-driver.html';
            } else if (username.includes('cleaner')) {
                window.location.href = 'dashboard-cleaner.html';
            } else {
                alert('Invalid Staff credentials. Try "driver" or "cleaner"');
            }
        });
    }

    // --- Global Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = 'none'; // Clear shadow based on specific header needs if needed
                // But our CSS defaults to shadow-sm, so we can just reset if needed, or leave it.
                // Actually the CSS says var(--shadow-sm), so let's stick to that.
                header.style.boxShadow = 'var(--shadow-sm)';
            }
        }
    });

});
