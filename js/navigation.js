/** Navigation: sticky header state, mobile menu, active link, back-to-top, toasts. */
(function () {
  const header = document.getElementById("site-header");
  const burger = document.getElementById("hamburger");
  const toTop = document.getElementById("to-top");
  const toast = document.getElementById("toast");
  let toastTimer;

  window.showToast = function (msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 60);
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1024) setMenu(false); });

  // Anchor clicks: close menu, show "coming soon" notices for unbuilt pages
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a.dataset.soon) { e.preventDefault(); showToast(a.dataset.soon); setMenu(false); return; }
    if (a.closest("#main-nav")) setMenu(false);
  });

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Highlight the nav link of the section in view
  const links = [...document.querySelectorAll("#main-nav .nav-link")].filter(l => l.getAttribute("href").length > 1 && !l.dataset.soon);
  const map = new Map(links.map(l => [l.getAttribute("href").slice(1), l]));
  const sections = [...map.keys()].map(id => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove("active"));
          map.get(en.target.id)?.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
  }
})();
