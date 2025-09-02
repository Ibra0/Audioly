const flagbuttonSelect = document.querySelectorAll(
  ".features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
);
const mainFlagButtonSelect = document.querySelector(
  ".features__TextToSpeechWhiteArea__flagsbutton"
);
flagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    mainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
