// Draws a piece of the app at its own size and scales it to the box it stands in, as the prototype's
// stage does. A view may show only part of the drawing: the part around the text field on a phone.

/**
 * Keeps `inner`, a drawing of `size` ({w, h}), scaled to `box`. `view()` gives the part of it to show:
 * {w, h, x, y} in the drawing's pixels. Returns a function that measures again, for when the view changes.
 */
export function fitted(box, inner, size, view = () => size) {
  inner.style.width = `${size.w}px`;
  inner.style.height = `${size.h}px`;
  const apply = () => {
    const { w, h, x = 0, y = 0 } = view();
    box.style.setProperty("--view-w", w);
    box.style.setProperty("--view-h", h);
    const k = box.clientWidth / w || 1;
    inner.style.transform = `translate(${-x * k}px, ${-y * k}px) scale(${k})`;
  };
  new ResizeObserver(apply).observe(box);
  apply();
  return apply;
}

// As narrow as a phone's page: the same width as in site.css.
const phone = () => matchMedia("(max-width: 720px)");

export const narrow = () => phone().matches;

/** Calls `draw` when the page becomes as narrow as a phone's, or stops being so. */
export const onWidthChange = (draw) => phone().addEventListener("change", draw);
