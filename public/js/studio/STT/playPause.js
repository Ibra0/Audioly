const STTaudioFileWithinPlayButton = document.getElementById("studioSSTaudiofile");
var STTisPlaying = false;
function STTtogglePlay() {
  STTisPlaying
    ? STTaudioFileWithinPlayButton.pause()
    : STTaudioFileWithinPlayButton.play();
}
STTaudioFileWithinPlayButton.onplaying = function () {
  STTisPlaying = true;
  const STTplaybuttonsvg = document.getElementById("studioSTTplayAudioSvg");
  STTplaybuttonsvg.src = "img/pause.png";
};
STTaudioFileWithinPlayButton.onpause = function () {
  STTisPlaying = false;
  const STTplaybuttonsvg = document.getElementById("studioSTTplayAudioSvg");
  STTplaybuttonsvg.src = "img/play-button.png";
};
STTaudioFileWithinPlayButton.onended = function () {
  STTisPlaying = false;
  const STTplaybuttonsvg = document.getElementById("studioSTTplayAudioSvg");
  STTplaybuttonsvg.src = "img/play-button.png";
};