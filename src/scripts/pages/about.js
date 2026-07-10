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
];
