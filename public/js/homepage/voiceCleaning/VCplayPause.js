const VCaudioFileWithinPlayButton = document.getElementById("VCaudiofile");
var VCisPlaying = false;
function VCtogglePlay() {
  VCisPlaying
    ? VCaudioFileWithinPlayButton.pause()
    : VCaudioFileWithinPlayButton.play();
}
VCaudioFileWithinPlayButton.onplaying = function () {
  VCisPlaying = true;
  const VCplaybuttonsvg = document.getElementById("VCplayAudioSvg");
  VCplaybuttonsvg.src = "img/pause.png";
};
VCaudioFileWithinPlayButton.onpause = function () {
  VCisPlaying = false;
  const VCplaybuttonsvg = document.getElementById("VCplayAudioSvg");
  VCplaybuttonsvg.src = "img/play-button.png";
};
VCaudioFileWithinPlayButton.onended = function () {
  VCisPlaying = false;
  const VCplaybuttonsvg = document.getElementById("VCplayAudioSvg");
  VCplaybuttonsvg.src = "img/play-button.png";
};

