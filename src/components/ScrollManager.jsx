import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const RETRY_INTERVAL = 16;
const MAX_ATTEMPTS = 40;

/**
 * Owns all scroll positioning for the app:
 *  - a location with a hash scrolls that section into view
 *  - any other navigation starts at the top of the page
 */
const ScrollManager = () => {
  const { pathname, hash, key, state } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const cameFromAnotherRoute = previousPath.current !== pathname;
    previousPath.current = pathname;

    const target = state?.scrollTo ? `#${state.scrollTo}` : hash || null;

    if (!target || target === "#home") {
      window.scrollTo({
        top: 0,
        behavior: cameFromAnotherRoute ? "instant" : "smooth",
      });
      return;
    }

    let timer;
    let attempts = 0;

    const scrollToTarget = () => {
      let element = null;
      try {
        element = document.querySelector(target);
      } catch {
        // Malformed fragment is not a valid selector - treat as no target.
      }

      if (element) {
        element.scrollIntoView({
          behavior: cameFromAnotherRoute ? "instant" : "smooth",
          block: "start",
        });
        return;
      }

      if (attempts++ < MAX_ATTEMPTS) {
        timer = setTimeout(scrollToTarget, RETRY_INTERVAL);
        return;
      }

      window.scrollTo({ top: 0, behavior: "instant" });
    };

    scrollToTarget();
    return () => clearTimeout(timer);
  }, [pathname, hash, key, state]);

  return null;
};

export default ScrollManager;
