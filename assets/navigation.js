(() => {
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const masthead = document.querySelector(".masthead");
  if (!sections.length || sections.some(section => !section)) return;
  let queued = false;

  function updateLocation() {
    queued = false;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const anchor = sections.find(section => "#" + section.id === location.hash);
    const readingLine = masthead.getBoundingClientRect().bottom + 28;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) current = section;
    }
    if (maxScroll > 0 && scrollY >= maxScroll - 2) current = sections[sections.length - 1];
    if (anchor) {
      // Two lower sections can share a scroll position on a tall screen.
      const margin = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0;
      const nativeTarget = Math.min(maxScroll, Math.max(0, anchor.getBoundingClientRect().top + scrollY - margin));
      if (Math.abs(scrollY - nativeTarget) <= 2) current = anchor;
    }
    links.forEach((link, index) => {
      if (sections[index] === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function scheduleUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateLocation);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  updateLocation();
})();
