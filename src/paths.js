const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function currentRoute() {
  const pathname = window.location.pathname;
  return basePath && pathname.startsWith(`${basePath}/`)
    ? pathname.slice(basePath.length)
    : pathname;
}

// Keep local links usable when GitHub Pages serves the site below a repo path.
export function prefixLocalPaths() {
  if (!basePath) return;
  const update = (root) => {
    const elements = root.nodeType === 1
      ? [root, ...root.querySelectorAll('[href^="/"], [src^="/"]')]
      : [];
    for (const element of elements) {
      for (const attribute of ['href', 'src']) {
        const value = element.getAttribute(attribute);
        if (value?.startsWith('/') && !value.startsWith('//') && !value.startsWith(`${basePath}/`)) {
          element.setAttribute(attribute, `${basePath}${value}`);
        }
      }
    }
  };
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') update(record.target);
      for (const node of record.addedNodes) update(node);
    }
  });
  observer.observe(document.documentElement, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['href', 'src'],
  });
  update(document.documentElement);
}
