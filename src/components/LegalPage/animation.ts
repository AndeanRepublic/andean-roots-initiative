/** Space left above a section when we scroll to it (clears the floating header). */
const SCROLL_OFFSET_REM = 7;
/** A section becomes current once its top is this far below the scroll offset. */
const ACTIVE_TOLERANCE_REM = 2;
/** Safety release for the click lock if Lenis never reports completion. */
const CLICK_LOCK_MS = 2000;
const SCROLL_DURATION = 1.1;

type LenisLike = {
  scrollTo: (
    target: HTMLElement | number,
    options?: { offset?: number; duration?: number; onComplete?: () => void },
  ) => void;
};

let cleanup: (() => void) | null = null;

const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const scrollOffset = () => SCROLL_OFFSET_REM * rem();
const getLenis = () => (window as unknown as { lenis?: LenisLike }).lenis;

/** Last section whose top has crossed the active line; the last one when the page bottom is reached. */
function findActiveIndex(sections: HTMLElement[]) {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return sections.length - 1;

  const line = scrollOffset() + ACTIVE_TOLERANCE_REM * rem();
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= line) active = index;
  });
  return active;
}

/** Index for legal pages: click-to-scroll through Lenis and scroll spy. */
export function initLegalPage() {
  cleanup?.();
  cleanup = null;

  const root = document.querySelector<HTMLElement>('[data-legal-page]');
  if (!root) return;

  const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-legal-section]'));
  if (!sections.length) return;

  const links = Array.from(root.querySelectorAll<HTMLElement>('[data-legal-toc-link]'));
  const anchors = Array.from(
    root.querySelectorAll<HTMLAnchorElement>('[data-legal-toc-link], [data-legal-anchor]'),
  );

  let activeIndex = -1;
  let lockedIndex: number | null = null;
  let lockTimer = 0;
  let frame = 0;

  const setActive = (index: number) => {
    if (index === activeIndex) return;
    activeIndex = index;
    links.forEach((link, i) => link.toggleAttribute('data-active', i === index));
  };

  const update = () => {
    frame = 0;
    setActive(lockedIndex ?? findActiveIndex(sections));
  };
  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const releaseLock = () => {
    window.clearTimeout(lockTimer);
    lockedIndex = null;
    requestUpdate();
  };

  // We scroll ourselves: the native hash jump fights Lenis and lands on the wrong section.
  const onAnchorClick = (event: MouseEvent) => {
    const anchor = event.currentTarget as HTMLAnchorElement;
    const id = anchor.hash.slice(1);
    const index = sections.findIndex((section) => section.id === id);
    if (index === -1) return;

    event.preventDefault();
    lockedIndex = index;
    setActive(index);
    window.clearTimeout(lockTimer);
    lockTimer = window.setTimeout(releaseLock, CLICK_LOCK_MS);
    history.replaceState(history.state, '', `#${id}`);

    const target = sections[index];
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -scrollOffset(),
        duration: SCROLL_DURATION,
        onComplete: releaseLock,
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - scrollOffset();
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  anchors.forEach((anchor) => anchor.addEventListener('click', onAnchorClick));
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  setActive(findActiveIndex(sections));

  const teardown = () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(lockTimer);
    anchors.forEach((anchor) => anchor.removeEventListener('click', onAnchorClick));
    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', requestUpdate);
    document.removeEventListener('astro:before-swap', teardown);
    cleanup = null;
  };
  document.addEventListener('astro:before-swap', teardown);
  cleanup = teardown;
}
