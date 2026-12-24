(() => {
  // src/lib/dom.ts
  function scoped(selector) {
    const root = document.querySelector(selector);
    if (!root) return void 0;
    return {
      root,
      el: (inner) => {
        const node = root.querySelector(inner);
        if (!node) throw new Error(`Missing ${inner} inside ${selector}`);
        return node;
      },
    };
  }

  // src/tools/mouse-polling-rate-test/tools/mouse-polling-rate-test/Tool.astro
  var scope = scoped("[data-polling]");
  if (scope) {
    const { el } = scope;
    const area = el("[data-area]");
    const dot = el("i");
    const stamps = [];
    let frame = 0;
    let fresh = true;
    const render = () => {
      frame = 0;
      const count = Math.max(0, stamps.length - 1);
      const span = stamps[count] - stamps[0];
      const ready = count >= 10 && span > 0;
      const hz = ready ? String(Math.round((1e3 * count) / span)) : "\u2013";
      el("[data-rate]").textContent = hz;
      el("[data-hz]").textContent = hz + " Hz";
      el("[data-gap]").textContent = ready
        ? (span / count).toFixed(2) + " ms"
        : "\u2013";
      el("[data-samples]").textContent = String(count);
    };
    area.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const batch = event.getCoalescedEvents?.();
      for (const { timeStamp } of batch?.length ? batch : [event]) {
        const previous = stamps.at(-1);
        if (fresh || (previous !== void 0 && timeStamp - previous > 150))
          stamps.length = 0;
        fresh = false;
        stamps.push(timeStamp);
      }
      if (stamps.length > 501) stamps.splice(0, stamps.length - 501);
      dot.hidden = false;
      dot.style.transform = `translate(${event.offsetX}px, ${event.offsetY}px)`;
      if (!frame) frame = requestAnimationFrame(render);
    });
    area.addEventListener("pointerleave", () => {
      fresh = true;
      dot.hidden = true;
    });
    el("[data-reset]").addEventListener("click", () => {
      stamps.length = 0;
      cancelAnimationFrame(frame);
      render();
    });
  }
})();
