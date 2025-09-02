const VchangeraudioFileWithinPlayButton = document.getElementById("VChangeraudiofile");
var VchangerisPlaying = false;
function VChangertogglePlay() {
  VchangerisPlaying
    ? VchangeraudioFileWithinPlayButton.pause()
    : VchangeraudioFileWithinPlayButton.play();
}
VchangeraudioFileWithinPlayButton.onplaying = function () {
  VchangerisPlaying = true;
  const Vchangerplaybuttonsvg = document.getElementById("VChangerplayAudioSvg");
  Vchangerplaybuttonsvg.src = "img/pause.png";
};
VchangeraudioFileWithinPlayButton.onpause = function () {
  VchangerisPlaying = false;
  const Vchangerplaybuttonsvg = document.getElementById("VChangerplayAudioSvg");
  Vchangerplaybuttonsvg.src = "img/play-button.png";
};
VchangeraudioFileWithinPlayButton.onended = function () {
  VchangerisPlaying = false;
  const Vchangerplaybuttonsvg = document.getElementById("VChangerplayAudioSvg");
  Vchangerplaybuttonsvg.src = "img/play-button.png";
};