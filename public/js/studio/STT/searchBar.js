document
  .getElementById("STTlanguageSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase();
    let buttons = document.querySelectorAll(
      ".speechtotext__container__third_row__featuresLanguageButton__languageArea__languageButton"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase();
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });
