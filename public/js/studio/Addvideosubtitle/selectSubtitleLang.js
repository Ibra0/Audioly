const videoTranslationflagbuttonSelect = document.querySelectorAll(
  ".addvideosubtitle__speaker__languagesArea__button"
);
const videoTranslationmainFlagButtonSelect = document.querySelector(
  ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioTTSLanguageButton"
);

var currentValueOfSubtitleButton = document.querySelector(
  ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioSubtitleType"
);

videoTranslationflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    if (currentValueOfSubtitleButton.innerText === "Soft Subtitle") {
      if (button.style.background === "rgb(210, 199, 199)") {
        button.style.background = ""; // Reset background
      } else {
        button.style.background = "rgb(210, 199, 199)"; // Highlight background
      }
    } else {
      button.style.background = "";
      videoTranslationmainFlagButtonSelect.innerHTML = button.innerHTML;
    }
  });
});
