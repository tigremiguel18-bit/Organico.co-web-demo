document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const cursor = document.getElementById("cursor");
  const cursorText = cursor?.querySelector("span");

  // Navbar compact
  const onScroll = () => {
    if (window.scrollY > 40) nav?.classList.add("compact");
    else nav?.classList.remove("compact");

    // Hero parallax
    const heroMedia = document.querySelector(".hero__media");
    if (heroMedia) {
      const y = Math.min(window.scrollY * 0.12, 95);
      heroMedia.style.transform = `translate3d(0, ${y}px, 0) rotate(2.3deg)`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenu(open) {
    burger?.classList.toggle("active", open);
    mobileMenu?.classList.toggle("open", open);
    burger?.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }

  burger?.addEventListener("click", () => {
    setMenu(!mobileMenu.classList.contains("open"));
  });

  mobileMenu?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => setMenu(false));
  });

  // Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px" });

    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  // Interactive menu preview
  const rows = document.querySelectorAll(".menu-row");
  const preview = document.getElementById("menuPreview");
  const previewWrap = document.querySelector(".menu-browser__visual");
  const label = document.getElementById("menuLabel");

  function activateRow(row) {
    rows.forEach(r => r.classList.remove("active"));
    row.classList.add("active");

    const src = row.dataset.img;
    const text = row.dataset.label;

    previewWrap?.classList.add("changing");

    setTimeout(() => {
      if (preview) {
        preview.src = src;
        preview.alt = text || "Vista previa del menú";
      }
      if (label) label.textContent = text || "";
      previewWrap?.classList.remove("changing");
    }, 180);
  }

  rows.forEach(row => {
    row.addEventListener("mouseenter", () => activateRow(row));
    row.addEventListener("focus", () => activateRow(row));
    row.addEventListener("click", () => activateRow(row));
  });

  // Custom cursor
  if (window.matchMedia("(pointer:fine)").matches && cursor) {
    let x = -100, y = -100, cx = -100, cy = -100;

    document.addEventListener("mousemove", e => {
      x = e.clientX;
      y = e.clientY;
      cursor.classList.add("visible");
    });

    function animateCursor() {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll("[data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", () => {
        if (cursorText) cursorText.textContent = el.dataset.cursor || "VIEW";
      });
      el.addEventListener("mouseleave", () => {
        if (cursorText) cursorText.textContent = "VIEW";
      });
    });
  }

  // Lightbox for feed images
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".feed-card").forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (!img || !lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeLightbox();
      setMenu(false);
    }
  });
});
