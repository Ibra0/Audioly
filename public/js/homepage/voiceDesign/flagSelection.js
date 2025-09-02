const voiceDesignflagbuttonSelect = document.querySelectorAll(
  ".features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
);
const voiceDesignmainFlagButtonSelect = document.querySelector(
  ".features__voiceDesign__flagsbutton"
);
voiceDesignflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    voiceDesignmainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
