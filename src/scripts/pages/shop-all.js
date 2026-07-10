/* eslint-disable */
// AUTO-GENERATED verbatim from Webflow reference. Do not edit by hand.
export default [
function block0() {
/*
  GSAP Hover Interaction — Product Cards
  Scales image + text elements on hover
*/
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var cards = document.querySelectorAll(".product-box-container");
  cards.forEach(function (card) {
    var image   = card.querySelector(".image-wrapper.product-box");
    var title   = card.querySelector(".h3-heading.product-title");
    var button  = card.querySelector(".product-box-bottom-button-empty");
    var price   = card.querySelector(".price-text-block");
    if (!image) return;
    // Create a paused timeline for each card
    var hoverTl = gsap.timeline({ paused: true });
    hoverTl
      .to(image, {
        scale: 1.1,
        duration: 0.45,
        ease: "power3.out"
      }, 0)
      .to([title, button, price], {
        scale: 1.1,
        duration: 0.35,
        ease: "power3.out",
        stagger: 0
      }, 0);
    // Hover in
    card.addEventListener("mouseenter", function () {
      hoverTl.play();
    });
    // Hover out
    card.addEventListener("mouseleave", function () {
      hoverTl.reverse();
    });
  });
});

},
function block1() {
window.Webflow = window.Webflow || [];
window.Webflow.push(function () {
  if (!window.gsap) return;
  var hasScrollTrigger = !!window.ScrollTrigger;
  if (hasScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  /* ===============================
     SELECTORS
  =============================== */
  var tabsWrapSel = ".shop-all-tab-menu";
  var tabLinkSel = ".shop-all-tab-link";
  var tabPanelSel = ".shop-all-tab-content";
  var tabItemSel = ".product-item";
  /* ===============================
     STYLES
  =============================== */
  var activeBg = "#ff0000";
  var activeText = "#ffffff";
  var inactiveBg = "#ffffff";
  var inactiveText = "#ff0000";
  var inactiveBorder = "#ff0000";
  /* ===============================
     HELPERS
  =============================== */
  function setTabStyles(tabLinks, activeIndex) {
    tabLinks.forEach(function (link, i) {
      var title = link.querySelector(".tab-link-title");
      if (i === activeIndex) {
        link.classList.add("current");
        gsap.set(link, {
          backgroundColor: activeBg,
          color: activeText,
          borderColor: activeBg
        });
        if (title) gsap.set(title, { color: activeText });
      } else {
        link.classList.remove("current");
        gsap.set(link, {
          backgroundColor: inactiveBg,
          color: inactiveText,
          borderColor: inactiveBorder
        });
        if (title) gsap.set(title, { color: inactiveText });
      }
    });
  }
  function hideAllPanels(panels) {
    panels.forEach(function (panel) {
      gsap.set(panel, { display: "none", autoAlpha: 0 });
    });
  }
  function showPanel(panel) {
    gsap.set(panel, { display: "block", autoAlpha: 1 });
  }
  function prepPanelItemsHidden(panel) {
    var items = panel.querySelectorAll(tabItemSel);
    if (!items.length) return;
    gsap.killTweensOf(items);
    gsap.set(items, {
      autoAlpha: 0,
      y: 18
    });
  }
  function animatePanelItems(panel) {
    var items = panel.querySelectorAll(tabItemSel);
    if (!items.length) return;
    gsap.killTweensOf(items);
    // Start from hidden (in case panel was prepped)
    gsap.set(items, { autoAlpha: 0, y: 18 });
    gsap.to(items, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.14,
      overwrite: true
    });
  }
  function getInitialIndex(tabLinks) {
    var found = 0;
    tabLinks.forEach(function (link, i) {
      if (link.classList.contains("current")) found = i;
    });
    return found;
  }
  /* ===============================
     INIT
  =============================== */
  var tabsWrap = document.querySelector(tabsWrapSel);
  if (!tabsWrap) return;
  var tabLinks = Array.prototype.slice.call(tabsWrap.querySelectorAll(tabLinkSel));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll(tabPanelSel));
  if (!tabLinks.length || !tabPanels.length) return;
  var tabCount = Math.min(tabLinks.length, tabPanels.length);
  tabLinks = tabLinks.slice(0, tabCount);
  tabPanels = tabPanels.slice(0, tabCount);
  var activeIndex = getInitialIndex(tabLinks);
  hideAllPanels(tabPanels);
  showPanel(tabPanels[activeIndex]);
  setTabStyles(tabLinks, activeIndex);
  /* ======================================================
     SCROLL REVEAL FOR TAB 01 (index 0) — NO FOUC
     - Pre-hide items on load (so nothing flashes)
     - Animate once when scrolled into view
  ====================================================== */
  var panel01 = tabPanels[0];
  var didReveal01 = false;
  var st01 = null;
  if (hasScrollTrigger && panel01) {
    // Pre-hide ONLY Tab 01 items so they cannot flash before the trigger fires
    prepPanelItemsHidden(panel01);
    st01 = ScrollTrigger.create({
      trigger: panel01,
      start: "top 75%",
      once: true,
      onEnter: function () {
        if (didReveal01) return;
        // Only reveal if Tab 01 is actually the active visible panel
        // (prevents weirdness if user switched tabs before reaching it)
        if (activeIndex !== 0) return;
        didReveal01 = true;
        animatePanelItems(panel01);
      }
    });
  } else {
    // No ScrollTrigger on the page -> keep normal behavior (click reveals only)
    // If you WANT load animation in that case, tell me.
  }
  /* ===============================
     CLICK HANDLERS
  =============================== */
  tabLinks.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      if (i === activeIndex) return;
      activeIndex = i;
      setTabStyles(tabLinks, activeIndex);
      hideAllPanels(tabPanels);
      showPanel(tabPanels[activeIndex]);
      // If user clicks Tab 01 before scrolling to it, reveal immediately
      if (i === 0 && hasScrollTrigger && panel01 && !didReveal01) {
        didReveal01 = true;
        if (st01) st01.kill();
      }
      animatePanelItems(tabPanels[activeIndex]);
    });
  });
});

},
];
