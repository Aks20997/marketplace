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
];
