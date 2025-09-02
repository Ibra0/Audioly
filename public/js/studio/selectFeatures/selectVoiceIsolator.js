//

const voiceisolator = document.getElementById("voiceisolator");

voiceisolator.style.background = "#ececec";

const homeViewButton = document.getElementById("homeButton");
homeViewButton.addEventListener("click", function () {
  location.assign("/studio");
});

const voiceListViewButton = document.getElementById("voicelist");
voiceListViewButton.addEventListener("click", function () {
  location.assign("/voicelist");
});

const speechtotext = document.getElementById("speechtotext");
speechtotext.addEventListener("click", function () {
  location.assign("/speechtotext");
});

const voiceover = document.getElementById("voiceover");
voiceover.addEventListener("click", function () {
  location.assign("/voiceover");
});

const texttospeech = document.getElementById("texttospeech");
texttospeech.addEventListener("click", function () {
  location.assign("/texttospeech");
});


const voicecloning = document.getElementById("voicecloning");

voicecloning.addEventListener("click", function () {
  location.assign("/voicecloning");
});
const voicedesign = document.getElementById("voicedesign");

voicedesign.addEventListener("click", function () {
  location.assign("/voicedesign");
});
const voicedubbing = document.getElementById("voicedubbing");

voicedubbing.addEventListener("click", function () {
  location.assign("/voicedubbing");
});

const addvideosubtitle = document.getElementById("addvideosubtitle");
addvideosubtitle.addEventListener("click", function () {
  location.assign("/addvideosubtitle");
});