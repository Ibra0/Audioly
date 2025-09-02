const VoiceCloningaudioFileWithinPlayButton = document.getElementById("voiceCloningAudiofile");
var VoiceCloningisPlaying = false;
function VoiceCloningtogglePlay() {
  VoiceCloningisPlaying
    ? VoiceCloningaudioFileWithinPlayButton.pause()
    : VoiceCloningaudioFileWithinPlayButton.play();
}
VoiceCloningaudioFileWithinPlayButton.onplaying = function () {
  VoiceCloningisPlaying = true;
  const VoiceCloningplaybuttonsvg = document.getElementById("studioVoiceCloningPlaySVG");
  VoiceCloningplaybuttonsvg.src = "img/pause.png";
};
VoiceCloningaudioFileWithinPlayButton.onpause = function () {
  VoiceCloningisPlaying = false;
  const VoiceCloningplaybuttonsvg = document.getElementById("studioVoiceCloningPlaySVG");
  VoiceCloningplaybuttonsvg.src = "img/play-button.png";
};
VoiceCloningaudioFileWithinPlayButton.onended = function () {
  VoiceCloningisPlaying = false;
  const VoiceCloningplaybuttonsvg = document.getElementById("studioVoiceCloningPlaySVG");
  VoiceCloningplaybuttonsvg.src = "img/play-button.png";
};