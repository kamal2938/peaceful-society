/**
 * UI Module
 * Handles Theme, Sidebar, Toast, Modals, and Animations
 */

/* ── Theme ── */
const THEME_KEY = 'ps-admin-theme';

export function getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
}

export function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    document.querySelectorAll('.theme-toggle-btn i').forEach(i => {
        i.className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
    const sw = document.querySelector('.theme-toggle-switch');
    if (sw) sw.checked = (t === 'dark');
}

/* ── Toast ── */
export function showToast(type, title, msg) {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-times-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `
        <div class="toast-icon"><i class="${icons[type] || icons.info}"></i></div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${msg}</div>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    
    t.querySelector('.toast-close').onclick = () => t.remove();
    c.appendChild(t);
    
    setTimeout(() => {
        if (t.parentElement) {
            t.classList.add('removing');
            setTimeout(() => t.remove(), 300);
        }
    }, 4000);
}

/* ── Modal ── */
export function openModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

export function closeModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* ── Confirm ── */
export function showConfirm(message, onConfirm) {
    const old = document.getElementById('confirm-dialog');
    if (old) old.remove();
    
    const d = document.createElement('div');
    d.id = 'confirm-dialog';
    d.className = 'modal-overlay open';
    d.innerHTML = `
        <div class="modal modal-sm">
            <div class="modal-header">
                <h3><i class="fas fa-exclamation-triangle text-error mr-2"></i>Confirm Action</h3>
            </div>
            <div class="modal-body">
                <p class="text-muted lh-base">${message}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" id="conf-cancel">Cancel</button>
                <button class="btn bg-error text-white" id="conf-ok"><i class="fas fa-check"></i> Confirm</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(d);
    document.body.style.overflow = 'hidden';
    
    const close = () => {
        d.remove();
        document.body.style.overflow = '';
    };
    
    document.getElementById('conf-cancel').onclick = close;
    document.getElementById('conf-ok').onclick = () => {
        close();
        onConfirm();
    };
    d.addEventListener('click', (e) => {
        if (e.target === d) close();
    });
}

/* ── Animations ── */
export function initAnimations() {
    const fEls = document.querySelectorAll('.fade-in, .scale-in');
    
    if (!('IntersectionObserver' in window)) {
        fEls.forEach(el => el.classList.add('visible'));
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    fEls.forEach(el => observer.observe(el));
    
    // Fallback: If elements are still not visible after 1 second, force them
    setTimeout(() => {
        fEls.forEach(el => el.classList.add('visible'));
    }, 1000);
}

/* ── Sidebar ── */
export function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const collapseBtn = document.getElementById('sidebar-collapse');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (collapseBtn && sidebar) {
        collapseBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            document.documentElement.classList.toggle('side-collapsed');
            localStorage.setItem('ps-sidebar', sidebar.classList.contains('collapsed') ? 'collapsed' : 'expanded');
        });
    }
    
    if (mobileBtn && sidebar && overlay) {
        mobileBtn.addEventListener('click', () => {
            sidebar.classList.add('mobile-open');
            overlay.classList.add('open');
        });
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('open');
        });
    }
}
