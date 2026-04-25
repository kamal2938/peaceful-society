import { apiClient } from '../api-client.js';

export function initContact() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (!btn) return;

        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
        btn.disabled = true;

        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const res = await apiClient.sendMessage(data);
            
            if (res && res.status === 'success') {
                btn.innerHTML = 'Message Sent!';
                btn.style.background = 'var(--success)';
                btn.style.color = 'white';
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 2500);
            } else {
                alert('Error: ' + (res?.message || 'Failed to send message'));
                btn.innerHTML = originalHTML;
                btn.disabled = false;
            }
        } catch (err) {
            console.error('Contact form error:', err);
            btn.innerHTML = originalHTML;
            btn.disabled = false;
        }
    });
}
