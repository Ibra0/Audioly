const homeButton = document.getElementById("homeButton");
homeButton.style.background = "#ececec";

const voiceListViewButton = document.getElementById("voicelist");
voiceListViewButton.addEventListener("click", function () {
  location.assign("/voicelist");
});

const studioHomeVoiceList = document.getElementById("studioHomeVoiceList");
studioHomeVoiceList.addEventListener("click", function () {
  location.assign("/voicelist");
});


const texttospeech = document.getElementById("texttospeech");
texttospeech.addEventListener("click", function () {
  location.assign("/textToSpeech");
});

const studioHomeTextToSpeech = document.getElementById(
  "studioHomeTextToSpeech"
);
studioHomeTextToSpeech.addEventListener("click", function () {
  location.assign("/texttospeech");
});


const speechtotext = document.getElementById("speechtotext");
speechtotext.addEventListener("click", function () {
  location.assign("/speechtotext");
});

const studioHomeSpeechToText = document.getElementById(
  "studioHomeSpeechToText"
);
studioHomeSpeechToText.addEventListener("click", function () {
  location.assign("/speechtotext");
});

const studioHomeVoiceOver = document.getElementById(
  "studioHomeVoiceOver"
);
studioHomeVoiceOver.addEventListener("click", function () {
  location.assign("/voiceover");
});



const voiceover = document.getElementById("voiceover");
voiceover.addEventListener("click", function () {
  location.assign("/voiceover");
});



const studioHomeVoiceClone = document.getElementById(
  "studioHomeVoiceClone"
);
studioHomeVoiceClone.addEventListener("click", function () {
  location.assign("/voicecloning");
});
const studioHomeVoiceCloneSVG = document.getElementById(
  "studioHomeVoiceCloneSVG"
);
studioHomeVoiceCloneSVG.addEventListener("click", function () {
  location.assign("/voicecloning");
});



const voicecloning = document.getElementById("voicecloning");
voicecloning.addEventListener("click", function () {
  location.assign("/voicecloning");
});


const studioHomeVoiceIsolator = document.getElementById(
  "studioHomeVoiceIsolator"
);
studioHomeVoiceIsolator.addEventListener("click", function () {
  location.assign("/voiceisolator");
});


const voiceisolator = document.getElementById("voiceisolator");
voicecloning.addEventListener("click", function () {
  location.assign("/voiceisolator");
});


const studioHomeVoiceDesign = document.getElementById(
  "studioHomeVoiceDesign"
);
studioHomeVoiceDesign.addEventListener("click", function () {
  location.assign("/voicedesign");
});

const voicedesign = document.getElementById("voicedesign");
voicedesign.addEventListener("click", function () {
  location.assign("/voicedesign");
});


const studioHomeVoiceDubbing = document.getElementById(
  "studioHomeVoiceDubbing"
);
studioHomeVoiceDubbing.addEventListener("click", function () {
  location.assign("/voicedubbing");
});

const voicedubbing = document.getElementById("voicedubbing");
voicedubbing.addEventListener("click", function () {
  location.assign("/voicedubbing");
});



const studioHomeVideoSubtitle = document.getElementById(
  "studioHomeVideoSubtitle"
);
studioHomeVideoSubtitle.addEventListener("click", function () {
  location.assign("/addvideosubtitle");
});

const addvideosubtitle = document.getElementById("addvideosubtitle");
addvideosubtitle.addEventListener("click", function () {
  location.assign("/addvideosubtitle");
});