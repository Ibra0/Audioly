const VCaudioFileWithinPlayButton = document.getElementById("studioVoiceIsolatoraudiofile");
var VCisPlaying = false;
function VoiceIsolatortogglePlay() {
  VCisPlaying
    ? VCaudioFileWithinPlayButton.pause()
    : VCaudioFileWithinPlayButton.play();
}
VCaudioFileWithinPlayButton.onplaying = function () {
  VCisPlaying = true;
  const VCplaybuttonsvg = document.getElementById("studioVoiceIsolatorplayAudioSvg");
  VCplaybuttonsvg.src = "img/pause.png";
};
VCaudioFileWithinPlayButton.onpause = function () {
  VCisPlaying = false;
  const VCplaybuttonsvg = document.getElementById("studioVoiceIsolatorplayAudioSvg");
  VCplaybuttonsvg.src = "img/play-button.png";
};
VCaudioFileWithinPlayButton.onended = function () {
  VCisPlaying = false;
  const VCplaybuttonsvg = document.getElementById("studioVoiceIsolatorplayAudioSvg");
  VCplaybuttonsvg.src = "img/play-button.png";
};