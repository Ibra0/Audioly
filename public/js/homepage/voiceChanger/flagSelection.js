const VchangerflagbuttonSelect = document.querySelectorAll(
  ".features__voiceChanger__featuresLanguageButton__languageArea__languageButton"
);
const VchangermainFlagButtonSelect = document.querySelector(
  ".features__voiceChanger__flagsbutton"
);
VchangerflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    VchangermainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
