const VoiceOveraudioFileWithinPlayButton = document.getElementById("voiceOverAudiofile");
var VoiceOverisPlaying = false;
function VoiceOvertogglePlay() {
  VoiceOverisPlaying
    ? VoiceOveraudioFileWithinPlayButton.pause()
    : VoiceOveraudioFileWithinPlayButton.play();
}
VoiceOveraudioFileWithinPlayButton.onplaying = function () {
  VoiceOverisPlaying = true;
  const VoiceOverplaybuttonsvg = document.getElementById("studioVoiceoverPlaySVG");
  VoiceOverplaybuttonsvg.src = "img/pause.png";
};
VoiceOveraudioFileWithinPlayButton.onpause = function () {
  VoiceOverisPlaying = false;
  const VoiceOverplaybuttonsvg = document.getElementById("studioVoiceoverPlaySVG");
  VoiceOverplaybuttonsvg.src = "img/play-button.png";
};
VoiceOveraudioFileWithinPlayButton.onended = function () {
  VoiceOverisPlaying = false;
  const VoiceOverplaybuttonsvg = document.getElementById("studioVoiceoverPlaySVG");
  VoiceOverplaybuttonsvg.src = "img/play-button.png";
};