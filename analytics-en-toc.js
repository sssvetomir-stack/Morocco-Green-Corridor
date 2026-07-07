(function () {
  const topLevelSections = [
    /^Abstract$/i,
    /^Introduction$/i,
    /^1\.\s+Project Relevance/i,
    /^2\.\s+Goal, Objectives/i,
    /^3\.\s+Methodological Basis/i,
    /^4\.\s+Project Concept/i,
    /^5\.\s+Basic Module Architecture/i,
    /^6\.\s+Water Model/i,
    /^7\.\s+Territorial Zoning/i,
    /^8\.\s+Planting Strategy/i,
    /^9\.\s+Soil, Compost/i,
    /^10\.\s+Pilot Implementation Plan/i,
    /^11\.\s+Performance Metrics/i,
    /^12\.\s+Financial Model/i,
    /^13\.\s+Organizational Model/i,
    /^14\.\s+Scaling to a 5 km Pilot/i,
    /^15\.\s+Risk Management System/i,
    /^16\.\s+Key Performance Indicators/i,
    /^17\.\s+Expected Pilot Results/i,
    /^18\.\s+Long-Term Vision/i,
    /^Conclusion$/i
  ];

  const slugify = (text) => text
    .toLowerCase()
    .replace(/&[#a-z0-9]+;/gi, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const shortTitle = (text) => text
    .replace(/^(\d+\.\s+)(.+)$/u, "$1$2")
    .replace(/\s+/g, " ")
    .trim();

  const isTopLevel = (text) => topLevelSections.some((pattern) => pattern.test(text));

  let activeObserver = null;

  function initAnalyticsEnToc() {
    const paper = document.querySelector(".document-paper");
    const toc = document.querySelector("#analytics-en-toc");
    if (!paper || !toc) return;

    if (activeObserver) {
      activeObserver.disconnect();
      activeObserver = null;
    }
    toc.innerHTML = "";

    const sectionIndex = document.querySelector(".document-section-index");
    const toggle = document.querySelector(".document-index-toggle");
    if (sectionIndex && toggle && !toggle.dataset.tocToggleReady) {
      toggle.dataset.tocToggleReady = "true";
      toggle.addEventListener("click", () => {
        const collapsed = sectionIndex.classList.toggle("is-collapsed");
        toggle.setAttribute("aria-expanded", String(!collapsed));
        toggle.textContent = collapsed ? "Show" : "Hide";
      });
    }

    const links = [];
    let currentTopLevel = null;

    paper.querySelectorAll("h2, h3").forEach((heading) => {
      const text = heading.textContent.trim();
      if (!text) return;

      const topLevel = heading.tagName === "H2" && isTopLevel(text);
      const subLevel = heading.tagName === "H3" && currentTopLevel;
      if (!topLevel && !subLevel) return;

      if (!heading.id) {
        const base = slugify(text) || `section-${links.length + 1}`;
        let id = base;
        let counter = 2;
        while (document.getElementById(id)) {
          id = `${base}-${counter}`;
          counter += 1;
        }
        heading.id = id;
      }

      if (topLevel) currentTopLevel = heading;

      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = shortTitle(text);
      link.className = topLevel ? "toc-major" : "toc-sub";
      toc.appendChild(link);
      links.push({ heading, link });
    });

    if (!links.length) return;

    const tocLinks = Array.from(toc.querySelectorAll("a"));
    tocLinks.forEach((link, index) => {
      if (!link.classList.contains("toc-major")) return;
      const nested = [];
      let cursor = tocLinks[index + 1];
      while (cursor && cursor.classList.contains("toc-sub")) {
        nested.push(cursor);
        cursor = tocLinks[tocLinks.indexOf(cursor) + 1];
      }
      if (!nested.length) return;

      link.classList.add("has-children");
      link.setAttribute("aria-expanded", "false");
      nested.forEach((child) => child.classList.add("is-hidden"));

      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const expanded = link.getAttribute("aria-expanded") === "true";
        if (!expanded) {
          event.preventDefault();
          link.setAttribute("aria-expanded", "true");
          nested.forEach((child) => child.classList.remove("is-hidden"));
          return;
        }
        nested.forEach((child) => child.classList.add("is-hidden"));
        link.setAttribute("aria-expanded", "false");
      });
    });

    const setActive = (target) => {
      const active = links.find(({ link }) => link.hash === `#${target.id}`);
      links.forEach(({ link }) => link.classList.toggle("is-active", link === active?.link));
      if (active?.link.classList.contains("toc-sub")) {
        let previous = active.link.previousElementSibling;
        while (previous && !previous.classList.contains("toc-major")) {
          previous = previous.previousElementSibling;
        }
        if (previous) {
          previous.setAttribute("aria-expanded", "true");
          let cursor = previous.nextElementSibling;
          while (cursor && cursor.classList.contains("toc-sub")) {
            cursor.classList.remove("is-hidden");
            cursor = cursor.nextElementSibling;
          }
        }
      }
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target);
    }, {
      rootMargin: "-18% 0px -72% 0px",
      threshold: 0.01
    });

    links.forEach(({ heading }) => observer.observe(heading));
    activeObserver = observer;
    setActive(links[0].heading);
  }

  window.initAnalyticsEnToc = initAnalyticsEnToc;
  document.addEventListener("DOMContentLoaded", initAnalyticsEnToc);
}());
