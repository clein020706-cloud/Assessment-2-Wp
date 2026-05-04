document.addEventListener('DOMContentLoaded', function() {

    const funFacts = [
        "A day on Venus is longer than its year!",
        "Neutron stars can spin 600 times per second!",
        "There's a planet made of diamonds 50 light years away!",
        "One million Earths fit inside the Sun!",
        "Jupiter's Great Red Spot is 2x Earth's size!",
        "Space is completely silent - no air for sound!",
        "The Sun makes up 99.8% of solar system mass!",
        "A light-year is 5.88 trillion miles!",
        "Saturn's rings are only 1km thick!",
        "There are more stars than grains of sand on Earth!",
        "Black holes bend time itself!",
        "The universe expands faster than light!",
        "Mercury has ice at its poles!",
        "Our galaxy has 100-400 billion stars!",
        "Oxygen on Earth came from exploded stars!"
    ];

    let currentFactIndex = 0;

    function initFunFact() {
        const factButton = document.getElementById('factButton');
        const factText = document.getElementById('funFactText');

        if (factButton && factText) {
            factButton.addEventListener('click', function() {
                factButton.textContent = 'Loading...';
                factButton.style.transform = 'scale(0.95)';

                setTimeout(() => {
                    currentFactIndex = Math.floor(Math.random() * funFacts.length);
                    factText.textContent = funFacts[currentFactIndex];
                    factButton.textContent = 'New Fact';
                    factButton.style.transform = 'scale(1)';

                    factText.style.opacity = '0';
                    factText.style.transform = 'translateY(20px)';

                    setTimeout(() => {
                        factText.style.transition = 'all 0.5s ease';
                        factText.style.opacity = '1';
                        factText.style.transform = 'translateY(0)';
                    }, 100);
                }, 300);
            });
        }
    }

    function initGalleryModal() {
        const modal = document.getElementById('galleryModal');
        if (!modal) return;

        let mediaItems = [];
        let currentIndex = 0;

        function openModalAt(index) {
            currentIndex = index;
            renderModal();
        }

        function renderModal() {
            const item = mediaItems[currentIndex];
            const modalContent = modal.querySelector('.modal-content');

            modalContent.innerHTML = `
                <span class="close">&times;</span>
                <div id="mediaContainer" style="width:100%; height:70vh;"></div>
                <div class="modal-caption">${item.alt || ''}</div>
                <button id="prevBtn">⬅</button>
                <button id="nextBtn">➡</button>
            `;

            const container = document.getElementById('mediaContainer');

            if (item.type === 'image') {
                container.innerHTML = `<img src="${item.media}" style="width:100%; height:100%; object-fit:contain;">`;
            } else if (item.type === 'video') {
                container.innerHTML = `
                    <div style="
                        text-align:center;
                        padding:20px;
                        display:flex;
                        flex-direction:column;
                        gap:15px;
                        align-items:center;
                    ">

                        <img src="https://img.youtube.com/vi/${item.media}/maxresdefault.jpg"
                             style="
                                width:100%;
                                max-height:60vh;
                                object-fit:cover;
                                border-radius:10px;
                             ">

                        <button id="openYTBtn"
                            style="
                                padding:12px 20px;
                                border:none;
                                border-radius:30px;
                                cursor:pointer;
                                font-size:16px;
                            ">
                            ▶ Watch on YouTube
                        </button>

                    </div>
                `;

                document.getElementById('openYTBtn').addEventListener('click', () => {
                    window.open(`https://www.youtube.com/watch?v=${item.media}`, '_blank');
                });
            }

            document.getElementById('prevBtn').onclick = () => {
                currentIndex = (currentIndex - 1 + mediaItems.length) % mediaItems.length;
                renderModal();
            };

            document.getElementById('nextBtn').onclick = () => {
                currentIndex = (currentIndex + 1) % mediaItems.length;
                renderModal();
            };

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modal.querySelector('.modal-content').innerHTML = '';
        }

        mediaItems = Array.from(document.querySelectorAll('.gallery-item')).map(el => ({
            type: el.dataset.type,
            media: el.dataset.media,
            alt: el.dataset.alt || ''
        }));

        document.querySelectorAll('.gallery-item').forEach((el, index) => {
            el.addEventListener('click', () => {
                openModalAt(index);
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
            if (e.target.classList.contains('close')) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (modal.style.display !== 'block') return;
            if (e.key === 'Escape') closeModal();
        });
    }

    function initContactForms() {
        const contactForm = document.getElementById('contactForm');
        const suggestionForm = document.getElementById('suggestionForm');

        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Message sent!');
                contactForm.reset();
            });
        }

        if (suggestionForm) {
            suggestionForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Suggestion sent!');
                suggestionForm.reset();
            });
        }
    }

    function initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }
    }

    function initScrollAnimations() {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.timeline-item, .value-card, .fact-item, .exhibit-card, .gallery-item')
            .forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'all 0.6s ease';
                observer.observe(el);
            });
    }

    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    initFunFact();
    initGalleryModal();
    initContactForms();
    initMobileMenu();
    initScrollAnimations();
    initSmoothScrolling();
    document.querySelectorAll('.video-highlight').forEach(el => {
    el.addEventListener('click', function () {
        const videoId = this.getAttribute('data-video');
        if (videoId) {
            window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
        }
    });
});

    console.log('🌌 Big Planetarium - All systems operational!');
});