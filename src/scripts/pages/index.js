/* eslint-disable */
// AUTO-GENERATED verbatim from Webflow reference. Do not edit by hand.
export default [
function block0() {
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
    splashEase: "power2.out"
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
  var drag = { isDown: false, startX: 0, startY: 0, lastX: 0, accumX: 0, axis: null };
  function onDown(x, y) {
    drag.isDown = true;
    drag.startX = x;
    drag.startY = y;
    drag.lastX = x;
    drag.accumX = 0;
    drag.axis = null;
    wheel.style.cursor = "grabbing";
  }
  function onMove(x, y) {
    if (!drag.isDown) return;
    var dxTotal = x - drag.startX;
    var dyTotal = y - drag.startY;
    if (!drag.axis) {
      if (Math.abs(dxTotal) > Math.abs(dyTotal) + 6) drag.axis = "x";
      else if (Math.abs(dyTotal) > Math.abs(dxTotal) + 6) drag.axis = "y";
      else return;
    }
    if (drag.axis === "y") return;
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
    wheel.style.cursor = "grab";
  }
  function onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    wheel.setPointerCapture(e.pointerId);
    onDown(e.clientX, e.clientY);
  }
  function onPointerMove(e) {
    if (!drag.isDown) return;
    if (drag.axis === "x") e.preventDefault();
    onMove(e.clientX, e.clientY);
    if (drag.axis === "x") e.preventDefault();
  }
  function onPointerUp(e) {
    try { wheel.releasePointerCapture(e.pointerId); } catch (_) {}
    onUp();
  }
  function onPointerCancel() { onUp(); }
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
function block1() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var gsap = window.gsap;
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  var slider = document.querySelector(".product-slider");
  if (!slider) return;
  // ONE global instance (prevents duplicates if Webflow re-inits)
  window.__SNAXX_WHEEL_REVEAL_CHANGE_ONLY_V1__ =
    window.__SNAXX_WHEEL_REVEAL_CHANGE_ONLY_V1__ || {
      mo: null,
      lastActiveId: "",
      cooldownUntil: 0,
      didSkipInitial: false
    };
  var S = window.__SNAXX_WHEEL_REVEAL_CHANGE_ONLY_V1__;
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function getActiveSlide() {
    return (
      slider.querySelector('.product-slide[data-active="true"]') ||
      slider.querySelector(".product-slide")
    );
  }
  function getActiveKey(slide) {
    if (!slide) return "";
    // Prefer a stable identifier:
    // 1) Product name text
    // 2) slide-inner className
    // 3) DOM index fallback
    var nameEl = $(".h3-heading-main.product-name", slide);
    var name = nameEl ? (nameEl.textContent || "").trim() : "";
    if (name) return "name:" + name;
    var inner = slide.querySelector(".product-slide-inner");
    if (inner && inner.className) return "inner:" + inner.className;
    var slides = Array.prototype.slice.call(
      slider.querySelectorAll(".product-slide")
    );
    return "idx:" + slides.indexOf(slide);
  }
  function getParts(slide) {
    return {
      imgWrap: $(".product-image-wrapper-main", slide),
      name: $(".h3-heading-main.product-name", slide),
      btnWrap: $(".product-slide-button-wrapper", slide),
      infoBox: $(".product-bottom-info-box", slide)
    };
  }
  function list() {
    return Array.prototype.slice.call(arguments).filter(Boolean);
  }
  function inCooldown() {
    return Date.now() < S.cooldownUntil;
  }
  function setCooldown(ms) {
    S.cooldownUntil = Date.now() + ms;
  }
  // The only animation we do (called ONLY on slide change)
  function revealActive() {
    if (inCooldown()) return;
    var slide = getActiveSlide();
    if (!slide) return;
    var key = getActiveKey(slide);
    if (!key) return;
    // ✅ Option B: skip the initial "active" we detect on load/init
    if (!S.didSkipInitial) {
      S.didSkipInitial = true;
      S.lastActiveId = key; // record it so we don't animate the same slide
      return;
    }
    // Don't replay the same active slide
    if (S.lastActiveId === key) return;
    var p = getParts(slide);
    if (!p.imgWrap) return;
    S.lastActiveId = key;
    // If wheel script hides things, make sure active info is visible
    if (p.infoBox) {
      gsap.set(p.infoBox, { opacity: 1, scale: 1, overwrite: "auto" });
    }
    var textItems = list(p.name, p.btnWrap);
    // Kill previous tweens on active parts
    gsap.killTweensOf([p.imgWrap].concat(textItems));
    // Only set initial states at the moment we animate (never on load)
    gsap.set(p.imgWrap, {
      scale: 0,
      opacity: 1,
      transformOrigin: "50% 60%",
      force3D: true,
      willChange: "transform",
      overwrite: "auto"
    });
    if (textItems.length) {
      gsap.set(textItems, {
        opacity: 0,
        y: 26,
        filter: "blur(8px)",
        force3D: true,
        willChange: "transform,opacity,filter",
        overwrite: "auto"
      });
    }
    // Short cooldown to prevent spam during drag/init flip bursts
    setCooldown(220);
    var tl = gsap.timeline({
      defaults: { overwrite: "auto" },
      onComplete: function () {
        setCooldown(0);
      }
    });
    tl.to(
      p.imgWrap,
      {
        scale: 1,
        duration: 0.85,
        ease: "elastic.out(1, 0.55)",
        clearProps: "willChange"
      },
      0
    );
    if (textItems.length) {
      tl.to(
        textItems,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power4.out",
          stagger: 0.14,
          clearProps: "willChange"
        },
        0.12
      );
    }
  }
  // Watch only for data-active flips (wheel does a lot of these)
  if (!S.mo) {
    S.mo = new MutationObserver(function (mutations) {
      var changed = false;
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].attributeName === "data-active") {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      // Defer twice so wheel can finish updating transforms/classes
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          revealActive();
        });
      });
    });
    S.mo.observe(slider, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-active"]
    });
  }
  // (Optional safety) If Webflow re-runs this, keep observer but do nothing else.
});

},
function block2() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wrap = document.querySelector(".content-wrapper.hand-with-bag");
  if (!wrap) return;
  var leftHand = wrap.querySelector(".content-block.hand-with-bag._01");
  var rightHand = wrap.querySelector(".content-block.hand-with-bag._02");
  if (!leftHand || !rightHand) return;
  if (reduceMotion) {
    gsap.set([leftHand, rightHand], { clearProps: "transform" });
    return;
  }
  gsap.set(leftHand, {
    x: "-22vw",
    y: "10vh",
    rotateZ: -10,
    z: -160,
    force3D: true,
    willChange: "transform",
    overwrite: true
  });
  gsap.set(rightHand, {
    x: "22vw",
    y: "10vh",
    rotateZ: 10,
    z: -160,
    force3D: true,
    willChange: "transform",
    overwrite: true
  });
  gsap.timeline({
    defaults: { ease: "none" }, // ⬅ true parallax smoothness
    scrollTrigger: {
      trigger: wrap,
      start: "top 80%",   // ⬅ starts a bit later
      end: "top 25%",     // ⬅ MUCH longer scroll distance
      scrub: 1.6,         // ⬅ slow + buttery interpolation
      invalidateOnRefresh: true
      // markers: true
    }
  })
  .to(leftHand, { x: 0, y: 0, rotateZ: 0, z: 0, overwrite: true }, 0)
  .to(rightHand, { x: 0, y: 0, rotateZ: 0, z: 0, overwrite: true }, 0);
});

},
function block3() {
/* =========================================================
   SNAXX HERO — FAST FLOATING CHIPS (NOTICEABLE)
========================================================= */
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector("section.section.red-text");
  if (!hero) return;
  var stars = hero.querySelector(".review-5-stars");
  var h1a = hero.querySelector(".h1-heading.home-hero:not(._02)");
  var h1b = hero.querySelector(".h1-heading.home-hero._02");
  var cta = hero.querySelector(".button-container-03");
  var contentWrap = hero.querySelector(".content-wrapper.home-hero");
  var order = ["chip-01", "chip-02", "chip-03", "chip-04"];
  var chips = order.map(c => hero.querySelector(".image-wrapper." + c)).filter(Boolean);
  if (!contentWrap || !h1a || !h1b || !cta) return;
  /* ===============================
     3D CONTEXT
  =============================== */
  gsap.set(hero, { perspective: 1200, transformStyle: "preserve-3d" });
  gsap.set(contentWrap, { transformStyle: "preserve-3d" });
  chips.forEach(el => gsap.set(el, { transformStyle: "preserve-3d" }));
  /* ===============================
     REDUCED MOTION
  =============================== */
  if (reduceMotion) {
    gsap.set([stars, h1a, h1b, cta, ...chips], { opacity: 1, clearProps: "transform,filter" });
    return;
  }
  /* ===============================
     INITIAL STATES
  =============================== */
  const contentItems = [stars, h1a, h1b, cta];
  gsap.set(contentItems, {
    opacity: 0,
    y: -140,
    x: -10,
    skewY: 10,
    skewX: -8,
    rotateZ: -6,
    rotateX: 18,
    z: -60,
    filter: "blur(8px)",
    force3D: true
  });
  chips.forEach((el, i) => {
    const dir = i % 2 === 0 ? -1 : 1;
    gsap.set(el, {
      opacity: 0,
      y: -180,
      x: 30 * dir,
      skewY: 12,
      skewX: -10 * dir,
      rotateZ: -10 * dir,
      rotateX: 26,
      rotateY: 18 * dir,
      z: -140,
      scale: 0.9,
      filter: "blur(10px)",
      force3D: true
    });
  });
  /* ===============================
     REVEAL TIMELINE
  =============================== */
  const tl = gsap.timeline({ delay: 0.08, defaults: { ease: "power3.out" } });
  tl.to(contentItems, {
    opacity: 1,
    y: 0,
    x: 0,
    skewY: 0,
    skewX: 0,
    rotateZ: 0,
    rotateX: 0,
    z: 0,
    filter: "blur(0px)",
    duration: 0.95,
    stagger: 0.18,
    ease: "power4.out"
  }, 0);
  tl.to(chips, {
    opacity: 1,
    y: 0,
    x: 0,
    skewY: 0,
    skewX: 0,
    rotateZ: 0,
    rotateX: 0,
    rotateY: 0,
    z: 0,
    scale: 1,
    filter: "blur(0px)",
    duration: 1.05,
    stagger: 0.16,
    ease: "back.out(1.35)"
  }, 0.28);
  /* ===============================
     FAST, NOTICEABLE FLOATING
  =============================== */
  function startFloating() {
    chips.forEach(el => gsap.killTweensOf(el, "y"));
    const floats = [
      { y: 34, d: 1.6, delay: 0.0 },
      { y: 40, d: 1.9, delay: 0.15 },
      { y: 36, d: 1.8, delay: 0.3 },
      { y: 44, d: 2.2, delay: 0.45 }
    ];
    chips.forEach((el, i) => {
      const f = floats[i] || floats[0];
      gsap.to(el, {
        y: "+=" + f.y,
        duration: f.d,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: f.delay
      });
    });
  }
  // Start floating AFTER reveal finishes
  tl.call(startFloating, null, 1.55);
});

},
function block4() {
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
function block5() {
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
];
