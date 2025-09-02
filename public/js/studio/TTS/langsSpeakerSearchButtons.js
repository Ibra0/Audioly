var studioTextAreaButton = document.getElementById(
  "studioSpeakerTextAreaButton"
);
var studioLanguageTextAreaButton = document.getElementById(
  "studioLanguageTextAreaButton"
);



document
  .getElementById("TTSStudioLanguageSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase().trim().toString();
    //let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");
    let buttons = document.querySelectorAll(
      ".texttospeech__speaker__languagesArea__button"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase().trim().toString();

      //button.style.display = text.includes(searchValue) ? "flex" : "none";
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });

document
  .getElementById("TTSStudiovoiceSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase().trim().toString();
    //let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");
    let buttons = document.querySelectorAll(
      ".texttospeech__speaker__speakerArea__button"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase().trim().toString();

      //button.style.display = text.includes(searchValue) ? "flex" : "none";
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });
