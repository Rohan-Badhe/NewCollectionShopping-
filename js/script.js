/* =========================================================
   NEW COLLECTION SHOPPING
   PREMIUM INTERACTIONS & EDITORIAL MODALS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =======================================================
     PRELOADER
  ======================================================= */
  const loader = document.getElementById("loader");

  const hideLoader = () => {
    if (loader) {
      loader.classList.add("hidden");
    }
  };

  if (document.readyState === "complete") {
    setTimeout(hideLoader, 450);
  } else {
    window.addEventListener("load", () => {
      setTimeout(hideLoader, 500);
    });
    // Fallback so loader never stalls on slow external assets
    setTimeout(hideLoader, 1800);
  }

  /* =======================================================
     HEADER & ACTIVE SECTION TRACKING
  ======================================================= */
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
  const trackedSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const handleHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 60);

    const scrollPos = window.scrollY + 180;
    let currentId = "";

    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = `#${sec.id}`;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === currentId);
    });
  };

  window.addEventListener("scroll", handleHeader, { passive: true });
  handleHeader();

  /* =======================================================
     MOBILE MENU
  ======================================================= */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

  const setMenuState = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("open");
      setMenuState(!isOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  /* =======================================================
     SCROLL REVEAL
  ======================================================= */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  /* =======================================================
     CUSTOM CURSOR & MAGNETIC BUTTONS (FINE POINTER ONLY)
  ======================================================= */
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const cursor = document.getElementById("cursor");
  const cursorDot = document.getElementById("cursorDot");

  if (isFinePointer && cursor && cursorDot) {
    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let cursorVisible = false;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!cursorVisible) {
        currentX = mouseX;
        currentY = mouseY;
        cursor.classList.add("visible");
        cursorDot.classList.add("visible");
        cursorVisible = true;
      }

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateCursor = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;
      cursor.style.left = `${currentX}px`;
      cursor.style.top = `${currentY}px`;
      requestAnimationFrame(animateCursor);
    };

    animateCursor();

    const interactiveElements = document.querySelectorAll(
      "a, button, .image-frame"
    );

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", () => cursor.classList.add("active"));
      element.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });

    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("mousemove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      });

      element.addEventListener("mouseleave", () => {
        element.style.transform = "translate(0, 0)";
      });
    });
  }

  /* =======================================================
     SMOOTH ANCHOR SCROLL
  ======================================================= */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* =======================================================
     IMAGE PARALLAX (DESKTOP)
  ======================================================= */
  const parallaxImages = document.querySelectorAll(
    ".story-image img, .contact-image img"
  );

  const handleParallax = () => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      parallaxImages.forEach((img) => {
        img.style.transform = "";
      });
      return;
    }

    const windowHeight = window.innerHeight;
    parallaxImages.forEach((image) => {
      const rect = image.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > windowHeight) return;

      const progress =
        (windowHeight - rect.top) / (windowHeight + rect.height);
      const movement = (progress - 0.5) * 18;
      image.style.transform = `translateY(${movement}px) scale(1.04)`;
    });
  };

  window.addEventListener("scroll", handleParallax, { passive: true });

  /* =======================================================
     BRAND FILM CONTROLS (PLAY/PAUSE, SOUND, PROGRESS)
  ======================================================= */
  const filmVideo = document.getElementById("brandFilmVideo");
  const filmToggleBtn = document.getElementById("filmToggleBtn");
  const filmSoundBtn = document.getElementById("filmSoundBtn");
  const filmProgressBar = document.getElementById("filmProgressBar");

  if (filmVideo) {
    if (filmToggleBtn) {
      filmToggleBtn.addEventListener("click", () => {
        if (filmVideo.paused) {
          filmVideo.play().catch(() => {});
          filmToggleBtn.textContent = "Pause";
          filmToggleBtn.setAttribute("aria-label", "Pause film");
        } else {
          filmVideo.pause();
          filmToggleBtn.textContent = "Play";
          filmToggleBtn.setAttribute("aria-label", "Play film");
        }
      });
    }

    if (filmSoundBtn) {
      filmSoundBtn.addEventListener("click", () => {
        filmVideo.muted = !filmVideo.muted;
        const isMuted = filmVideo.muted;
        filmSoundBtn.textContent = isMuted ? "Sound Off" : "Sound On";
        filmSoundBtn.setAttribute(
          "aria-label",
          isMuted ? "Unmute film audio" : "Mute film audio"
        );
      });
    }

    if (filmProgressBar) {
      filmVideo.addEventListener("timeupdate", () => {
        if (!filmVideo.duration) return;
        const pct = (filmVideo.currentTime / filmVideo.duration) * 100;
        filmProgressBar.style.width = `${pct}%`;
      });
    }
  }

  /* =======================================================
     EDITORIAL MODAL SYSTEM (PIECES, ARTICLES, ENQUIRY)
  ======================================================= */
  const modal = document.getElementById("siteModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  let lastTrigger = null;

  const PIECES = {
    "quiet-gold": {
      eyebrow: "01 / EVERYDAY",
      title: "Quiet Gold",
      image: "assets/images/collection-01.jpg",
      alt: "Quiet Gold layered mangalsutra and floral stud set",
      description:
        "A refined multi-strand black-bead mangalsutra paired with floral gold studs — designed for effortless daily wear without losing ceremonial warmth.",
      details: [
        ["Silhouette", "Long multi-strand mangalsutra & studs"],
        ["Finish", "Hand-burnished 22k gold tone"],
        ["Stone Accent", "Deep ruby cabochon center"],
        ["Occasion", "Everyday & intimate gatherings"],
      ],
    },
    "heirloom-edit": {
      eyebrow: "02 / STATEMENT",
      title: "The Heirloom Edit",
      image: "assets/images/collection-02.jpg",
      alt: "The Heirloom Edit carved gold medallion necklace and earrings",
      description:
        "Anchored by an intricately beaded medallion pendant and delicate ghungroo drops, this edit bridges ancestral craft with modern drape.",
      details: [
        ["Silhouette", "Statement medallion & matching ear studs"],
        ["Craft", "Granulated border & filigree detailing"],
        ["Stone Accent", "Faceted crimson center stone"],
        ["Occasion", "Festive & celebratory evenings"],
      ],
    },
    "after-dusk": {
      eyebrow: "03 / OCCASION",
      title: "After Dusk",
      image: "assets/images/collection-03.jpg",
      alt: "After Dusk peacock filigree stone-studded collar necklace",
      description:
        "Twin openwork peacock medallions suspended from a sculpted ruby-and-crystal collar, finished with luminous freshwater pearl drops.",
      details: [
        ["Silhouette", "Sculpted collar & peacock drop earrings"],
        ["Detailing", "Micro-pave stones & twin peacock crests"],
        ["Accent", "Natural-luster pearl droplets"],
        ["Occasion", "Bridal, sangeet & after-hours"],
      ],
    },
  };

  const ARTICLES = {
    "our-story": {
      eyebrow: "04 / OUR STORY",
      title: "Rooted in tradition. Made for now.",
      paragraphs: [
        "New Collection Shopping began with a quiet observation: the pieces we reach for most are rarely the loudest ones in the room. They are the ones that carry memory — the curve of a traditional motif softened for how we live and dress today.",
        "Working alongside master karigars across India, every silhouette starts on paper before moving to wax, metal, and hand-setting. Rather than rushing seasonal volume, each release is produced in considered batches so every clasp, bead strand, and bezel receives patient attention.",
        "Whether worn over crisp cotton on an ordinary morning or layered with heirloom silk at a celebration, our pieces are made to become unmistakably yours.",
      ],
    },
    renaissance: {
      eyebrow: "JOURNAL · CULTURE · 04.06.26",
      title: "Why Indian jewellery is having a quiet renaissance.",
      paragraphs: [
        "Across generations, Indian adornment has held stories of region, ritual, and craft. Today, a new generation of wearers is returning to those enduring motifs — jhumkas, mangalsutras, pearl chains, and temple filigree — with a gentler sensibility.",
        "Instead of saving heritage pieces solely for locked velvet boxes, wearers are pairing intricate gold work with understated silhouettes, breathable linens, and personal styling. The ornament no longer overwhelms; it completes.",
        "At New Collection Shopping, this quiet renaissance guides every proportion we sketch: honoring centuries-old technique while leaving room for modern ease.",
      ],
    },
    atelier: {
      eyebrow: "NOTES FROM THE ATELIER",
      title: "Fourteen hands, one unhurried piece.",
      paragraphs: [
        "From the initial sketch to the final cotton-wheel buff, a single New Collection Shopping piece passes through more than fourteen distinct artisan steps — shaping, filigree soldering, stone setting, bead stringing, and quality inspection.",
        "Every black-bead strand is tension-checked by hand so it rests naturally against the collarbone, while every pearl drop is matched for tone and balance.",
        "Curious about a bespoke adjustment or custom length? Reach out to our atelier for a private consultation.",
      ],
    },
  };

  const openModal = (html, triggerEl = null) => {
    if (!modal || !modalBody) return;
    lastTrigger = triggerEl || document.activeElement;
    modalBody.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  const renderPieceModal = (pieceKey, trigger) => {
    const piece = PIECES[pieceKey];
    if (!piece) return;

    const detailsMarkup = piece.details
      .map(
        ([label, value]) =>
          `<li><span>${label}</span><span>${value}</span></li>`
      )
      .join("");

    openModal(
      `
      <div class="modal-piece">
        <div class="modal-piece-media">
          <img src="${piece.image}" alt="${piece.alt}" />
        </div>
        <div class="modal-piece-body">
          <span class="modal-eyebrow">${piece.eyebrow}</span>
          <h2 class="modal-title" id="modalTitle">${piece.title}</h2>
          <p class="modal-copy">${piece.description}</p>
          <ul class="modal-details">${detailsMarkup}</ul>
          <div class="enquiry-actions">
            <button
              type="button"
              class="btn-primary js-switch-enquiry"
              data-subject="${piece.title}"
            >
              Enquire about this piece ↗
            </button>
          </div>
        </div>
      </div>
      `,
      trigger
    );
  };

  const renderArticleModal = (articleKey, trigger) => {
    const article = ARTICLES[articleKey];
    if (!article) return;

    const bodyHtml = article.paragraphs.map((p) => `<p>${p}</p>`).join("");

    openModal(
      `
      <div class="modal-article">
        <span class="modal-eyebrow">${article.eyebrow}</span>
        <h2 class="modal-title" id="modalTitle">${article.title}</h2>
        ${bodyHtml}
        <div class="enquiry-actions">
          <button
            type="button"
            class="btn-primary js-switch-enquiry"
            data-subject="Atelier Consultation"
          >
            Book a private consultation ↗
          </button>
        </div>
      </div>
      `,
      trigger
    );
  };

  const renderEnquiryModal = (subject = "General Enquiry", note = "", trigger = null) => {
    const options = [
      "General Enquiry",
      "Quiet Gold",
      "The Heirloom Edit",
      "After Dusk",
      "Everyday Collection",
      "Festive Edit",
      "Bridal Trousseau",
      "Bespoke Commission",
      "Private Consultation",
      "Atelier Consultation",
    ];

    const optionsMarkup = options
      .map(
        (opt) =>
          `<option value="${opt}" ${opt === subject ? "selected" : ""}>${opt}</option>`
      )
      .join("");

    openModal(
      `
      <div class="modal-enquiry">
        <span class="modal-eyebrow">PRIVATE CONCIERGE</span>
        <h2 class="modal-title" id="modalTitle">Begin a conversation.</h2>
        <p class="modal-copy">
          ${note || "Share the piece or occasion you have in mind. Our atelier will respond with availability, pricing, and bespoke styling details."}
        </p>

        <form class="enquiry-form" id="enquiryForm">
          <div class="enquiry-row">
            <div class="enquiry-field">
              <label for="enqName">Your Name</label>
              <input id="enqName" name="name" type="text" placeholder="Ananya Sharma" required />
            </div>
            <div class="enquiry-field">
              <label for="enqContact">Email or Phone</label>
              <input id="enqContact" name="contact" type="text" placeholder="you@example.com" required />
            </div>
          </div>

          <div class="enquiry-field">
            <label for="enqSubject">Collection / Piece</label>
            <select id="enqSubject" name="subject">
              ${optionsMarkup}
            </select>
          </div>

          <div class="enquiry-field">
            <label for="enqMessage">Notes or Occasion</label>
            <textarea
              id="enqMessage"
              name="message"
              rows="3"
              placeholder="Tell us about your preferred silhouette, timeline, or styling questions..."
            ></textarea>
          </div>

          <div class="enquiry-actions">
            <button type="submit" class="btn-primary">
              Send via Email ↗
            </button>
            <a
              href="https://www.instagram.com/newcollectionshopping?stkn=MXhoMG1vdzB0OW9kNw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary"
            >
              Message on Instagram ↗
            </a>
          </div>
          <div class="enquiry-status" id="enquiryStatus" aria-live="polite"></div>
        </form>
      </div>
      `,
      trigger
    );

    const form = document.getElementById("enquiryForm");
    const status = document.getElementById("enquiryStatus");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const name = data.get("name");
        const contact = data.get("contact");
        const chosenSubject = data.get("subject");
        const message = data.get("message") || "I would love to learn more.";

        const mailSubject = encodeURIComponent(
          `[New Collection Shopping] ${chosenSubject} — ${name}`
        );
        const mailBody = encodeURIComponent(
          `Name: ${name}\nContact: ${contact}\nInterest: ${chosenSubject}\n\nNotes:\n${message}`
        );

        if (status) {
          status.textContent =
            "Opening your email client — or feel free to message us directly on Instagram.";
        }

        window.location.href = `mailto:hello@newcollectionshopping.com?subject=${mailSubject}&body=${mailBody}`;
      });
    }
  };

  // Delegated click handlers
  document.addEventListener("click", (event) => {
    const pieceTrigger = event.target.closest(".js-open-piece, .collection-item[data-piece]");
    if (pieceTrigger) {
      renderPieceModal(pieceTrigger.dataset.piece, pieceTrigger);
      return;
    }

    const articleTrigger = event.target.closest(".js-open-article");
    if (articleTrigger) {
      renderArticleModal(articleTrigger.dataset.article, articleTrigger);
      return;
    }

    const enquiryTrigger = event.target.closest(".js-open-enquiry");
    if (enquiryTrigger) {
      event.preventDefault();
      renderEnquiryModal(
        enquiryTrigger.dataset.enquirySubject || "General Enquiry",
        enquiryTrigger.dataset.enquiryNote || "",
        enquiryTrigger
      );
      return;
    }

    const switchEnquiry = event.target.closest(".js-switch-enquiry");
    if (switchEnquiry) {
      renderEnquiryModal(
        switchEnquiry.dataset.subject || "General Enquiry",
        "",
        lastTrigger
      );
    }
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  /* =======================================================
     ESCAPE KEY
  ======================================================= */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
      if (modal && modal.classList.contains("open")) {
        closeModal();
      }
    }
  });
});
