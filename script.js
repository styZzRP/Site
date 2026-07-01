/* ============================================================
   LANCEE INSTALLATIETECHNIEK — interactie
   ============================================================ */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Nav: scroll-status + mobiel menu ---------- */
(() => {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("nav--scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    links.classList.toggle("open");
  });

  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      links.classList.remove("open");
    })
  );
})();

/* ---------- Scroll-reveal ---------- */
(() => {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reducedMotion) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );
  els.forEach((el) => io.observe(el));
})();

/* ---------- Tellende statistieken ---------- */
(() => {
  const nums = document.querySelectorAll(".stat__num");
  if (!nums.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1800;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toLocaleString("nl-NL");
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (reducedMotion || !("IntersectionObserver" in window)) {
    nums.forEach((el) => (el.textContent = parseInt(el.dataset.count, 10).toLocaleString("nl-NL")));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.6 }
  );
  nums.forEach((el) => io.observe(el));
})();

/* ---------- FAQ: één vraag tegelijk open ---------- */
(() => {
  const items = document.querySelectorAll(".faq__item");
  items.forEach((item) =>
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    })
  );
})();

/* ---------- Contactformulier (demo) ---------- */
(() => {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Geen backend gekoppeld: toon bevestiging en maak het formulier leeg.
    success.hidden = false;
    form.reset();
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();

/* ---------- Jaartal in footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
