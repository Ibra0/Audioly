const VTaudioFileWithinPlayButton = document.getElementById("VT");
var VTisPlaying = false;
function VTtogglePlay() {

  VTisPlaying
    ? VTaudioFileWithinPlayButton.pause()
    : VTaudioFileWithinPlayButton.play();
}
VTaudioFileWithinPlayButton.onplaying = function () {
  VTisPlaying = true;
  const VTplaybuttonsvg = document.getElementById("studioAddVideoSubtitlePlaySVG");
  VTplaybuttonsvg.src = "img/pause.png";
};
VTaudioFileWithinPlayButton.onpause = function () {
  VTisPlaying = false;
  const VTplaybuttonsvg = document.getElementById("studioAddVideoSubtitlePlaySVG");
  VTplaybuttonsvg.src = "img/play-button.png";
};
VTaudioFileWithinPlayButton.onended = function () {
  VTisPlaying = false;
  const VTplaybuttonsvg = document.getElementById("studioAddVideoSubtitlePlaySVG");
  VTplaybuttonsvg.src = "img/play-button.png";
};
