const STTaudioFileWithinPlayButton = document.getElementById("SSTaudiofile");
var STTisPlaying = false;
function STTtogglePlay() {
  STTisPlaying
    ? STTaudioFileWithinPlayButton.pause()
    : STTaudioFileWithinPlayButton.play();
}
STTaudioFileWithinPlayButton.onplaying = function () {
  STTisPlaying = true;
  const STTplaybuttonsvg = document.getElementById("STTplayAudioSvg");
  STTplaybuttonsvg.src = "img/pause.png";
};
STTaudioFileWithinPlayButton.onpause = function () {
  STTisPlaying = false;
  const STTplaybuttonsvg = document.getElementById("STTplayAudioSvg");
  STTplaybuttonsvg.src = "img/play-button.png";
};
STTaudioFileWithinPlayButton.onended = function () {
  STTisPlaying = false;
  const STTplaybuttonsvg = document.getElementById("STTplayAudioSvg");
  STTplaybuttonsvg.src = "img/play-button.png";
};