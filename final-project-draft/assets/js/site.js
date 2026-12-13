const progress = document.createElement("progress");
progress.className = "reading-progress";
progress.max = 100;
progress.value = 0;
progress.setAttribute("aria-label", "Page reading progress");
progress.textContent = "Reading progress";
document.body.insertBefore(progress, document.body.firstChild);

let progressUpdatePending = false;

function updateReadingProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollableHeight > 0) {
    progress.value = (window.scrollY / scrollableHeight) * 100;
  } else {
    progress.value = 100;
  }
}

function scheduleProgressUpdate() {
  if (progressUpdatePending) {
    return;
  }

  progressUpdatePending = true;
  window.requestAnimationFrame(function () {
    updateReadingProgress();
    progressUpdatePending = false;
  });
}

window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
window.addEventListener("resize", scheduleProgressUpdate);
updateReadingProgress();
