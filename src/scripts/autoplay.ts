// Muted demo videos play while at least a quarter of them is on screen and pause when they leave.
// Outside links, a click (or Enter/Space when focused) pauses or resumes, so the motion can always be stopped
// (WCAG 2.2.2). With reduced motion nothing autoplays: the video shows its controls instead.
export function setupAutoplay() {
  const videos = document.querySelectorAll<HTMLVideoElement>("video[data-autoplay-in-view]");
  if (!videos.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    videos.forEach((video) => {
      if (video.closest("a")) return; // linked work visuals stay on their poster
      video.controls = true;
      video.preload = "metadata";
    });
    return;
  }

  const paused = new WeakSet<HTMLVideoElement>();
  const label = (video: HTMLVideoElement) =>
    video.setAttribute("aria-label", `${(video.dataset.label ?? "Video").replace(/\.$/, "")}. ${video.paused ? "Paused; activate to play." : "Playing; activate to pause."}`);

  const toggle = (video: HTMLVideoElement) => {
    if (video.paused) {
      paused.delete(video);
      void video.play().catch(() => {});
    } else {
      paused.add(video);
      video.pause();
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && !paused.has(video)) void video.play().catch(() => {});
        else video.pause();
      }
    },
    { threshold: 0.25 },
  );

  videos.forEach((video) => {
    io.observe(video);
    // Inside a link (the landing page's work visuals) a click opens the project, so no toggle there.
    if (video.closest("a")) return;
    video.dataset.label = video.getAttribute("aria-label") ?? "Video";
    video.tabIndex = 0;
    video.style.cursor = "pointer";
    video.addEventListener("play", () => label(video));
    video.addEventListener("pause", () => label(video));
    video.addEventListener("click", () => toggle(video));
    video.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggle(video);
    });
    label(video);
  });
}
