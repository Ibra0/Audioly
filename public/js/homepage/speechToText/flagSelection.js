const STTflagbuttonSelect = document.querySelectorAll(
  ".features__SpeechToTextWhiteArea__featuresLanguageButton__languageArea__languageButton"
);
const STTmainFlagButtonSelect = document.querySelector(
  ".features__SpeechToTextWhiteArea__flagsbutton"
);
STTflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    
    STTmainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
