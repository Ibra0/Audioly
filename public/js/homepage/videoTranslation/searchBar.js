document
  .getElementById("VTlanguageSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase();
    let buttons = document.querySelectorAll(
      ".features__videoTranslationWhiteArea__featuresLanguageButton__languageArea__languageButton"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase();
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });
