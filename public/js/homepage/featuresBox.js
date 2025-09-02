const TextToSpeechWhiteArea = document.querySelector("#text");
const SpeechToTextWhiteArea = document.querySelector("#speech");
const videoTranslationWhiteArea = document.querySelector("#video");
const VoiceCleaningArea = document.querySelector("#cleaning");
const VoiceClonningArea = document.querySelector("#clonning");
const VoiceChangerArea = document.querySelector("#changer");
const VDubbingArea = document.querySelector("#dubbing");
const voiceDesignArea = document.querySelector("#design");

const ttsbutton = document.getElementById("features__button--textToSpeech");
const voiceclone = document.getElementById("features__button--voiceclonning");
const voicecleaning = document.getElementById(
  "features__button--voicecleaning"
);
const videodubbing = document.getElementById("features__button--videodubbing");
const videochanger = document.getElementById("features__button--voicechanger");
const voicedesign = document.getElementById("features__button--voicedesign");

const speechToTextbutton = document.getElementById(
  "features__button--speechToText"
);
const addVideoSubtitle = document.getElementById(
  "features__button--addvideosubtitle"
);

ttsbutton.addEventListener("focus", function () {
  SpeechToTextWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  TextToSpeechWhiteArea.style.display = "grid";
});
speechToTextbutton.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "grid";
});
addVideoSubtitle.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "grid";
});

voiceclone.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  VoiceClonningArea.style.display = "grid";
});
voicecleaning.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  VoiceCleaningArea.style.display = "grid";
});
videodubbing.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  VDubbingArea.style.display = "grid";
});
videochanger.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VDubbingArea.style.display = "none";
  voiceDesignArea.style.display = "none";
  VoiceChangerArea.style.display = "grid";
});
voicedesign.addEventListener("focus", function () {
  TextToSpeechWhiteArea.style.display = "none";
  SpeechToTextWhiteArea.style.display = "none";
  videoTranslationWhiteArea.style.display = "none";
  VoiceCleaningArea.style.display = "none";
  VoiceClonningArea.style.display = "none";
  VDubbingArea.style.display = "none";
  VoiceChangerArea.style.display = "none";
  voiceDesignArea.style.display = "grid";
});
