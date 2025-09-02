const subtitleType = document.querySelectorAll(
  ".features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea"
);

var currentValueOfSubtitleButton = document.querySelector(
  ".features__videoTranslationWhiteArea__subtitlesButton"
);

subtitleType.forEach((button) => {
  button.innerHTML = `
                      <button
                      class="features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea__subtitleButton"
                      >
                      <div
                        class="features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea__subtitleButton__text"
                      >
                        Hard subtitle
                      </div>
                      </button>
                      <button
                      class="features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea__subtitleButton"
                      >
                      <div
                        class="features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea__subtitleButton__text"
                      >
                        Soft subtitle
                      </div>
                      </button>
                      `;
});

const subtitlesButton = document.querySelectorAll(
  ".features__videoTranslationWhiteArea__featuresSubtitleButton__subtitleArea__subtitleButton"
);

subtitlesButton.forEach((button) => {
  button.addEventListener("click", function () {
    const videoTranslationmainFlagButtonSelect = document.querySelector(
      ".features__videoTranslationWhiteArea__flagsbutton"
    );
    const videoTranslationflagbuttonSelect = document.querySelectorAll(
      ".features__videoTranslationWhiteArea__featuresLanguageButton__languageArea__languageButton"
    );
    console.log(currentValueOfSubtitleButton.innerText);
    currentValueOfSubtitleButton.innerHTML = button.innerHTML;
    
    if (currentValueOfSubtitleButton.innerText === "Soft subtitle") {
      videoTranslationmainFlagButtonSelect.innerHTML = `
        <div
         class="features__videoTranslationWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
       >
          Languages
       </div>        
        `;
    } else {
      videoTranslationmainFlagButtonSelect.innerHTML = `<span class="fi-button fi-us"></span>`;
      videoTranslationflagbuttonSelect.forEach((button) => {
        button.style.background = "";
      });
    }
  });
});
