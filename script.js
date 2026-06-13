const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const slideMode = document.body.dataset.pageMode === "slides";

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const group = trigger.closest(".nav-group");
    const isOpen = group.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));

    document.querySelectorAll(".nav-group").forEach((otherGroup) => {
      if (otherGroup === group) return;
      otherGroup.classList.remove("is-open");
      otherGroup.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
    });
  });
});

const updateHeader = () => {
  header.dataset.elevated = String(window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const panels = document.querySelectorAll(
  ".logo-gate, .hero, .doctor-marquee-section, .partner-marquee-section, .trust-strip, .section, .contact",
);
const slideDots = document.querySelectorAll(".slide-dots a");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const panelList = Array.from(panels);
let activePanelIndex = 0;
let isPaging = false;

panels.forEach((panel) => panel.classList.add("scroll-panel"));

if (reduceMotion || !("IntersectionObserver" in window)) {
  panels.forEach((panel) => panel.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.34,
      rootMargin: "0px 0px -12% 0px",
    },
  );

  panels.forEach((panel) => revealObserver.observe(panel));
}

const setActiveDot = (id) => {
  slideDots.forEach((dot) => {
    dot.classList.toggle("is-active", dot.dataset.slideTarget === id);
  });
};

const getPanelId = (panel) => {
  if (panel.classList.contains("logo-gate")) return "top";
  return panel.id || "";
};

const getPanelIndexById = (id) => panelList.findIndex((panel) => getPanelId(panel) === id);

const playJelly = (panel) => {
  if (reduceMotion) return;
  panel.classList.remove("is-jelly");
  void panel.offsetWidth;
  panel.classList.add("is-jelly");
  window.setTimeout(() => panel.classList.remove("is-jelly"), 820);
};

const goToPanel = (index) => {
  const targetIndex = Math.max(0, Math.min(panelList.length - 1, index));
  const panel = panelList[targetIndex];

  if (!panel || targetIndex === activePanelIndex && isPaging) return;

  activePanelIndex = targetIndex;
  isPaging = true;
  setActiveDot(getPanelId(panel));
  panel.classList.add("is-visible");
  playJelly(panel);
  panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

  window.setTimeout(() => {
    isPaging = false;
  }, reduceMotion ? 80 : 850);
};

document.querySelectorAll(".site-nav a, .slide-dots a, .brand, .hero-actions a, .nav-cta").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    header.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    document.querySelectorAll(".nav-group").forEach((group) => {
      group.classList.remove("is-open");
      group.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
    });

    if (!slideMode || !href) return;

    const targetUrl = new URL(href, window.location.href);
    const samePageHash = targetUrl.pathname === window.location.pathname && targetUrl.hash;
    if (!samePageHash) return;

    const targetIndex = getPanelIndexById(targetUrl.hash.slice(1));
    if (targetIndex < 0) return;

    event.preventDefault();
    goToPanel(targetIndex);
  });
});

const enableSlidePaging = () => {
  window.addEventListener(
    "wheel",
    (event) => {
      if (reduceMotion || Math.abs(event.deltaY) < 12) return;

      event.preventDefault();
      if (isPaging) return;

      goToPanel(activePanelIndex + (event.deltaY > 0 ? 1 : -1));
    },
    { passive: false },
  );

  window.addEventListener("keydown", (event) => {
    const keys = ["ArrowDown", "PageDown", "ArrowUp", "PageUp", "Home", "End"];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    if (isPaging && event.key !== "Home" && event.key !== "End") return;

    if (event.key === "Home") {
      goToPanel(0);
      return;
    }

    if (event.key === "End") {
      goToPanel(panelList.length - 1);
      return;
    }

    goToPanel(activePanelIndex + (event.key === "ArrowDown" || event.key === "PageDown" ? 1 : -1));
  });
};

if (slideMode) {
  enableSlidePaging();
}

if (slideDots.length) {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visibleEntry) {
        const visibleId = getPanelId(visibleEntry.target);
        const visibleIndex = getPanelIndexById(visibleId);
        if (visibleIndex >= 0) activePanelIndex = visibleIndex;
        setActiveDot(visibleId);
      }
    },
    {
      threshold: [0.35, 0.55, 0.75],
    },
  );

  panels.forEach((panel) => activeObserver.observe(panel));
  setActiveDot("top");
}
