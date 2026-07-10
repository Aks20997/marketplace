/* eslint-disable */
// AUTO-GENERATED verbatim from Webflow reference. Do not edit by hand.
export default [
function block0() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap || !window.Draggable) return;
  gsap.registerPlugin(Draggable);
  if (window.InertiaPlugin) gsap.registerPlugin(InertiaPlugin);
  /* ===============================
     USER CONTROLS
  =============================== */
  var END_SPACE_PX = 48;
  var progressTrackSel = ".slider-progress-container";
  var progressSwitchSel = ".slider-progress-switch";
  // Mobile breakpoint where the bug happens
  var MOBILE_MAX_PX = 479; // change to 767 if you also want tablet fixed
  /* ===============================
     INJECT CSS (inside script)
     - Doesn’t set widths
     - Makes % widths behave with padding
  =============================== */
  function ensureInjectedCSS() {
    var id = "snaxx-slider-02-inline-width-fix";
    if (document.getElementById(id)) return;
    var style = document.createElement("style");
    style.id = id;
    style.textContent =
      "@media (max-width:" + MOBILE_MAX_PX + "px){" +
      "  .product-slider-02 .product-slide-02{box-sizing:border-box !important;}" +
      "}";
    document.head.appendChild(style);
  }
  ensureInjectedCSS();
  function isMobile() {
    return (window.innerWidth || 0) <= MOBILE_MAX_PX;
  }
  /* ===============================
     ELEMENTS
  =============================== */
  var root = document.querySelector(".product-slider-02");
  if (!root) return;
  var mask = root.querySelector(".product-slider-mask");
  if (!mask) return;
  var initialSlides = gsap.utils.toArray(mask.querySelectorAll(".product-slide-02"));
  if (!initialSlides.length) return;
  var progressTrack = document.querySelector(progressTrackSel);
  var progressSwitch = document.querySelector(progressSwitchSel);
  /* ===============================
     BUILD REAL TRACK
  =============================== */
  var track = mask.querySelector(".gsap-track-02");
  if (!track) {
    track = document.createElement("div");
    track.className = "gsap-track-02";
    mask.appendChild(track);
    initialSlides.forEach(function (s) { track.appendChild(s); });
  }
  var slides = gsap.utils.toArray(track.querySelectorAll(".product-slide-02"));
  if (!slides.length) return;
  /* ===============================
     END SPACER
  =============================== */
  var endSpacer = track.querySelector(".gsap-end-spacer");
  if (!endSpacer) {
    endSpacer = document.createElement("div");
    endSpacer.className = "gsap-end-spacer";
    track.appendChild(endSpacer);
  }
  /* ===============================
     BASE STYLES (do not touch widths)
  =============================== */
  gsap.set(mask, { overflow: "hidden", position: "relative", touchAction: "pan-y" });
  gsap.set(track, {
    display: "flex",
    flexWrap: "nowrap",
    willChange: "transform",
    transform: "translate3d(0,0,0)",
    touchAction: "pan-y"
  });
  gsap.set(slides, { flex: "0 0 auto" });
  gsap.set(endSpacer, { flex: "0 0 auto", width: END_SPACE_PX });
  if (progressTrack && progressSwitch) {
    gsap.set(progressTrack, { position: "relative" });
    gsap.set(progressSwitch, {
      position: "absolute",
      left: 0,
      top: "50%",
      x: 0,
      yPercent: -50,
      willChange: "transform",
      transform: "translate3d(0,0,0)",
      touchAction: "none",
      cursor: "grab"
    });
  }
  /* ===============================
     MOBILE ONLY: REMOVE INLINE WIDTHS
     - This is the key fix for “width: 395px” overriding your 93%
     - We only remove INLINE styles so Webflow CSS controls layout
  =============================== */
  function stripInlineWidthsIfMobile() {
    if (!isMobile()) return;
    slides.forEach(function (s) {
      // If anything set width/min/max inline, kill it.
      s.style.removeProperty("width");
      s.style.removeProperty("min-width");
      s.style.removeProperty("max-width");
      // Also kill any inline flex-basis that could lock a pixel width
      s.style.removeProperty("flex-basis");
    });
    // Force a reflow so measurements use the corrected widths
    track.getBoundingClientRect();
  }
  /* ===============================
     STATE
  =============================== */
  var state = { minX: 0, maxX: 0, snap: [], progressMax: 0 };
  function clamp(min, v, max) {
    return Math.max(min, Math.min(v, max));
  }
  function measure() {
    gsap.killTweensOf(track);
    ensureInjectedCSS();
    stripInlineWidthsIfMobile();
    var viewportW = mask.getBoundingClientRect().width;
    var trackW = track.scrollWidth;
    state.maxX = 0;
    state.minX = Math.min(0, viewportW - trackW);
    state.snap = slides.map(function (s) {
      return clamp(state.minX, -s.offsetLeft, state.maxX);
    });
    if (progressTrack && progressSwitch) {
      var tr = progressTrack.getBoundingClientRect();
      var sw = progressSwitch.getBoundingClientRect();
      state.progressMax = Math.max(0, tr.width - sw.width);
    } else {
      state.progressMax = 0;
    }
    var currentX = gsap.getProperty(track, "x");
    if (typeof currentX !== "number") currentX = 0;
    gsap.set(track, { x: clamp(state.minX, currentX, state.maxX) });
  }
  function closestSnap(x) {
    var best = state.snap[0] || 0;
    var dist = Infinity;
    for (var i = 0; i < state.snap.length; i++) {
      var s = state.snap[i];
      var d = Math.abs(x - s);
      if (d < dist) { dist = d; best = s; }
    }
    return best;
  }
  function getT(x) {
    var denom = state.minX - state.maxX;
    return denom ? (x - state.maxX) / denom : 0;
  }
  function trackXFromT(t) {
    return state.maxX + clamp(0, t, 1) * (state.minX - state.maxX);
  }
  function syncSwitch() {
    if (!progressTrack || !progressSwitch) return;
    var x = gsap.getProperty(track, "x");
    if (typeof x !== "number") x = 0;
    gsap.set(progressSwitch, { x: clamp(0, getT(x), 1) * state.progressMax });
  }
  function tweenTo(x) {
    gsap.to(track, {
      x: x,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: syncSwitch,
      onComplete: syncSwitch
    });
  }
  /* ===============================
     DRAGGABLE — TRACK
  =============================== */
  var trackDrag = Draggable.create(track, {
    type: "x",
    bounds: function () { return { minX: state.minX, maxX: state.maxX }; },
    inertia: !!window.InertiaPlugin,
    edgeResistance: 0.9,
    dragClickables: true,
    zIndexBoost: false,
    snap: function (x) { return closestSnap(x); },
    onPress: function () { gsap.killTweensOf(track); },
    onDrag: syncSwitch,
    onThrowUpdate: syncSwitch,
    onThrowComplete: syncSwitch
  })[0];
  /* ===============================
     DRAGGABLE — PROGRESS SWITCH
  =============================== */
  var switchDrag = null;
  if (progressTrack && progressSwitch) {
    switchDrag = Draggable.create(progressSwitch, {
      type: "x",
      bounds: function () { return { minX: 0, maxX: state.progressMax }; },
      inertia: false,
      zIndexBoost: false,
      onPress: function () {
        gsap.killTweensOf(track);
        progressSwitch.style.cursor = "grabbing";
      },
      onDrag: function () {
        if (!state.progressMax) return;
        var t = clamp(0, this.x / state.progressMax, 1);
        gsap.set(track, { x: trackXFromT(t) });
      },
      onRelease: function () {
        progressSwitch.style.cursor = "grab";
        tweenTo(closestSnap(gsap.getProperty(track, "x")));
      }
    })[0];
    progressTrack.addEventListener("pointerdown", function (e) {
      if (e.target === progressSwitch || progressSwitch.contains(e.target)) return;
      var rect = progressTrack.getBoundingClientRect();
      var clickX = e.clientX - rect.left;
      var sw = progressSwitch.getBoundingClientRect().width || 0;
      var usable = Math.max(0, rect.width - sw);
      var t = usable ? clamp(0, (clickX - sw * 0.5) / usable, 1) : 0;
      tweenTo(closestSnap(trackXFromT(t)));
    });
  }
  /* ===============================
     INIT + RESIZE
  =============================== */
  function refresh() {
    measure();
    // IMPORTANT: after stripping inline widths on mobile, start from the beginning
    if (isMobile()) gsap.set(track, { x: 0 });
    trackDrag.applyBounds({ minX: state.minX, maxX: state.maxX });
    trackDrag.update(true);
    if (switchDrag) {
      switchDrag.applyBounds({ minX: 0, maxX: state.progressMax });
      switchDrag.update(true);
    }
    syncSwitch();
  }
  refresh();
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(refresh, 140);
  });
  window.addEventListener("load", refresh);
  setTimeout(refresh, 250);
  setTimeout(refresh, 800);
});

},
function block1() {
/* =========================================================
   SNAXX — PDP INGREDIENTS POPUP (GSAP ONLY)
   Updates:
   ✅ NO FADE-IN on open (popup snaps to opacity: 1 immediately)
   ✅ Click OUTSIDE the popup wrapper closes it
   ✅ Overlay is OPTIONAL (works even if you don’t have one / can’t see it)
   Your classes used:
   - Open toggle: .pdp-nutrition-popup-toggle
   - Popup panel: .ingredients-popup-wrapper
   - Close button: .popout-x
   - Optional overlay: .popup-overlay   (if it exists)
   Requires: GSAP
========================================================= */
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var gsap = window.gsap;
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  // Selectors (match your Webflow classes)
  var TOGGLE_SEL  = ".pdp-nutrition-popup-toggle";
  var WRAP_SEL    = ".ingredients-popup-wrapper";
  var OVERLAY_SEL = ".popup-overlay"; // OPTIONAL (only used if present)
  var CLOSE_SEL   = ".popout-x";
  var wrap = document.querySelector(WRAP_SEL);
  if (!wrap) return;
  var overlay = document.querySelector(OVERLAY_SEL);
  // Track open state
  var isOpen = false;
  // ---------- Helpers ----------
  function forceHiddenState() {
    gsap.killTweensOf(wrap);
    if (overlay) gsap.killTweensOf(overlay);
    // Remove CSS transitions that can fight GSAP (inline only; no custom CSS needed)
    wrap.style.transition = "none";
    if (overlay) overlay.style.transition = "none";
    // Hard-set hidden/off-canvas state (off right edge)
    gsap.set(wrap, {
      xPercent: 110,
      scale: 0.8,
      opacity: 1,              // IMPORTANT: keep at 1 so it never “fades” accidentally
      visibility: "hidden",
      pointerEvents: "none"
    });
    // Overlay (optional)
    if (overlay) {
      gsap.set(overlay, {
        opacity: 0,
        visibility: "hidden",
        pointerEvents: "none"
      });
    }
    // Re-enable transitions after the initial lock
    requestAnimationFrame(function () {
      wrap.style.transition = "";
      if (overlay) overlay.style.transition = "";
    });
    isOpen = false;
  }
  function openPopup() {
    gsap.killTweensOf(wrap);
    if (overlay) gsap.killTweensOf(overlay);
    // Make popup visible + interactive immediately
    gsap.set(wrap, {
      visibility: "visible",
      pointerEvents: "auto",
      opacity: 1 // SNAP to 1 instantly (no fade)
    });
    // Show overlay if it exists (optional)
    if (overlay) {
      gsap.set(overlay, {
        visibility: "visible",
        pointerEvents: "auto"
      });
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto"
      });
    }
    // Slide in + scale (NO opacity tween)
    gsap.fromTo(
      wrap,
      { xPercent: 110, scale: 0.8 },
      {
        xPercent: 0,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto"
      }
    );
    isOpen = true;
  }
  function closePopup() {
    if (!isOpen) return;
    gsap.killTweensOf(wrap);
    if (overlay) gsap.killTweensOf(overlay);
    // Slide out + scale down (NO opacity tween)
    gsap.to(wrap, {
      xPercent: 110,
      scale: 0.8,
      duration: 0.45,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: function () {
        gsap.set(wrap, {
          visibility: "hidden",
          pointerEvents: "none",
          opacity: 1 // keep at 1 so it can’t get stuck at 0
        });
        isOpen = false;
      }
    });
    // Overlay (optional)
    if (overlay) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.inOut",
        overwrite: "auto",
        onComplete: function () {
          gsap.set(overlay, {
            visibility: "hidden",
            pointerEvents: "none"
          });
        }
      });
    } else {
      // no overlay? still mark closed
      isOpen = false;
    }
  }
  // ---------- Init (force hidden/off-canvas) ----------
  // Double RAF helps beat Webflow/IX initial style writes.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      forceHiddenState();
    });
  });
  // ---------- Click handling ----------
  document.addEventListener("click", function (e) {
    // Open
    var toggle = e.target.closest(TOGGLE_SEL);
    if (toggle) {
      e.preventDefault();
      if (!isOpen) openPopup();
      return;
    }
    // Close via X
    var closeBtn = e.target.closest(CLOSE_SEL);
    if (closeBtn) {
      e.preventDefault();
      closePopup();
      return;
    }
    // If popup is open and you click OUTSIDE the popup wrapper, close it
    if (isOpen) {
      var clickedInsidePopup = e.target.closest(WRAP_SEL);
      var clickedToggle = e.target.closest(TOGGLE_SEL);
      if (!clickedInsidePopup && !clickedToggle) {
        closePopup();
        return;
      }
    }
  });
  // ---------- ESC closes ----------
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePopup();
  });
});

},
function block2() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var gsap = window.gsap;
  var MOBILE_BREAKPOINT = 568;
  // If an instance already exists, refresh it (but only if we're NOT on mobile)
  if (window.__SIPLY_WHEEL__ && typeof window.__SIPLY_WHEEL__.refresh === "function") {
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      if (typeof window.__SIPLY_WHEEL__.destroy === "function") window.__SIPLY_WHEEL__.destroy();
      window.__SIPLY_WHEEL__ = null;
      return;
    }
    window.__SIPLY_WHEEL__.refresh(true);
    return;
  }
  var CFG = {
    arcStepDeg: 24,
    radiusXFactor: 0.62,
    radiusYFromWidthFactor: 0.22,
    rotateFactor: 0.85,
    scaleMin: 0.78,
    ease: "power3.out",
    duration: 0.7,
    visibleRange: 2,
    animateRange: 2,
    dragPixelsPerStep: 120,
    dragDamp: 0.92,
    heightPadding: 28,
    heightMin: 260,
    heightMaxVh: 0.78,
    uiInDuration1: 0.22,
    uiInDuration2: 0.16,
    uiOvershoot: 1.08,
    uiEaseIn: "power2.out",
    uiEaseSettle: "power2.inOut",
    splashDuration: 0.28,
    splashEase: "power2.out",
    // ✅ NEW: Only treat as drag after the pointer moves this many px
    dragStartThresholdPx: 8
  };
  var slider = document.querySelector(".product-slider");
  if (!slider) return;
  // ✅ Kill ALL functionality on <= 568px
  if (window.innerWidth <= MOBILE_BREAKPOINT) {
    window.__SIPLY_WHEEL__ = null;
    return;
  }
  var viewport = slider.querySelector(".product-wheel-viewport");
  var wheel = slider.querySelector(".product-wheel");
  var slides = Array.prototype.slice.call(slider.querySelectorAll(".product-slide"));
  if (!viewport || !wheel || !slides.length) return;
  var btnPrev = slider.querySelector(".product-prev");
  var btnNext = slider.querySelector(".product-next");
  slider.style.position = "relative";
  slider.style.width = "100%";
  slider.style.maxWidth = "none";
  viewport.style.position = "relative";
  viewport.style.width = "100%";
  viewport.style.maxWidth = "none";
  viewport.style.overflow = "hidden";
  wheel.style.position = "absolute";
  wheel.style.top = "0";
  wheel.style.left = "0";
  wheel.style.width = "100%";
  wheel.style.height = "100%";
  wheel.style.transform = "none";
  wheel.style.willChange = "transform";
  wheel.style.touchAction = "pan-y";
  wheel.style.cursor = "grab";
  slides.forEach(function (slide) {
    slide.style.position = "absolute";
    slide.style.top = "50%";
    slide.style.left = "50%";
    slide.style.willChange = "transform, opacity";
    slide.style.transformOrigin = "50% 60%";
    gsap.set(slide, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1 });
    var inner = slide.querySelector(".product-slide-inner");
    if (inner) {
      inner.style.willChange = "transform";
      inner.style.transformOrigin = "50% 60%";
      gsap.set(inner, { rotate: 0 });
    }
    var infoBox = slide.querySelector(".product-bottom-info-box");
    if (infoBox) {
      infoBox.style.willChange = "transform, opacity";
      infoBox.style.transformOrigin = "50% 50%";
      gsap.set(infoBox, { opacity: 0, scale: 0 });
    }
    var splash01 = slide.querySelector(".splash-can-container .splash-01");
    if (splash01) {
      splash01.style.willChange = "transform, opacity";
      splash01.style.transformOrigin = "50% 50%";
      gsap.set(splash01, { opacity: 0, scale: 0 });
    }
  });
  if (btnPrev) {
    btnPrev.style.position = "absolute";
    btnPrev.style.zIndex = "20";
    btnPrev.style.top = "50%";
    btnPrev.style.transform = "translateY(-50%)";
    btnPrev.style.left = "16px";
    btnPrev.style.cursor = "pointer";
    btnPrev.style.userSelect = "none";
  }
  if (btnNext) {
    btnNext.style.position = "absolute";
    btnNext.style.zIndex = "20";
    btnNext.style.top = "50%";
    btnNext.style.transform = "translateY(-50%)";
    btnNext.style.right = "16px";
    btnNext.style.cursor = "pointer";
    btnNext.style.userSelect = "none";
  }
  function wrapIndex(i, len) {
    i = i % len;
    return i < 0 ? i + len : i;
  }
  function degToRad(d) {
    return (d * Math.PI) / 180;
  }
  function getRect(el) {
    var r = el.getBoundingClientRect();
    return { w: r.width, h: r.height };
  }
  var activeAbs = 0;
  var lastActiveAbs = activeAbs;
  var lastVisibleByIndex = slides.map(function () { return false; });
  var isAnimating = false;
  var animUnlockTimer = null;
  function setStableViewportHeight() {
    var vr = getRect(viewport);
    if (vr.w <= 0) return;
    var maxCardH = 0;
    slides.forEach(function (slide) {
      var inner = slide.querySelector(".product-slide-inner") || slide;
      var rect = inner.getBoundingClientRect();
      var h = rect && rect.height ? rect.height : 0;
      if (h > maxCardH) maxCardH = h;
    });
    var arcHeight = vr.w * CFG.radiusYFromWidthFactor;
    var target = Math.ceil(maxCardH + arcHeight + CFG.heightPadding);
    var maxAllowed = Math.floor(window.innerHeight * CFG.heightMaxVh);
    target = Math.max(CFG.heightMin, target);
    target = Math.min(maxAllowed, target);
    gsap.set(viewport, { height: target });
  }
  function hideSlideUI(slide) {
    var infoBox = slide.querySelector(".product-bottom-info-box");
    if (infoBox) gsap.set(infoBox, { opacity: 0, scale: 0, overwrite: true });
    var splash01 = slide.querySelector(".splash-can-container .splash-01");
    if (splash01) gsap.set(splash01, { opacity: 0, scale: 0, overwrite: true });
  }
  function forceActiveUIVisible(slide) {
    var infoBox = slide.querySelector(".product-bottom-info-box");
    if (infoBox) gsap.set(infoBox, { opacity: 1, scale: 1, overwrite: true });
    var splash01 = slide.querySelector(".splash-can-container .splash-01");
    if (splash01) gsap.set(splash01, { opacity: 1, scale: 1, overwrite: true });
  }
  function revealActiveUI(slide) {
    var infoBox = slide.querySelector(".product-bottom-info-box");
    var splash01 = slide.querySelector(".splash-can-container .splash-01");
    if (infoBox) gsap.killTweensOf(infoBox);
    if (splash01) gsap.killTweensOf(splash01);
    if (infoBox) {
      var tlInfo = gsap.timeline({ overwrite: true });
      tlInfo.set(infoBox, { opacity: 0, scale: 0 });
      tlInfo.to(infoBox, {
        opacity: 1,
        scale: CFG.uiOvershoot,
        duration: CFG.uiInDuration1,
        ease: CFG.uiEaseIn
      });
      tlInfo.to(infoBox, {
        scale: 1,
        duration: CFG.uiInDuration2,
        ease: CFG.uiEaseSettle
      });
      tlInfo.set(infoBox, { opacity: 1, scale: 1 });
    }
    if (splash01) {
      var tlSplash = gsap.timeline({ overwrite: true });
      tlSplash.set(splash01, { opacity: 0, scale: 0 });
      tlSplash.to(splash01, {
        opacity: 1,
        scale: 1,
        duration: CFG.splashDuration,
        ease: CFG.splashEase
      });
      tlSplash.set(splash01, { opacity: 1, scale: 1 });
    }
  }
  function layout(animate) {
    var vr = getRect(viewport);
    var len = slides.length;
    if (vr.w <= 0) return;
    var step = CFG.arcStepDeg;
    var radiusX = vr.w * CFG.radiusXFactor;
    var radiusY = vr.w * CFG.radiusYFromWidthFactor;
    var activeIndex = wrapIndex(activeAbs, len);
    var relByIndex = slides.map(function () { return null; });
    for (var k = -CFG.visibleRange; k <= CFG.visibleRange; k++) {
      var idx = wrapIndex(activeIndex + k, len);
      relByIndex[idx] = k;
    }
    slides.forEach(function (slide, i) {
      var rel = relByIndex[i];
      var isVisible = rel !== null;
      var wasVisible = lastVisibleByIndex[i] === true;
      if (!isVisible) {
        gsap.set(slide, { opacity: 0, pointerEvents: "none" });
        slide.style.zIndex = "0";
        hideSlideUI(slide);
        lastVisibleByIndex[i] = false;
        slide.setAttribute("data-active", "false");
        return;
      }
      var absRel = Math.abs(rel);
      var a = degToRad(rel * step);
      var x = Math.sin(a) * radiusX;
      var y = (1 - Math.cos(a)) * radiusY;
      var rot = (rel * step) * CFG.rotateFactor;
      var dist = Math.min(absRel, 4);
      var tt = dist / 4;
      var scale = (1 - tt) * (1 - CFG.scaleMin) + CFG.scaleMin;
      var animThis = animate && (absRel <= CFG.animateRange);
      var inner = slide.querySelector(".product-slide-inner") || slide;
      if (!wasVisible) {
        gsap.set(slide, { x: x, y: y, scale: scale });
        gsap.set(inner, { rotate: rot });
      }
      if (animThis) {
        gsap.to(slide, { x: x, y: y, scale: scale, duration: CFG.duration, ease: CFG.ease, overwrite: true });
        gsap.to(inner, { rotate: rot, duration: CFG.duration, ease: CFG.ease, overwrite: true });
      } else {
        gsap.set(slide, { x: x, y: y, scale: scale });
        gsap.set(inner, { rotate: rot });
      }
      gsap.set(slide, { opacity: 1, pointerEvents: "" });
      slide.style.zIndex = String(100 - absRel);
      if (rel !== 0) hideSlideUI(slide);
      slide.setAttribute("data-active", rel === 0 ? "true" : "false");
      lastVisibleByIndex[i] = true;
    });
    var activeSlide = slides[activeIndex];
    if (!animate) {
      forceActiveUIVisible(activeSlide);
    } else {
      if (activeAbs !== lastActiveAbs) {
        lastActiveAbs = activeAbs;
        revealActiveUI(activeSlide);
      } else {
        forceActiveUIVisible(activeSlide);
      }
    }
  }
  function lockAnimating() {
    isAnimating = true;
    clearTimeout(animUnlockTimer);
    animUnlockTimer = setTimeout(function () {
      isAnimating = false;
    }, Math.ceil(CFG.duration * 1000 * 0.85));
  }
  function goNext() {
    if (isAnimating) return;
    lockAnimating();
    activeAbs = activeAbs + 1;
    layout(true);
  }
  function goPrev() {
    if (isAnimating) return;
    lockAnimating();
    activeAbs = activeAbs - 1;
    layout(true);
  }
  function onClickNext(e) { e.preventDefault(); goNext(); }
  function onClickPrev(e) { e.preventDefault(); goPrev(); }
  if (btnNext) btnNext.addEventListener("click", onClickNext);
  if (btnPrev) btnPrev.addEventListener("click", onClickPrev);
  // ✅ NEW: If the pointer starts on something clickable, don't treat it like a drag.
  // Add any of your custom “button wrappers” here if needed.
  var INTERACTIVE_SEL =
    'a, button, input, textarea, select, label, [role="button"], .w-button, .w-inline-block';
  function isInteractiveTarget(target) {
    if (!target) return false;
    return !!(target.closest && target.closest(INTERACTIVE_SEL));
  }
  var drag = {
    isDown: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    accumX: 0,
    axis: null,
    // ✅ NEW:
    startedOnInteractive: false,
    didCapture: false
  };
  function onDown(x, y, startedOnInteractive) {
    drag.isDown = true;
    drag.startX = x;
    drag.startY = y;
    drag.lastX = x;
    drag.accumX = 0;
    drag.axis = null;
    drag.startedOnInteractive = !!startedOnInteractive;
    drag.didCapture = false;
    wheel.style.cursor = drag.startedOnInteractive ? "default" : "grabbing";
  }
  function maybeCapturePointer(e) {
    if (drag.didCapture) return;
    try {
      wheel.setPointerCapture(e.pointerId);
      drag.didCapture = true;
    } catch (_) {}
  }
  function onMove(x, y, e) {
    if (!drag.isDown) return;
    // ✅ If the press started on a link/button, never steal it.
    if (drag.startedOnInteractive) return;
    var dxTotal = x - drag.startX;
    var dyTotal = y - drag.startY;
    // ✅ Wait for a small threshold before deciding drag axis (prevents killing clicks)
    if (!drag.axis) {
      var moved = Math.max(Math.abs(dxTotal), Math.abs(dyTotal));
      if (moved < CFG.dragStartThresholdPx) return;
      if (Math.abs(dxTotal) > Math.abs(dyTotal) + 6) drag.axis = "x";
      else if (Math.abs(dyTotal) > Math.abs(dxTotal) + 6) drag.axis = "y";
      else return;
      // ✅ Only capture once we commit to dragging (and only for X dragging)
      if (drag.axis === "x") maybeCapturePointer(e);
    }
    // If vertical gesture, allow normal page scroll
    if (drag.axis === "y") return;
    // For X dragging, prevent scroll + handle stepping
    if (e && e.cancelable) e.preventDefault();
    var dx = x - drag.lastX;
    drag.lastX = x;
    drag.accumX = (drag.accumX + dx) * CFG.dragDamp;
    if (drag.accumX <= -CFG.dragPixelsPerStep) {
      drag.accumX = 0;
      goNext();
    } else if (drag.accumX >= CFG.dragPixelsPerStep) {
      drag.accumX = 0;
      goPrev();
    }
  }
  function onUp() {
    drag.isDown = false;
    drag.axis = null;
    drag.startedOnInteractive = false;
    drag.didCapture = false;
    wheel.style.cursor = "grab";
  }
  function onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    // ✅ If clicking a link/button inside the wheel, let it behave normally.
    var startedOnInteractive = isInteractiveTarget(e.target);
    // IMPORTANT: do NOT capture pointer on down anymore (we only capture after drag starts)
    onDown(e.clientX, e.clientY, startedOnInteractive);
  }
  function onPointerMove(e) {
    if (!drag.isDown) return;
    // If we committed to X drag, prevent scroll
    if (drag.axis === "x" && e.cancelable) e.preventDefault();
    onMove(e.clientX, e.clientY, e);
    if (drag.axis === "x" && e.cancelable) e.preventDefault();
  }
  function onPointerUp(e) {
    // Release capture only if we captured
    if (drag.didCapture) {
      try { wheel.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    onUp();
  }
  function onPointerCancel(e) {
    if (drag.didCapture) {
      try { wheel.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    onUp();
  }
  wheel.addEventListener("pointerdown", onPointerDown);
  wheel.addEventListener("pointermove", onPointerMove);
  wheel.addEventListener("pointerup", onPointerUp);
  wheel.addEventListener("pointercancel", onPointerCancel);
  var t1 = null;
  var t2 = null;
  var refreshLocked = false;
  function refresh(immediate) {
    if (refreshLocked) return;
    refreshLocked = true;
    clearTimeout(t1);
    clearTimeout(t2);
    var run = function () {
      refreshLocked = false;
      // ✅ If resized down to mobile, destroy + stop.
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        if (window.__SIPLY_WHEEL__ && typeof window.__SIPLY_WHEEL__.destroy === "function") {
          window.__SIPLY_WHEEL__.destroy();
        }
        window.__SIPLY_WHEEL__ = null;
        return;
      }
      setStableViewportHeight();
      lastVisibleByIndex = slides.map(function () { return false; });
      layout(false);
    };
    if (immediate) run();
    else {
      t1 = setTimeout(function () {
        run();
        t2 = setTimeout(run, 60);
      }, 0);
    }
  }
  var resizeTimer = null;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { refresh(false); }, 80);
  }
  window.addEventListener("resize", onResize);
  function onPageShow() { refresh(false); }
  window.addEventListener("pageshow", onPageShow);
  function onVisChange() {
    if (!document.hidden) refresh(false);
  }
  document.addEventListener("visibilitychange", onVisChange);
  if (document.fonts && typeof document.fonts.ready === "object") {
    document.fonts.ready.then(function () { refresh(false); });
  }
  slides.forEach(function (slide) {
    var imgs = slide.querySelectorAll("img");
    if (!imgs || !imgs.length) return;
    imgs.forEach(function (img) {
      if (img.decode) {
        img.decode().then(function () { refresh(false); }).catch(function () { refresh(false); });
      }
      if (!img.complete) {
        img.addEventListener("load", function () { refresh(false); }, { once: true });
        img.addEventListener("error", function () { refresh(false); }, { once: true });
      }
    });
  });
  var ro = null;
  if (window.ResizeObserver) {
    ro = new ResizeObserver(function () { refresh(false); });
    try { ro.observe(viewport); } catch (_) {}
    slides.forEach(function (slide) {
      try {
        var inner = slide.querySelector(".product-slide-inner") || slide;
        ro.observe(inner);
      } catch (_) {}
    });
  }
  refresh(true);
  setTimeout(function () { refresh(false); }, 120);
  setTimeout(function () { refresh(false); }, 420);
  window.__SIPLY_WHEEL__ = {
    refresh: refresh,
    destroy: function () {
      try { if (ro) ro.disconnect(); } catch (_) {}
      clearTimeout(animUnlockTimer);
      clearTimeout(resizeTimer);
      clearTimeout(t1);
      clearTimeout(t2);
      try { window.removeEventListener("resize", onResize); } catch (_) {}
      try { window.removeEventListener("pageshow", onPageShow); } catch (_) {}
      try { document.removeEventListener("visibilitychange", onVisChange); } catch (_) {}
      try { if (btnNext) btnNext.removeEventListener("click", onClickNext); } catch (_) {}
      try { if (btnPrev) btnPrev.removeEventListener("click", onClickPrev); } catch (_) {}
      try {
        wheel.removeEventListener("pointerdown", onPointerDown);
        wheel.removeEventListener("pointermove", onPointerMove);
        wheel.removeEventListener("pointerup", onPointerUp);
        wheel.removeEventListener("pointercancel", onPointerCancel);
      } catch (_) {}
    }
  };
});

},
function block3() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  var wheel = document.querySelector(".product-wheel");
  if (!wheel) return;
  wheel.style.webkitTapHighlightColor = "transparent";
  wheel.style.userSelect = "none";
  wheel.style.webkitUserSelect = "none";
  var imgs = wheel.querySelectorAll("img");
  imgs.forEach(function (img) {
    img.setAttribute("draggable", "false");
    img.style.userSelect = "none";
    img.style.webkitUserSelect = "none";
    img.style.pointerEvents = "none";
  });
  wheel.addEventListener("dragstart", function (e) { e.preventDefault(); }, true);
  wheel.addEventListener("selectstart", function (e) { e.preventDefault(); }, true);
});

},
];
