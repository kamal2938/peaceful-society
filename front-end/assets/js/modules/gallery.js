import { apiClient } from '../api-client.js';

export async function initGallery() {
    const galleryGrid = document.getElementById('dynamic-gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    // Fetch dynamic gallery
    if (galleryGrid) {
        try {
            const res = await apiClient.getGallery();
            if (res && res.status === 'success' && Array.isArray(res.data) && res.data.length > 0) {
                galleryGrid.innerHTML = '';
                res.data.forEach(img => {
                    const item = document.createElement('div');
                    item.className = 'gallery-item fade-in visible';
                    item.innerHTML = `
                        <img src="../${img.image_path}" alt="${img.caption || 'Peaceful Society'}">
                        <div class="gallery-overlay"><span>${img.caption || 'Community Event'}</span></div>
                    `;
                    galleryGrid.appendChild(item);
                });
            }
        } catch (err) {
            console.error('Gallery loading error:', err);
        }
    }

    // Lightbox logic
    if (!lightbox || !lightboxImg) return;

    // Attach to document to handle dynamic items
    document.addEventListener('click', e => {
        const item = e.target.closest('.gallery-item');
        if (item) {
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt || '';
                lightbox.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        }
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.onclick = closeLightbox;
    lightbox.onclick = (e) => { if (e.target === lightbox) closeLightbox(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}
