// Initialize medium zoom.
$(document).ready(function () {
  const background = getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee"; // + 'ee' for trasparency.

  medium_zoom = mediumZoom("[data-zoomable]", {
    background: background,
  });

  // medium-zoom only handles images, so video previews get the same behavior here:
  // click to enlarge (up to the video's own resolution), click again, scroll, or Esc to close.
  const margin = 24;
  let active = null;

  function closeVideoZoom() {
    if (!active) return;
    const { video, overlay } = active;
    active = null;
    video.style.transform = "";
    overlay.style.opacity = "0";
    setTimeout(function () {
      overlay.remove();
      video.classList.remove("video-zoom-opened");
    }, 300);
  }

  document.querySelectorAll("[data-zoomable-video]").forEach(function (video) {
    video.addEventListener("click", function () {
      if (active) {
        closeVideoZoom();
        return;
      }
      const rect = video.getBoundingClientRect();
      const maxWidth = Math.min(video.videoWidth || window.innerWidth, window.innerWidth - 2 * margin);
      const maxHeight = window.innerHeight - 2 * margin;
      const scale = Math.max(1, Math.min(maxWidth / rect.width, maxHeight / rect.height));
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);

      const overlay = document.createElement("div");
      overlay.className = "video-zoom-overlay";
      overlay.style.background = background;
      overlay.addEventListener("click", closeVideoZoom);
      document.body.appendChild(overlay);
      video.classList.add("video-zoom-opened");

      active = { video: video, overlay: overlay, scrollY: window.scrollY };
      requestAnimationFrame(function () {
        overlay.style.opacity = "1";
        video.style.transform = "translate(" + dx + "px, " + dy + "px) scale(" + scale + ")";
      });
    });
  });

  window.addEventListener(
    "scroll",
    function () {
      if (active && Math.abs(window.scrollY - active.scrollY) > 40) closeVideoZoom();
    },
    { passive: true }
  );
  document.addEventListener("keyup", function (event) {
    if (event.key === "Escape") closeVideoZoom();
  });
});
