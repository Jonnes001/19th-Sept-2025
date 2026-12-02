const audio = document.createElement('audio');
audio.src = 'music/love-song.mp3';
audio.loop = true;
audio.volume = 0.4;

function startMusic() {
  audio.play().catch(() => {});
}

document.addEventListener('click', startMusic, { once: true });
window.addEventListener('touchstart', startMusic, { once: true });
