if (location.protocol === 'file:') {
  const overview = document.querySelector('.overview-figure img');
  const usePaperFigure = () => {
    const localCopy = 'static/review/Fig1-2_300.webp';
    overview.src = localCopy;
    overview.closest('a').href = localCopy;
  };
  if (overview.complete && !overview.naturalWidth) usePaperFigure();
  else overview.addEventListener('error', usePaperFigure, { once: true });
  for (const video of document.querySelectorAll('video[data-local-poster]')) {
    video.poster = video.dataset.localPoster;
  }
}

const paperVideo = document.querySelector('.full-video');
function loadPaperVideo() {
  for (const source of paperVideo.querySelectorAll('source')) {
    source.src = source.dataset.src;
  }
  if (location.protocol === 'file:') {
    const localRecording = document.createElement('source');
    localRecording.src = 'static/review/paper-video.mp4';
    localRecording.type = 'video/mp4';
    paperVideo.append(localRecording);
  }
  paperVideo.load();
  paperVideo.play().catch(() => {});
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      loadPaperVideo();
    }
  }, { rootMargin: '300px 0px' });
  observer.observe(paperVideo);
} else {
  loadPaperVideo();
}
