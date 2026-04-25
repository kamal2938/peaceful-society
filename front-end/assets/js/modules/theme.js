export function initTheme() {
    const themeKey = 'peaceful-theme';

    function getStoredTheme() {
        return localStorage.getItem(themeKey) || 'light';
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(themeKey, theme);
        updateThemeIcon(theme);
    }

    function updateThemeIcon(theme) {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    function toggleTheme() {
        const current = getStoredTheme();
        setTheme(current === 'dark' ? 'light' : 'dark');
    }

    const currentTheme = getStoredTheme();
    setTheme(currentTheme);

    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);
    updateThemeIcon(currentTheme);
}
