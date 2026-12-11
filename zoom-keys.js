/* Labstation: keyboard zoom.
   Adds + / - (main row and numpad) as zoom in / zoom out, using the app's own
   zoom controls. Purely additive: no DOM, style or layout change. */
(function () {
  "use strict";

  var ZOOM_IN = 'button[title="Zoom In"], button[aria-label="Zoom in"]';
  var ZOOM_OUT = 'button[title="Zoom Out"], button[aria-label="Zoom out"]';

  function isTyping(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return true;
    if (el.isContentEditable) return true;
    return false;
  }

  function wheelZoom(deltaY) {
    var canvas = document.querySelector("canvas");
    if (!canvas) return false;
    var r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    var ev = new WheelEvent("wheel", {
      deltaY: deltaY,
      deltaMode: 0,
      clientX: r.left + r.width / 2,
      clientY: r.top + r.height / 2,
      bubbles: true,
      cancelable: true,
      view: window,
    });
    canvas.dispatchEvent(ev);
    return true;
  }

  function zoom(direction) {
    var btn = document.querySelector(direction > 0 ? ZOOM_IN : ZOOM_OUT);
    if (btn) {
      btn.click();
      return true;
    }
    return wheelZoom(direction > 0 ? -120 : 120);
  }

  function directionFor(e) {
    var code = e.code || "";
    var key = e.key || "";
    if (code === "NumpadAdd" || key === "+" || key === "=" || code === "Equal") return 1;
    if (code === "NumpadSubtract" || key === "-" || key === "_" || code === "Minus") return -1;
    return 0;
  }

  function onKeyDown(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; // leave browser/app shortcuts alone
    if (isTyping(e.target) || isTyping(document.activeElement)) return;
    var dir = directionFor(e);
    if (!dir) return;
    if (zoom(dir)) e.preventDefault();
  }

  window.addEventListener("keydown", onKeyDown, false);
})();
