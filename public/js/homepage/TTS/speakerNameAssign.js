const currentValueOfSpeakerButton = document.querySelectorAll(
  ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
);
const currentValueOfFlagButton = document.querySelectorAll(
  ".features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
);
var mainSpeaker = document.querySelector(
  ".features__TextToSpeechWhiteArea__speakersbutton"
);
var currentPublicFigValue = document.querySelector(
  ".features__TextToSpeechWhiteArea__publicFiguresSpeakersbutton"
);
var FlagsButton = document.querySelector(
  ".features__TextToSpeechWhiteArea__flagsbutton"
);

FlagsButton.addEventListener("click", function () {
  // currentPublicFigValue.innerHTML = `
  //
  //         <img
  //           class="features__TextToSpeechWhiteArea__publicFiguresSpeakersbutton__img"
  //           src="img/users/publicFigures/mask.jpg"
  //           alt=""
  //         />
  //         <ion-icon
  //           class="features__TextToSpeechWhiteArea__button__downarrow"
  //           name="chevron-down-outline"
  //         ></ion-icon>
  //      `;
  //
  mainSpeaker.innerHTML = `
           <img
            class="features__TextToSpeechWhiteArea__speakersbutton__img"
            src="img/users/alien/alien-f-12.jpg"
            alt=""
          />
  `;
});

mainSpeaker.addEventListener("click", function () {
  //currentPublicFigValue.innerHTML = `
  //
  //        <img
  //          class="features__TextToSpeechWhiteArea__publicFiguresSpeakersbutton__img"
  //          src="img/users/publicFigures/mask.jpg"
  //          alt=""
  //        />
  //        <ion-icon
  //          class="features__TextToSpeechWhiteArea__button__downarrow"
  //          name="chevron-down-outline"
  //        ></ion-icon>
  //     `;
  currentValueOfSpeakerButton.forEach((button) => {
    button.addEventListener("click", function () {
      mainSpeaker.innerHTML = button.innerHTML;
    });
  });
});

currentValueOfFlagButton.forEach((button) => {
  button.addEventListener("click", function () {
    const flagIcon = button.querySelector(".fi").classList[1];

    if (flagIcon == "fi-us" && button.innerText == "English") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gb" && button.innerText == "English (UK)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-au" &&
      button.innerText == "English (Australia)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "English (Canada)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "English (Canada)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "English (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hk" &&
      button.innerText == "English (Hong Kong)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ie" && button.innerText == "English (Ireland)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ke" && button.innerText == "English (Kenya)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-nz" &&
      button.innerText == "English (New Zealand)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ng" && button.innerText == "English (Nigeria)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ph" &&
      button.innerText == "English (Philippines)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sg" &&
      button.innerText == "English (Singapore)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-tz" &&
      button.innerText == "English (Tanzania)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-za" &&
      button.innerText == "English (South Africa)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-eg" && button.innerText == "Arabic (Egypt)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sa" &&
      button.innerText == "Arabic (Saudi Arabia)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ae" && button.innerText == "Arabic (UAE)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bh" && button.innerText == "Arabic (Bahrain)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-dz" && button.innerText == "Arabic (Algeria)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-iq" && button.innerText == "Arabic (Iraq)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-jo" && button.innerText == "Arabic (Jordan)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kw" && button.innerText == "Arabic (Kuwait)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ae" && button.innerText == "Arabic (UAE)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-lb" && button.innerText == "Arabic (Lebanon)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ly" && button.innerText == "Arabic (Libya)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ma" && button.innerText == "Arabic (Morocco)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-om" && button.innerText == "Arabic (Oman)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-qa" && button.innerText == "Arabic (Qatar)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sy" && button.innerText == "Arabic (Syria)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tn" && button.innerText == "Arabic (Tunisia)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ye" && button.innerText == "Arabic (Yemen)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-za" && button.innerText == "Afrikaans") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-al" && button.innerText == "Albanian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-et" && button.innerText == "Amharic") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-cn" &&
      button.innerText == "Chinese (Simplified)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hk" &&
      button.innerText == "Chinese (Cantonese)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tw" && button.innerText == "Chinese (Taiwan)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cn" && button.innerText == "Mandarin") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cz" && button.innerText == "Czech") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-nl" && button.innerText == "Dutch") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-fr" && button.innerText == "French") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-de" && button.innerText == "German") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-at" && button.innerText == "German (Austria)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ch" &&
      button.innerText == "German (Switzerland)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gr" && button.innerText == "Greek") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-be" && button.innerText == "Dutch (Belgium)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "French (Canada)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-be" && button.innerText == "French (Belgium)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ch" &&
      button.innerText == "French (Switzerland)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Hindi") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-hu" && button.innerText == "Hungarian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-it" && button.innerText == "Italian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-jp" && button.innerText == "Japanese") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kr" && button.innerText == "Korean") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pl" && button.innerText == "Polish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pt" && button.innerText == "Portuguese") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-br" &&
      button.innerText == "Portuguese (Brazil)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ru" && button.innerText == "Russian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ro" && button.innerText == "Romanian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es" && button.innerText == "Spanish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tr" && button.innerText == "Turkish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-az" && button.innerText == "Azerbaijani") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ba" && button.innerText == "Bosnian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bg" && button.innerText == "Bulgarian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mm" && button.innerText == "Burmese (Myanmar)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es-ct" && button.innerText == "Catalan") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pk" && button.innerText == "Urdu (Pakistan)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Urdu (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Assamese (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Bengali (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-bd" &&
      button.innerText == "Bengali (Bangladesh)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Bodo (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-in" &&
      button.innerText == "Chhattisgarhi (India)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-za" && button.innerText == "Zulu") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gb-wls" && button.innerText == "Welsh") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-dk" && button.innerText == "Danish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Dogri (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Gujarati (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Kannada (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Kashmiri (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Malayalam (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Manipuri (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Marathi (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Nepali (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Odia (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Punjabi (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Sanskrit (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Sindhi (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Telugu (India)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Tamil") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-lk" && button.innerText == "Tamil") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sg" && button.innerText == "Tamil") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-my" && button.innerText == "Tamil") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ke" && button.innerText == "Swahili (Kenya)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-tz" &&
      button.innerText == "Swahili (Tanzania)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-th" && button.innerText == "Thai (Thailand)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ua" && button.innerText == "Ukrainian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-hr" && button.innerText == "Croatian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ar" &&
      button.innerText == "Spanish (Argentina)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bo" && button.innerText == "Spanish (Bolivia)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cl" && button.innerText == "Spanish (Chile)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-co" &&
      button.innerText == "Spanish (Colombia)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-cr" &&
      button.innerText == "Spanish (Costa Rica)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cu" && button.innerText == "Spanish (Cuba)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-do" &&
      button.innerText == "Spanish (Dominican Republic)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ec" && button.innerText == "Spanish (Ecuador)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-gq" &&
      button.innerText == "Spanish (Equatorial Guinea)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-gt" &&
      button.innerText == "Spanish (Guatemala)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kh" && button.innerText == "Khmer (Cambodia)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mx" && button.innerText == "Spanish (Mexico)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pa" && button.innerText == "Spanish (Panama)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ni" &&
      button.innerText == "Spanish (Nicaragua)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sv" &&
      button.innerText == "Spanish (El Salvador)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hn" &&
      button.innerText == "Spanish (Honduras)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-py" &&
      button.innerText == "Spanish (Paraguay)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pe" && button.innerText == "Spanish (Peru)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-pr" &&
      button.innerText == "Spanish (Puerto Rico)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-uy" && button.innerText == "Spanish (Uruguay)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ve" &&
      button.innerText == "Spanish (Venezuela)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-us" && button.innerText == "Spanish (US)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-is" && button.innerText == "Icelandic") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-vn" && button.innerText == "Vietnamese") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ee" && button.innerText == "Estonian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ir" && button.innerText == "Persian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-fi" && button.innerText == "Finnish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ph" && button.innerText == "Filipino") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ie" && button.innerText == "Irish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es" && button.innerText == "Galician (Spain)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-us" && button.innerText == "Hebrew (US)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-id" && button.innerText == "Indonesian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-id" && button.innerText == "Javanese") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ge" && button.innerText == "Georgian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-kz" &&
      button.innerText == "Kazakh (Kazakhstan)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sg" && button.innerText == "Tamil") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-uz" && button.innerText == "Uzbek") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-af" &&
      button.innerText == "Pashto (Afghanistan)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-lk" &&
      button.innerText == "Sinhala (Sri Lanka)"
    ) {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-so" && button.innerText == "Somali") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sl" && button.innerText == "Slovenian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-rs" && button.innerText == "Serbian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-se" && button.innerText == "Swedish") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-la" && button.innerText == "Lao") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mk" && button.innerText == "Macedonian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    } 
    else if (flagIcon == "fi-mn" && button.innerText == "Mongolian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-no" && button.innerText == "Norwegian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }else if (flagIcon == "fi-sk" && button.innerText == "Slovak") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-np" && button.innerText == "Nepali (Nepal)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-mn" && button.innerText == "Mongolian (Mongolia)") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-mt" && button.innerText == "Maltese") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-my" && button.innerText == "Malay") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-lt" && button.innerText == "Lithuanian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-lv" && button.innerText == "Latvian") {
      const currentSpeakerValue = document.querySelectorAll(
        ".features__TextToSpeechWhiteArea__featuresSpeakersButton__speakersArea__speakersButton"
      );

      currentSpeakerValue.forEach((button) => {
        button.addEventListener("click", function () {
          mainSpeaker.innerHTML = button.innerHTML;
        });
      });
    }
  });
});
