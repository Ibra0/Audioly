const studioVideoSubtitleType = document.getElementById(
  "studioAddVideoSubtitleType"
);

var currentValueOfSubtitleButton = document.querySelector(
  ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioSubtitleType"
);

studioVideoSubtitleType.innerHTML = `


          
            <button
                class="addvideosubtitle__speaker__subtitleType__button"
              >
                <div
                  class="addvideosubtitle__speaker__subtitleType__button__text"
                >
                  Soft Subtitle
                </div>
              </button>

              <button
                class="addvideosubtitle__speaker__subtitleType__button"
              >
                <div
                  class="addvideosubtitle__speaker__subtitleType__button__text"
                >
                  Hard Subtitle
                </div>
              </button>
`;

//const studioSubtitleTypeVideoAreaButton = document.getElementById(
//  "studioSubtitleTypeVideoAreaButton"
//);
//
//var addvideosubtitle__speaker__languagesArea__button = document.querySelectorAll(
//  ".addvideosubtitle__speaker__subtitleType__button"
//);
//
//addvideosubtitle__speaker__languagesArea__button.forEach((button) => {
//  button.addEventListener("click", function () {
//    studioSubtitleTypeVideoAreaButton.innerHTML = button.innerHTML;
//  });
//});

const subtitlesButton = document.querySelectorAll(
  ".addvideosubtitle__speaker__subtitleType__button"
);

subtitlesButton.forEach((button) => {
  button.addEventListener("click", function () {
    const videoTranslationmainFlagButtonSelect = document.querySelector(
      ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioTTSLanguageButton"
    );
    const videoTranslationflagbuttonSelect = document.querySelectorAll(
      ".addvideosubtitle__speaker__languagesArea__button"
    );
    console.log(currentValueOfSubtitleButton.innerText);
    currentValueOfSubtitleButton.innerHTML = button.innerHTML;
    
    //if (currentValueOfSubtitleButton.innerText === "Soft Subtitle") {
    //  videoTranslationmainFlagButtonSelect.innerHTML = `
    //    <div
    //     class="addvideosubtitle__speaker__languagesArea__button__text"
    //   >
    //      Languages
    //   </div>        
    //    `;
    //} else {
    //  videoTranslationmainFlagButtonSelect.innerHTML = `<span class="fi-button fi-us"></span>`;
    //  videoTranslationflagbuttonSelect.forEach((button) => {
    //    button.style.background = "";
    //  });
    //}
  });
});