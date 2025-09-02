const voiceDubbingaudioFileWithinPlayButton = document.getElementById("voiceDubbingaudiofile");
var voiceDubbingisPlaying = false;
function voiceDubbingtogglePlay() {
  voiceDubbingisPlaying
    ? voiceDubbingaudioFileWithinPlayButton.pause()
    : voiceDubbingaudioFileWithinPlayButton.play();
}
voiceDubbingaudioFileWithinPlayButton.onplaying = function () {
  voiceDubbingisPlaying = true;
  const voiceDubbingplaybuttonsvg = document.getElementById("voiceDubbingplayAudioSvg");
  voiceDubbingplaybuttonsvg.src = "img/pause.png";
};
voiceDubbingaudioFileWithinPlayButton.onpause = function () {
  voiceDubbingisPlaying = false;
  const voiceDubbingplaybuttonsvg = document.getElementById("voiceDubbingplayAudioSvg");
  voiceDubbingplaybuttonsvg.src = "img/play-button.png";
};
voiceDubbingaudioFileWithinPlayButton.onended = function () {
  voiceDubbingisPlaying = false;
  const voiceDubbingplaybuttonsvg = document.getElementById("voiceDubbingplayAudioSvg");
  voiceDubbingplaybuttonsvg.src = "img/play-button.png";
};