const audioFileWithinPlayButton = document.getElementById("audiofile");
let playbuttonsvg = document.getElementById("playAudioSvg");
var isPlaying = false;
function togglePlay() {
  isPlaying
    ? audioFileWithinPlayButton.pause()
    : audioFileWithinPlayButton.play();
}

audioFileWithinPlayButton.onplaying = function () {
  isPlaying = true;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  playbuttonsvg.src = "img/pause.png";
};
audioFileWithinPlayButton.onpause = function () {
  isPlaying = false;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  playbuttonsvg.src = "img/play-button.png";
};
audioFileWithinPlayButton.onended = function () {
  isPlaying = false;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  playbuttonsvg.src = "img/play-button.png";
};

const playPauseButton = document.getElementById("playPauseButton");
playPauseButton.addEventListener("click", () => {
  togglePlay();
});
