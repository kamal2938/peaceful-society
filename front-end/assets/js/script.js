import { initTheme } from './modules/theme.js';
import { initLanguage } from './modules/language.js';
import { initUI, initAnimations } from './modules/ui.js';
import { initPrograms } from './modules/programs.js';
import { initNotices } from './modules/notices.js';
import { initGallery } from './modules/gallery.js';
import { initContact } from './modules/contact.js';
import { initTeam } from './modules/team.js';

// Initialize all modules with error handling
async function init() {
  console.log('App initialization started...');
  
  const safeInit = async (name, fn) => {
    try {
      console.log(`Initializing ${name}...`);
      await fn();
    } catch (e) {
      console.error(`Error initializing ${name}:`, e);
    }
  };

  // UI Foundations
  safeInit('Theme', initTheme);
  safeInit('Language', initLanguage);
  safeInit('UI', initUI);
  safeInit('Animations', initAnimations);
  
  // Data-loading modules (parallel)
  Promise.all([
    safeInit('Programs', initPrograms),
    safeInit('Notices', initNotices),
    safeInit('Gallery', initGallery),
    safeInit('Contact', initContact),
    safeInit('Team', initTeam)
  ]);
}

// Ensure DOM is ready before starting
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
