function hideNotionWidget() {
  const notionWidgets = document.querySelectorAll('.notion-assistant-corner-origin-container');
  notionWidgets.forEach(widget => {
    widget.style.display = 'none !important';
  });
}

function observeForNotionWidget() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.classList && node.classList.contains('notion-assistant-corner-origin-container')) {
              node.style.display = 'none !important';
            }
            const widgets = node.querySelectorAll && node.querySelectorAll('.notion-assistant-corner-origin-container');
            if (widgets) {
              widgets.forEach(widget => {
                widget.style.display = 'none !important';
              });
            }
          }
        });
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    hideNotionWidget();
    observeForNotionWidget();
  });
} else {
  hideNotionWidget();
  observeForNotionWidget();
}