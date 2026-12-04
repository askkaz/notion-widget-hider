const SELECTOR = '.notion-assistant-corner-origin-container, .notion-ai-button';

function hide(el) {
  el.style.setProperty('display', 'none', 'important');
}

function hideAll(root = document) {
  if (root.matches && root.matches(SELECTOR)) hide(root);
  if (root.querySelectorAll) root.querySelectorAll(SELECTOR).forEach(hide);
}

function start() {
  hideAll();
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) hideAll(node);
      });
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
