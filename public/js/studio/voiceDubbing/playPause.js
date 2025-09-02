const VoiceDubbingaudioFileWithinPlayButton = document.getElementById("voicedubbingAudiofile");
var VoiceDubbingisPlaying = false;
function VoiceDubbingtogglePlay() {
  VoiceDubbingisPlaying
    ? VoiceDubbingaudioFileWithinPlayButton.pause()
    : VoiceDubbingaudioFileWithinPlayButton.play();
}
VoiceDubbingaudioFileWithinPlayButton.onplaying = function () {
  VoiceDubbingisPlaying = true;
  const VoiceDubbingplaybuttonsvg = document.getElementById("studiovoicedubbingPlaySVG");
  VoiceDubbingplaybuttonsvg.src = "img/pause.png";
};
VoiceDubbingaudioFileWithinPlayButton.onpause = function () {
  VoiceDubbingisPlaying = false;
  const VoiceDubbingplaybuttonsvg = document.getElementById("studiovoicedubbingPlaySVG");
  VoiceDubbingplaybuttonsvg.src = "img/play-button.png";
};
VoiceDubbingaudioFileWithinPlayButton.onended = function () {
  VoiceDubbingisPlaying = false;
  const VoiceDubbingplaybuttonsvg = document.getElementById("studiovoicedubbingPlaySVG");
  VoiceDubbingplaybuttonsvg.src = "img/play-button.png";
};