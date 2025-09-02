const studioSpeakermain = document.getElementById(
  "studioSpeakerTextAreaButton"
);

const studioTTSCurrentValueLang = document.querySelectorAll(
  ".voicedubbing__speaker__languagesArea__button"
);

var voicedubbing__speaker__speakerArea__button = document.querySelectorAll(
  ".voicedubbing__speaker__speakerArea__button"
);

var studioTextAreaButton = document.getElementById(
  "studioSpeakerTextAreaButton"
);

voicedubbing__speaker__speakerArea__button.forEach((button) => {
  button.addEventListener("click", function () {
    studioTextAreaButton.innerHTML = button.innerHTML;
  });
});

studioTTSCurrentValueLang.forEach((button) => {
  button.addEventListener("click", function () {
    const flagIcon = button.querySelector(".fi").classList[1];

    if (flagIcon == "fi-us" && button.innerText == "English") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gb" && button.innerText == "English (UK)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-au" &&
      button.innerText == "English (Australia)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "English (Canada)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "English (Canada)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "English (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hk" &&
      button.innerText == "English (Hong Kong)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ie" && button.innerText == "English (Ireland)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ke" && button.innerText == "English (Kenya)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-nz" &&
      button.innerText == "English (New Zealand)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ng" && button.innerText == "English (Nigeria)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ph" &&
      button.innerText == "English (Philippines)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sg" &&
      button.innerText == "English (Singapore)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-tz" &&
      button.innerText == "English (Tanzania)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-za" &&
      button.innerText == "English (South Africa)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-eg" && button.innerText == "Arabic (Egypt)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sa" &&
      button.innerText == "Arabic (Saudi Arabia)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ae" && button.innerText == "Arabic (UAE)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bh" && button.innerText == "Arabic (Bahrain)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-dz" && button.innerText == "Arabic (Algeria)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-iq" && button.innerText == "Arabic (Iraq)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-jo" && button.innerText == "Arabic (Jordan)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kw" && button.innerText == "Arabic (Kuwait)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ae" && button.innerText == "Arabic (UAE)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-lb" && button.innerText == "Arabic (Lebanon)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ly" && button.innerText == "Arabic (Libya)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ma" && button.innerText == "Arabic (Morocco)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-om" && button.innerText == "Arabic (Oman)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-qa" && button.innerText == "Arabic (Qatar)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sy" && button.innerText == "Arabic (Syria)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tn" && button.innerText == "Arabic (Tunisia)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ye" && button.innerText == "Arabic (Yemen)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-za" && button.innerText == "Afrikaans") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-al" && button.innerText == "Albanian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-et" && button.innerText == "Amharic") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-cn" &&
      button.innerText == "Chinese (Simplified)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hk" &&
      button.innerText == "Chinese (Cantonese)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tw" && button.innerText == "Chinese (Taiwan)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cn" && button.innerText == "Mandarin") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cz" && button.innerText == "Czech") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-nl" && button.innerText == "Dutch") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-fr" && button.innerText == "French") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-de" && button.innerText == "German") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-at" && button.innerText == "German (Austria)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ch" &&
      button.innerText == "German (Switzerland)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gr" && button.innerText == "Greek") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-be" && button.innerText == "Dutch (Belgium)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ca" && button.innerText == "French (Canada)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-be" && button.innerText == "French (Belgium)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ch" &&
      button.innerText == "French (Switzerland)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Hindi") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-hu" && button.innerText == "Hungarian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-it" && button.innerText == "Italian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-jp" && button.innerText == "Japanese") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kr" && button.innerText == "Korean") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pl" && button.innerText == "Polish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pt" && button.innerText == "Portuguese") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-br" &&
      button.innerText == "Portuguese (Brazil)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ru" && button.innerText == "Russian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ro" && button.innerText == "Romanian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es" && button.innerText == "Spanish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-tr" && button.innerText == "Turkish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-az" && button.innerText == "Azerbaijani") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ba" && button.innerText == "Bosnian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bg" && button.innerText == "Bulgarian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mm" && button.innerText == "Burmese (Myanmar)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es-ct" && button.innerText == "Catalan") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pk" && button.innerText == "Urdu (Pakistan)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Urdu (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Assamese (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Bengali (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-bd" &&
      button.innerText == "Bengali (Bangladesh)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Bodo (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-in" &&
      button.innerText == "Chhattisgarhi (India)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-za" && button.innerText == "Zulu") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-gb-wls" && button.innerText == "Welsh") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-dk" && button.innerText == "Danish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Dogri (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Gujarati (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Kannada (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Kashmiri (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Malayalam (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Manipuri (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Marathi (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Nepali (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Odia (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Punjabi (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Sanskrit (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Sindhi (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Telugu (India)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-in" && button.innerText == "Tamil") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-lk" && button.innerText == "Tamil") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sg" && button.innerText == "Tamil") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-my" && button.innerText == "Tamil") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ke" && button.innerText == "Swahili (Kenya)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-tz" &&
      button.innerText == "Swahili (Tanzania)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-th" && button.innerText == "Thai (Thailand)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ua" && button.innerText == "Ukrainian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-hr" && button.innerText == "Croatian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ar" &&
      button.innerText == "Spanish (Argentina)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-bo" && button.innerText == "Spanish (Bolivia)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cl" && button.innerText == "Spanish (Chile)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-co" &&
      button.innerText == "Spanish (Colombia)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-cr" &&
      button.innerText == "Spanish (Costa Rica)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-cu" && button.innerText == "Spanish (Cuba)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-do" &&
      button.innerText == "Spanish (Dominican Republic)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ec" && button.innerText == "Spanish (Ecuador)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-gq" &&
      button.innerText == "Spanish (Equatorial Guinea)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-gt" &&
      button.innerText == "Spanish (Guatemala)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-kh" && button.innerText == "Khmer (Cambodia)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mx" && button.innerText == "Spanish (Mexico)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pa" && button.innerText == "Spanish (Panama)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ni" &&
      button.innerText == "Spanish (Nicaragua)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-sv" &&
      button.innerText == "Spanish (El Salvador)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-hn" &&
      button.innerText == "Spanish (Honduras)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-py" &&
      button.innerText == "Spanish (Paraguay)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-pe" && button.innerText == "Spanish (Peru)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-pr" &&
      button.innerText == "Spanish (Puerto Rico)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-uy" && button.innerText == "Spanish (Uruguay)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-ve" &&
      button.innerText == "Spanish (Venezuela)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-us" && button.innerText == "Spanish (US)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-is" && button.innerText == "Icelandic") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-vn" && button.innerText == "Vietnamese") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ee" && button.innerText == "Estonian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ir" && button.innerText == "Persian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-fi" && button.innerText == "Finnish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ph" && button.innerText == "Filipino") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ie" && button.innerText == "Irish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-es" && button.innerText == "Galician (Spain)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-us" && button.innerText == "Hebrew (US)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-id" && button.innerText == "Indonesian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-id" && button.innerText == "Javanese") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-ge" && button.innerText == "Georgian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-kz" &&
      button.innerText == "Kazakh (Kazakhstan)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }  else if (flagIcon == "fi-uz" && button.innerText == "Uzbek") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-af" &&
      button.innerText == "Pashto (Afghanistan)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (
      flagIcon == "fi-lk" &&
      button.innerText == "Sinhala (Sri Lanka)"
    ) {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-so" && button.innerText == "Somali") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-sl" && button.innerText == "Slovenian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-rs" && button.innerText == "Serbian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-se" && button.innerText == "Swedish") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-la" && button.innerText == "Lao") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mk" && button.innerText == "Macedonian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-mn" && button.innerText == "Mongolian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    } else if (flagIcon == "fi-no" && button.innerText == "Norwegian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }else if (flagIcon == "fi-sk" && button.innerText == "Slovak") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-np" && button.innerText == "Nepali (Nepal)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-mn" && button.innerText == "Mongolian (Mongolia)") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-mt" && button.innerText == "Maltese") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-my" && button.innerText == "Malay") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-lt" && button.innerText == "Lithuanian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
    else if (flagIcon == "fi-lv" && button.innerText == "Latvian") {
      const studioTTSCurrentValueLang = document.querySelectorAll(
        ".voicedubbing__speaker__speakerArea__button"
      );

      studioTTSCurrentValueLang.forEach((button) => {
        button.addEventListener("click", function () {
          studioSpeakermain.innerHTML = button.innerHTML;
        });
      });
    }
  });
});
