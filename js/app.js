/* ============================================================================
 *  Anchor of Home — Minimalist Offline PWA Controller
 *  Renders the Featured Verse & Message, Family Polaroid Lightbox,
 *  5 "Read Me When..." Letters, Symbol Meanings, and Offline Service Worker.
 * ============================================================================ */

(function () {
  "use strict";

  const CONTENT = window.APP_CONTENT;
  if (!CONTENT) return;

  const STORAGE_KEY = "anchor_of_home_v2_state";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { largeText: false, heroHearted: false, openedIds: [], favoriteIds: [] };
      }
      const parsed = JSON.parse(raw);
      return {
        largeText: Boolean(parsed.largeText),
        heroHearted: Boolean(parsed.heroHearted),
        openedIds: Array.isArray(parsed.openedIds) ? parsed.openedIds : [],
        favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : []
      };
    } catch {
      return { largeText: false, heroHearted: false, openedIds: [], favoriteIds: [] };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore private-mode storage errors
    }
  }

  const state = loadState();
  let activeLetterId = null;
  let deferredInstallPrompt = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 2400);
  }

  function getSymbolInfo(symbolId) {
    const list = CONTENT.symbolMeanings || [];
    return (
      list.find((s) => s.id === symbolId) || {
        id: "anchor",
        name: "Anchor",
        title: "Home & Steadfast Love",
        meaning: "Our love keeps you anchored to us."
      }
    );
  }

  function isLetterHearted(letterId) {
    return state.favoriteIds.includes(letterId) || state.openedIds.includes(letterId);
  }

  /* --------------------------------------------------------------------------
   *  HEADER & HERO CARD (FEATURED VERSE FIRST + MESSAGE + POLAROID)
   * -------------------------------------------------------------------------- */
  function renderHeaderAndHero() {
    const titleEl = $("brand-title");
    const dadEl = $("dad-name-header");
    if (titleEl) titleEl.textContent = (CONTENT.appTitle || "Anchor of Home").toUpperCase();
    if (dadEl) dadEl.textContent = (CONTENT.dadName || "Papa Ramer").toUpperCase();

    const featured = CONTENT.featuredMessage || {};
    const labelEl = $("hero-label");
    const refEl = $("hero-verse-ref");
    const verseEl = $("hero-verse-text");
    const headingEl = $("hero-title");
    const bodyEl = $("hero-message-body");
    const signoffEl = $("hero-signoff");

    if (labelEl) labelEl.textContent = featured.label || "anchor of home";
    if (refEl) refEl.textContent = featured.verseRef || "Isaiah 60:22 (KJV)";
    if (verseEl) verseEl.textContent = featured.verseText || "";
    if (headingEl) headingEl.textContent = featured.title || "In God's Perfect Time";
    if (bodyEl) bodyEl.textContent = featured.body || "";
    if (signoffEl) signoffEl.textContent = featured.signoff || CONTENT.signoff || "";

    const photo = CONTENT.photo || {};
    const heroImg = $("hero-photo-img");
    const lightboxImg = $("lightbox-img");
    const lightboxCaption = $("lightbox-caption");

    if (heroImg && photo.src) {
      heroImg.src = photo.src;
      heroImg.alt = photo.alt || "Family Polaroid";
    }
    if (lightboxImg && photo.src) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt || "Family Polaroid";
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = photo.caption || "";
    }

    syncHeroHeartUI();
  }

  function syncHeroHeartUI() {
    const btn = $("btn-hero-heart");
    if (!btn) return;
    btn.classList.toggle("hearted", state.heroHearted);
    btn.setAttribute("aria-pressed", String(state.heroHearted));
  }

  /* --------------------------------------------------------------------------
   *  CARD 2: "READ ME WHEN..." LETTERS LIST
   * -------------------------------------------------------------------------- */
  function renderLettersList() {
    const grid = $("letters-grid");
    const progressEl = $("letters-progress");
    const letters = CONTENT.readMeWhenLetters || [];
    if (!grid) return;

    grid.innerHTML = "";

    const openedCount = letters.filter((l) => state.openedIds.includes(l.id)).length;
    if (progressEl) {
      progressEl.textContent =
        openedCount > 0 ? `${openedCount} / ${letters.length} read` : `${letters.length} letters`;
    }

    letters.forEach((letter) => {
      const hearted = isLetterHearted(letter.id);
      const symbolId = letter.symbol || "anchor";

      const row = document.createElement("div");
      row.className = "letter-item";
      row.setAttribute("role", "listitem");

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "letter-open-btn";
      openBtn.setAttribute("aria-label", `${letter.title} — ${letter.subtitle}`);
      openBtn.innerHTML = `
        <span class="scene-tile" aria-hidden="true">
          <svg class="scene-svg" viewBox="0 0 80 80"><use href="#scene-${symbolId}" /></svg>
        </span>
        <span class="letter-copy">
          <span class="letter-item-title"></span>
          <span class="letter-item-sub"></span>
        </span>
      `;
      openBtn.querySelector(".letter-item-title").textContent = letter.title;
      openBtn.querySelector(".letter-item-sub").textContent = letter.subtitle;
      openBtn.addEventListener("click", () => openLetterModal(letter.id));

      const heartBtn = document.createElement("button");
      heartBtn.type = "button";
      heartBtn.className = `heart-btn${hearted ? " hearted" : ""}`;
      heartBtn.setAttribute("aria-label", `Toggle heart for ${letter.title}`);
      heartBtn.setAttribute("aria-pressed", String(hearted));
      heartBtn.innerHTML = `
        <svg class="icon heart-outline" aria-hidden="true"><use href="#icon-heart" /></svg>
        <svg class="icon heart-solid" aria-hidden="true"><use href="#icon-heart-filled" /></svg>
      `;
      heartBtn.addEventListener("click", () => toggleLetterHeart(letter.id));

      row.appendChild(openBtn);
      row.appendChild(heartBtn);
      grid.appendChild(row);
    });
  }

  function toggleLetterHeart(letterId) {
    const currentlyHearted = isLetterHearted(letterId);
    if (currentlyHearted) {
      state.favoriteIds = state.favoriteIds.filter((id) => id !== letterId);
      state.openedIds = state.openedIds.filter((id) => id !== letterId);
      showToast("Removed from hearts");
    } else {
      if (!state.favoriteIds.includes(letterId)) {
        state.favoriteIds.push(letterId);
      }
      showToast("Saved with love ♡");
    }
    saveState();
    renderLettersList();
    if (activeLetterId === letterId) {
      syncModalHeartUI(letterId);
    }
  }

  /* --------------------------------------------------------------------------
   *  MODALS: LETTER READER, POLAROID LIGHTBOX, SYMBOLS & OFFLINE VAULT
   * -------------------------------------------------------------------------- */
  function openModal(modalId) {
    const modal = $(modalId);
    if (!modal) return;
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeModal(modalId) {
    const modal = $(modalId);
    if (!modal) return;
    modal.classList.add("hidden");
    const anyOpen = document.querySelector(".modal:not(.hidden)");
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
    }
    if (modalId === "letter-modal") {
      activeLetterId = null;
    }
  }

  function closeAllModals() {
    document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
    document.body.classList.remove("modal-open");
    activeLetterId = null;
  }

  function syncModalHeartUI(letterId) {
    const btn = $("btn-modal-heart");
    if (!btn) return;
    const hearted = isLetterHearted(letterId);
    btn.classList.toggle("hearted", hearted);
    btn.setAttribute("aria-pressed", String(hearted));
  }

  function openLetterModal(letterId) {
    const letters = CONTENT.readMeWhenLetters || [];
    const letter = letters.find((l) => l.id === letterId);
    if (!letter) return;

    activeLetterId = letter.id;

    if (!state.openedIds.includes(letter.id)) {
      state.openedIds.push(letter.id);
      saveState();
      renderLettersList();
    }

    const symbolId = letter.symbol || "anchor";
    const symbolInfo = getSymbolInfo(symbolId);

    const sceneSvg = $("modal-letter-scene");
    if (sceneSvg) {
      sceneSvg.innerHTML = `<use href="#scene-${symbolId}" />`;
    }

    const symLabel = $("modal-letter-symbol-label");
    if (symLabel) {
      symLabel.textContent = `${symbolInfo.name} · ${symbolInfo.title}`;
    }

    const titleEl = $("modal-letter-title");
    const salEl = $("modal-letter-salutation");
    const bodyEl = $("modal-letter-body");
    const refEl = $("modal-letter-verse-ref");
    const verseEl = $("modal-letter-verse-text");
    const signoffEl = $("modal-letter-signoff");

    if (titleEl) titleEl.textContent = letter.title;
    if (salEl) salEl.textContent = letter.salutation || "";

    if (bodyEl) {
      bodyEl.innerHTML = "";
      (letter.paragraphs || []).forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        bodyEl.appendChild(p);
      });
    }

    if (refEl) refEl.textContent = letter.verseRef || "";
    if (verseEl) verseEl.textContent = letter.verse ? `“${letter.verse}”` : "";
    if (signoffEl) signoffEl.textContent = letter.signoff || CONTENT.signoff || "";

    syncModalHeartUI(letter.id);
    openModal("letter-modal");
  }

  function renderSymbolsGuide() {
    const listEl = $("symbols-guide-list");
    if (!listEl) return;
    listEl.innerHTML = "";

    (CONTENT.symbolMeanings || []).forEach((item) => {
      const row = document.createElement("div");
      row.className = "symbol-guide-row";
      row.innerHTML = `
        <span class="symbol-guide-tile" aria-hidden="true">
          <svg class="scene-svg" viewBox="0 0 80 80"><use href="#scene-${item.id}" /></svg>
        </span>
        <div class="symbol-guide-copy">
          <strong></strong>
          <p></p>
        </div>
      `;
      row.querySelector("strong").textContent = `${item.name} — ${item.title}`;
      row.querySelector("p").textContent = item.meaning;
      listEl.appendChild(row);
    });
  }

  /* --------------------------------------------------------------------------
   *  LARGE TEXT TOGGLE (Aa)
   * -------------------------------------------------------------------------- */
  function applyTextSize() {
    document.body.classList.toggle("large-text", state.largeText);
    const btn = $("btn-text-size");
    if (btn) {
      btn.classList.toggle("active", state.largeText);
      btn.setAttribute("aria-pressed", String(state.largeText));
    }
  }

  /* --------------------------------------------------------------------------
   *  ANDROID PWA INSTALL & SERVICE WORKER OFFLINE VAULT
   * -------------------------------------------------------------------------- */
  function setOfflineBadge(ready, detailText) {
    const pill = $("offline-pill");
    const pillText = $("offline-pill-text");
    const detail = $("offline-detail-text");

    if (pill) pill.classList.toggle("ready", Boolean(ready));
    if (pillText) {
      pillText.textContent = ready ? "Saved Offline ✓" : "Preparing offline…";
    }
    if (detail && detailText) {
      detail.textContent = detailText;
    }
  }

  function requestOfflineStatus() {
    if (!("serviceWorker" in navigator)) {
      setOfflineBadge(false, "Open in Google Chrome on Android over HTTPS to save offline.");
      return;
    }

    navigator.serviceWorker.ready
      .then((reg) => {
        const worker = reg.active || navigator.serviceWorker.controller;
        if (worker && worker.postMessage) {
          worker.postMessage({ type: "GET_OFFLINE_STATUS" });
        } else {
          setOfflineBadge(false, "Finishing offline setup… tap Verify Offline Storage in a moment.");
        }
      })
      .catch(() => {
        setOfflineBadge(false, "Offline vault activates when opened over HTTPS or localhost.");
      });
  }

  function initServiceWorker() {
    if (!("serviceWorker" in navigator)) {
      setOfflineBadge(false, "Offline mode requires a modern browser such as Chrome on Android.");
      return;
    }

    navigator.serviceWorker.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || data.type !== "OFFLINE_STATUS") return;
      if (data.ready) {
        setOfflineBadge(
          true,
          `Saved Offline ✓ (${data.cachedCount} files stored safely in cache ${data.version}, including our family Polaroid and all 5 letters).`
        );
      } else {
        setOfflineBadge(
          false,
          `Caching files (${data.cachedCount} saved so far)… keep Wi-Fi on for a few seconds.`
        );
      }
    });

    const isSecure =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if (!isSecure) {
      setOfflineBadge(
        false,
        "Previewing locally as a file. Host on Netlify Drop or GitHub Pages (HTTPS) to enable 100% offline Android installation."
      );
      return;
    }

    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        if (reg.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
        requestOfflineStatus();
        setTimeout(requestOfflineStatus, 1400);
      })
      .catch(() => {
        setOfflineBadge(false, "Could not register offline cache on this address.");
      });
  }

  function initInstallPrompt() {
    const inlineBtn = $("btn-install-inline");
    const modalBtn = $("btn-install-modal");

    const triggerInstall = async () => {
      if (!deferredInstallPrompt) {
        showToast("Use Chrome ⋮ menu → Install App");
        return;
      }
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          showToast("Installing Anchor of Home…");
          if (inlineBtn) inlineBtn.classList.add("hidden");
          if (modalBtn) modalBtn.classList.add("hidden");
        }
      } catch {
        // Ignore prompt dismissal errors
      }
      deferredInstallPrompt = null;
    };

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (inlineBtn) inlineBtn.classList.remove("hidden");
      if (modalBtn) modalBtn.classList.remove("hidden");
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (inlineBtn) inlineBtn.classList.add("hidden");
      if (modalBtn) modalBtn.classList.add("hidden");
      showToast("Installed on Home Screen ✓");
    });

    if (inlineBtn) inlineBtn.addEventListener("click", triggerInstall);
    if (modalBtn) modalBtn.addEventListener("click", triggerInstall);
  }

  /* --------------------------------------------------------------------------
   *  EVENT WIRING & BOOTSTRAP
   * -------------------------------------------------------------------------- */
  function wireEvents() {
    const textBtn = $("btn-text-size");
    if (textBtn) {
      textBtn.addEventListener("click", () => {
        state.largeText = !state.largeText;
        saveState();
        applyTextSize();
        showToast(state.largeText ? "Larger reading text on" : "Standard text size");
      });
    }

    const symbolsBtn = $("btn-symbols");
    if (symbolsBtn) {
      symbolsBtn.addEventListener("click", () => {
        requestOfflineStatus();
        openModal("symbols-modal");
      });
    }

    const heroHeartBtn = $("btn-hero-heart");
    if (heroHeartBtn) {
      heroHeartBtn.addEventListener("click", () => {
        state.heroHearted = !state.heroHearted;
        saveState();
        syncHeroHeartUI();
        showToast(state.heroHearted ? "Hearted with love ♡" : "Heart removed");
      });
    }

    const photoBtn = $("btn-open-photo");
    if (photoBtn) {
      photoBtn.addEventListener("click", () => openModal("photo-modal"));
    }

    const modalHeartBtn = $("btn-modal-heart");
    if (modalHeartBtn) {
      modalHeartBtn.addEventListener("click", () => {
        if (activeLetterId) {
          toggleLetterHeart(activeLetterId);
        }
      });
    }

    const recheckBtn = $("btn-recheck-offline");
    if (recheckBtn) {
      recheckBtn.addEventListener("click", () => {
        requestOfflineStatus();
        showToast("Checking offline vault…");
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = el.getAttribute("data-close-modal");
        if (target) closeModal(target);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllModals();
      }
    });
  }

  function init() {
    applyTextSize();
    renderHeaderAndHero();
    renderLettersList();
    renderSymbolsGuide();
    wireEvents();
    initInstallPrompt();
    initServiceWorker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
