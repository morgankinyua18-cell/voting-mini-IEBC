function playAnthem() {
  var audio = document.getElementById("anthemAudio");
  audio.volume = 1; // ensure volume is up
  audio.play().catch(err => {
    alert("Audio playback failed. Browser may block autoplay or source is invalid.");
    console.error(err);
  });
}
