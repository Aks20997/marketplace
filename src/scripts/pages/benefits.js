/* eslint-disable */
// AUTO-GENERATED verbatim from Webflow reference. Do not edit by hand.
export default [
function block0() {
(function () {
  function init() {
    if (!window.gsap) return;
    /* =========================
       ELEMENT COLLECTIONS
       (DOM order = tab order)
       ========================= */
    var tabBlocks  = gsap.utils.toArray(".content-wrapper.specialities .tab-block");
    var tabContent = gsap.utils.toArray(".content-wrapper.specialities .tab-block .tab-content");
    var tabArrows  = gsap.utils.toArray(".content-wrapper.specialities .tab-block .tab-right-arrow");
    /* ✅ This structure uses .image-wrapper */
    var images     = gsap.utils.toArray(".content-wrapper.specialities .images-container.approach .image-wrapper");
    if (!tabBlocks.length || !tabContent.length || !images.length) return;
    /* =========================
       ADJUSTABLE SETTINGS
       ========================= */
    var ACTIVE_OPACITY = 1;
    var DIM_OPACITY    = 0.6;
    var TAB_ACTIVE_Y   = -6;     // lift active tab
    var TAB_ACTIVE_S   = 1.01;   // scale active tab
    var ARROW_IN_X     = 12;     // arrow slide distance
    var IMG_IN_S       = 1.02;   // image zoom-in amount
    var DUR_FAST       = 0.22;   // small UI moves
    var DUR_MED        = 0.35;   // standard transitions
    var DUR_SLOW       = 0.55;   // image + accordion open
    var activeIndex = 0;
    var isAnimating = false;
    /* =========================
       INITIAL STATES
       ========================= */
    gsap.set(tabBlocks, {
      opacity: DIM_OPACITY,
      y: 0,
      scale: 1,
      transformOrigin: "50% 50%"
    });
    gsap.set(tabArrows, {
      autoAlpha: 0,
      x: 0,
      rotate: 0,
      transformOrigin: "50% 50%"
    });
    gsap.set(tabContent, {
      height: 0,
      overflow: "hidden",
      opacity: 0,
      y: 10
    });
    gsap.set(images, {
      autoAlpha: 0,
      scale: IMG_IN_S,
      transformOrigin: "50% 50%"
    });
    /* =========================
       DEFAULT ACTIVE (FIRST TAB)
       ========================= */
    gsap.set(tabBlocks[0], {
      opacity: ACTIVE_OPACITY,
      y: TAB_ACTIVE_Y,
      scale: TAB_ACTIVE_S
    });
    if (tabArrows[0]) {
      gsap.set(tabArrows[0], { autoAlpha: 1 });
    }
    if (tabContent[0]) {
      gsap.set(tabContent[0], {
        height: "auto",
        opacity: 1,
        y: 0
      });
    }
    if (images[0]) {
      gsap.set(images[0], {
        autoAlpha: 1,
        scale: 1
      });
    }
    /* =========================
       TAB SWITCH FUNCTION
       ========================= */
    function setActive(nextIndex) {
      if (isAnimating) return;
      if (nextIndex === activeIndex) return;
      if (nextIndex < 0 || nextIndex >= tabBlocks.length) return;
      isAnimating = true;
      var prevIndex = activeIndex;
      var prevBlock = tabBlocks[prevIndex];
      var nextBlock = tabBlocks[nextIndex];
      var prevArrow = tabArrows[prevIndex];
      var nextArrow = tabArrows[nextIndex];
      var prevContent = tabContent[prevIndex];
      var nextContent = tabContent[nextIndex];
      var prevImg = images[prevIndex];
      var nextImg = images[nextIndex];
      var tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: function () {
          activeIndex = nextIndex;
          isAnimating = false;
        }
      });
      /* Tabs */
      tl.to(tabBlocks, {
        opacity: DIM_OPACITY,
        y: 0,
        scale: 1,
        duration: DUR_FAST
      }, 0);
      tl.to(nextBlock, {
        opacity: ACTIVE_OPACITY,
        y: TAB_ACTIVE_Y,
        scale: TAB_ACTIVE_S,
        duration: DUR_MED
      }, 0);
      /* Arrows */
      tl.to(tabArrows, {
        autoAlpha: 0,
        duration: 0.15
      }, 0);
      if (nextArrow) {
        tl.set(nextArrow, { x: ARROW_IN_X, rotate: -6 }, 0);
        tl.to(nextArrow, { autoAlpha: 1, duration: 0.12 }, 0.05);
        tl.to(nextArrow, {
          x: 0,
          rotate: 0,
          duration: DUR_MED,
          ease: "back.out(1.6)"
        }, 0.06);
      }
      /* Accordion */
      if (prevContent) {
        tl.to(prevContent, { opacity: 0, y: 10, duration: 0.18 }, 0);
        tl.to(prevContent, { height: 0, duration: DUR_MED }, 0.06);
      }
      if (nextContent) {
        tl.set(nextContent, { opacity: 0, y: 10 }, 0.06);
        tl.to(nextContent, { height: "auto", duration: DUR_SLOW }, 0.08);
        tl.to(nextContent, { opacity: 1, y: 0, duration: 0.22 }, 0.18);
      }
      /* Images */
      if (prevImg) {
        tl.to(prevImg, { autoAlpha: 0, scale: 0.99, duration: DUR_MED }, 0.10);
      }
      if (nextImg) {
        tl.set(nextImg, { autoAlpha: 0, scale: IMG_IN_S }, 0.10);
        tl.to(nextImg, { autoAlpha: 1, scale: 1, duration: DUR_SLOW }, 0.10);
      }
    }
    /* =========================
       CLICK HANDLERS
       ========================= */
    tabBlocks.forEach(function (block, i) {
      block.addEventListener("click", function () {
        setActive(i);
      });
    });
  }
  /* Webflow-safe ready */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

},
];
