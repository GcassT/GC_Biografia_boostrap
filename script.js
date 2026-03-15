document.addEventListener('DOMContentLoaded', () => {
    initializeIntersectionObserver();
    initializeGaleria();
    initializeScrollEffects();
});

function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .logro-card, .galeria-placeholder').forEach(el => {
        observer.observe(el);
    });
}

function initializeGaleria() {
    const galeriaItems = document.querySelectorAll('.galeria-item');
    
    galeriaItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const src = img.src;
            const alt = img.alt;
            showGaleriaModal(src, alt, index, galeriaItems.length);
        });
    });
}

function showGaleriaModal(src, alt, currentIndex, totalImages) {
    let modal = document.getElementById('galeriaModalLightbox');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'galeriaModalLightbox';
        modal.className = 'modal fade';
        modal.tabIndex = -1;
        modal.innerHTML = `
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="modalTitle"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <img id="modalImage" src="" alt="" style="max-width: 100%; max-height: 70vh; object-fit: contain;">
                    </div>
                    <div class="modal-footer justify-content-between">
                        <button type="button" class="btn btn-secondary" id="prevBtn" style="display: none;">
                            <i class="fas fa-chevron-left"></i> Anterior
                        </button>
                        <span id="imageCounter" style="color: #6c757d;"></span>
                        <button type="button" class="btn btn-secondary" id="nextBtn" style="display: none;">
                            Siguiente <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    const bsModal = new bootstrap.Modal(modal);
    updateModalImage(currentIndex, src, alt, totalImages);
    bsModal.show();
}

function updateModalImage(index, src, alt, total) {
    const modalImg = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const counter = document.getElementById('imageCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    modalImg.src = src;
    modalImg.alt = alt;
    modalTitle.textContent = alt;
    counter.textContent = `${index + 1} / ${total}`;
    
    prevBtn.style.display = index > 0 ? 'block' : 'none';
    nextBtn.style.display = index < total - 1 ? 'block' : 'none';
}

function initializeScrollEffects() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });
}
