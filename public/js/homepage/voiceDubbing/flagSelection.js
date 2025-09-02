const voiceDubbingflagbuttonSelect = document.querySelectorAll(
  ".features__voiceDubbing__featuresLanguageButton__languageArea__languageButton"
);
const voiceDubbingmainFlagButtonSelect = document.querySelector(
  ".features__voiceDubbing__flagsbutton"
);
voiceDubbingflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    voiceDubbingmainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
