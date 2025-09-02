const voiceDesignAudioFileWithinPlayButton = document.getElementById("VoiceDesignAudioFile");
let voiceDesignPlayButtonsvg = document.getElementById("studioVoiceDesignPlaySVG");
var isPlaying = false;
function voiceDesignTogglePlay() {
  isPlaying
    ? voiceDesignAudioFileWithinPlayButton.pause()
    : voiceDesignAudioFileWithinPlayButton.play();
}

voiceDesignAudioFileWithinPlayButton.onplaying = function () {
  isPlaying = true;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  voiceDesignPlayButtonsvg.src = "img/pause.png";
};
voiceDesignAudioFileWithinPlayButton.onpause = function () {
  isPlaying = false;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  voiceDesignPlayButtonsvg.src = "img/play-button.png";
};
voiceDesignAudioFileWithinPlayButton.onended = function () {
  isPlaying = false;
  //const playbuttonsvg = document.getElementById("playAudioSvg");
  voiceDesignPlayButtonsvg.src = "img/play-button.png";
};


