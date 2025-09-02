document
  .getElementById("voiceOverStudioLanguageSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase().trim().toString();
    //let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");
    let buttons = document.querySelectorAll(
      ".voiceover__speaker__languagesArea__button"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase().trim().toString();

      //button.style.display = text.includes(searchValue) ? "flex" : "none";
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });

document
  .getElementById("voiceoverStudiovoiceSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase().trim().toString();
    //let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");
    let buttons = document.querySelectorAll(
      ".voiceover__speaker__speakerArea__button"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase().trim().toString();

      //button.style.display = text.includes(searchValue) ? "flex" : "none";
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });
