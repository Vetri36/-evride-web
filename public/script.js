/**
 * EVRIDE Official Website Client Script
 * Handles mobile drawer, how-it-works tabs, APK availability check, and smooth interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initHowItWorksTabs();
  initApkDownloadCheck();
  initModalListeners();
});

/**
 * 1. Sticky Header scroll styling
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 25) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * 2. Mobile Navigation Toggle & Drawer
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileBackdrop');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * 3. How It Works Tab Switcher (Riders vs Drivers)
 */
function initHowItWorksTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  if (!tabButtons.length || !tabPanes.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Update button active state
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update pane active state
      tabPanes.forEach(pane => {
        if (pane.id === targetId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });
}

const DIRECT_APK_DOWNLOAD_URL = 'https://drive.usercontent.google.com/download?id=10seaMNxL6raymQvQfVRfKuGoFUcvjZCg&export=download&confirm=t';

/**
 * 4. Android APK Download Handler
 * Directly triggers the Google Drive high-speed direct download link
 * and shows instant user notification.
 */
function initApkDownloadCheck() {
  const downloadBtns = document.querySelectorAll('.btn-download-apk');
  if (!downloadBtns.length) return;

  downloadBtns.forEach(btn => {
    btn.setAttribute('href', DIRECT_APK_DOWNLOAD_URL);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');

    btn.addEventListener('click', () => {
      showToast('Download started! Please check your browser downloads.');
    });
  });
}

function openApkMissingModal() {
  const modal = document.getElementById('apkMissingModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeApkMissingModal() {
  const modal = document.getElementById('apkMissingModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/**
 * 5. General Modal Listeners & Clipboard helper
 */
function initModalListeners() {
  const closeBtns = document.querySelectorAll('[data-close-modal]');
  const modal = document.getElementById('apkMissingModal');

  closeBtns.forEach(btn => {
    btn.addEventListener('click', closeApkMissingModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeApkMissingModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeApkMissingModal();
    }
  });

  // Copy target path button helper
  const copyPathBtn = document.getElementById('copyApkPathBtn');
  if (copyPathBtn) {
    copyPathBtn.addEventListener('click', () => {
      const pathText = 'public/evride.apk';
      navigator.clipboard.writeText(pathText).then(() => {
        copyPathBtn.innerText = 'Copied to Clipboard!';
        setTimeout(() => {
          copyPathBtn.innerText = 'Copy Target Path';
        }, 2200);
      });
    });
  }
}

/**
 * 6. Non-intrusive Toast Notification
 */
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// Inline CSS for the spinner animation
const dynamicStyle = document.createElement('style');
dynamicStyle.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(dynamicStyle);
