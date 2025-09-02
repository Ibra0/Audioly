const videoTranslationflagbuttonSelect = document.querySelectorAll(
  ".features__videoTranslationWhiteArea__featuresLanguageButton__languageArea__languageButton"
);
const videoTranslationmainFlagButtonSelect = document.querySelector(
  ".features__videoTranslationWhiteArea__flagsbutton"
);

videoTranslationflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    if (currentValueOfSubtitleButton.innerText === "Soft subtitle") {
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

