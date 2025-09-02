
const dropdownTTS = document.getElementById("dropdownTTS");
dropdownTTS.addEventListener("click", function () {
  location.assign("/texttospeech");
});

const dropdownSTT = document.getElementById("dropdownSTT");
dropdownSTT.addEventListener("click", function () {
  location.assign("/speechtotext");
});

const dropdownVoiceOver = document.getElementById("dropdownVoiceOver");
dropdownVoiceOver.addEventListener("click", function () {
  location.assign("/voiceover");
});

const dropdownVoiceCloning = document.getElementById("dropdownVoiceCloning");
dropdownVoiceCloning.addEventListener("click", function () {
  location.assign("/voicecloning");
});

const dropdownVoiceIsolator = document.getElementById("dropdownVoiceIsolator");
dropdownVoiceIsolator.addEventListener("click", function () {
  location.assign("/voiceisolator");
});

const dropdownVoiceDesign = document.getElementById("dropdownVoiceDesign");
dropdownVoiceDesign.addEventListener("click", function () {
  location.assign("/voicedesign");
});
const dropdownVoiceDubbing = document.getElementById("dropdownVoiceDubbing");
dropdownVoiceDubbing.addEventListener("click", function () {
  location.assign("/voicedubbing");
});
const dropdownAddVideoSubtitle = document.getElementById(
  "dropdownAddVideoSubtitle"
);
dropdownAddVideoSubtitle.addEventListener("click", function () {
  location.assign("/addvideosubtitle");
});

//const fasterCapitalLogo = document.getElementById("fasterCapitallogo");
//fasterCapitalLogo.addEventListener("click", function () {
//  location.assign("https://fastercapital.com/");
//});

const footerLogo = document.getElementById("footerLogo");
footerLogo.addEventListener("click", function () {
  location.assign("/homepage");
});
