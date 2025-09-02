document
  .getElementById("voiceDubbinglanguageSearch")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase();
    let buttons = document.querySelectorAll(
      ".features__voiceDubbing__featuresLanguageButton__languageArea__languageButton"
    );

    buttons.forEach((button) => {
      let text = button.textContent.toLowerCase();
      button.style.display = text.includes(searchValue) ? "flex" : "none";
    });
  });
