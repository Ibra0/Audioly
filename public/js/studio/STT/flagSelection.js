const STTflagbuttonSelect = document.querySelectorAll(
  ".speechtotext__container__third_row__featuresLanguageButton__languageArea__languageButton"
);
const STTmainFlagButtonSelect = document.querySelector(
  ".speechtotext__container__third_row__flagsbutton"
);
STTflagbuttonSelect.forEach((button) => {
  button.addEventListener("click", function () {
    
    STTmainFlagButtonSelect.innerHTML = button.innerHTML;
  });
});
