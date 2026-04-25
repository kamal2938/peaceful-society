export function initLanguage() {
    const langKey = 'peaceful-lang';

    function getStoredLang() {
        return localStorage.getItem(langKey) || 'en';
    }

    function setLang(lang) {
        localStorage.setItem(langKey, lang);
        updateLangButton(lang);
        applyLang(lang);
    }

    function updateLangButton(lang) {
        const btn = document.getElementById('lang-toggle');
        if (!btn) return;
        btn.textContent = lang === 'en' ? 'BN' : 'EN';
    }

    function applyLang(lang) {
        document.querySelectorAll('[data-en]').forEach(el => {
            el.innerHTML = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-bn');
        });
    }

    function toggleLang() {
        const current = getStoredLang();
        setLang(current === 'en' ? 'bn' : 'en');
    }

    const btn = document.getElementById('lang-toggle');
    if (btn) btn.addEventListener('click', toggleLang);
    
    const lang = getStoredLang();
    updateLangButton(lang);
    applyLang(lang);
}
