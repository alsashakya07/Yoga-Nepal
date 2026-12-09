/** Page behaviour: scroll reveal, testimonial slider, retreat details dialog. */
(function () {
  // ---------- Scroll reveal ----------
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("in"));
  }

  // ---------- Testimonial slider ----------
  const slider = document.getElementById("testimonial-slider");
  if (slider) {
    const track = slider.querySelector(".slider-track");
    const slides = [...track.children];
    const dotsWrap = slider.querySelector(".slider-dots");
    let index = 0, timer;

    const dots = slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Show testimonial ${i + 1}`);
      b.addEventListener("click", () => { go(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, n) => d.classList.toggle("active", n === index));
      slides.forEach((s, n) => s.setAttribute("aria-hidden", String(n !== index)));
    }
    function restart() { clearInterval(timer); timer = setInterval(() => go(index + 1), 7000); }

    slider.querySelector(".slider-prev").addEventListener("click", () => { go(index - 1); restart(); });
    slider.querySelector(".slider-next").addEventListener("click", () => { go(index + 1); restart(); });
    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", restart);

    // Touch swipe
    let sx = null;
    slider.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    });
    go(0); restart();
  }

  // ---------- Retreat details dialog ----------
  const modal = document.getElementById("details-modal");
  let currentTitle = "";
  document.querySelectorAll("[data-details]").forEach(btn => {
    btn.addEventListener("click", () => {
      const r = RETREATS[btn.dataset.details];
      if (!r) return;
      currentTitle = r.title;
      modal.querySelector("#modal-title").textContent = r.title;
      modal.querySelector("#modal-desc").textContent = r.desc;
      modal.querySelector("#modal-meta").innerHTML =
        `<li><svg><use href="#i-pin"/></svg>${r.location}</li><li><svg><use href="#i-clock"/></svg>${r.duration}</li>`;
      modal.querySelector("#modal-list").innerHTML = r.items.map(i => `<li>${i}</li>`).join("");
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    });
  });
  document.getElementById("modal-book")?.addEventListener("click", () => bookViaWhatsApp(`the ${currentTitle}`));
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // click backdrop
})();
// ---------- Contact form validation ----------
const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]')?.value.trim();
    const email = contactForm.querySelector('input[type="email"]')?.value.trim();
    const message = contactForm.querySelector("textarea")?.value.trim();
    if (!name || !email || !message) {
      window.showToast?.("Please fill in name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      window.showToast?.("Please enter a valid email.");
      return;
    }
    window.showToast?.("Form noted. Please use WhatsApp to send your enquiry.");
  });
}
// ---------- Gallery lightbox ----------
const galleryImgs = [...document.querySelectorAll(".masonry img")];
if (galleryImgs.length) {
  const lb = document.createElement("div");
  lb.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.85);display:none;align-items:center;justify-content:center;z-index:9999;";
  lb.innerHTML = '<button id="lbprev" style="position:absolute;left:20px;color:#fff;font-size:2rem;background:none;border:0;">&#10094;</button><img id="lbimg" style="max-width:90%;max-height:90%;"><button id="lbnext" style="position:absolute;right:20px;color:#fff;font-size:2rem;background:none;border:0;">&#10095;</button>';
  document.body.appendChild(lb);
  let idx=0;
  function show(i){ idx=(i+galleryImgs.length)%galleryImgs.length; lb.querySelector("#lbimg").src=galleryImgs[idx].src; lb.style.display="flex"; }
  galleryImgs.forEach((img,i)=>img.addEventListener("click",()=>show(i)));
  lb.querySelector("#lbprev").addEventListener("click",()=>show(idx-1));
  lb.querySelector("#lbnext").addEventListener("click",()=>show(idx+1));
  lb.addEventListener("click",(e)=>{ if(e.target===lb) lb.style.display="none"; });
}
