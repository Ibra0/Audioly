document.querySelectorAll(".studio-tooltip-container").forEach((element) => {
  element.addEventListener("mouseenter", function () {
    //const tooltip = document.createElement("div");
    //tooltip.className = "tooltip";
    //tooltip.innerText = this.getAttribute("data-tooltip");
    //document.body.appendChild(tooltip);

    //const rect = this.getBoundingClientRect();
    //tooltip.style.left = `${rect.left + rect.width / 2}px`;
    //tooltip.style.top = `${rect.top - tooltip.offsetHeight}px`;

    this.addEventListener("mouseleave", () => {
      //tooltip.remove();
      STTTextField.style.background = "rgb(239, 239, 239)";
      STTTextField.style.transform = "scale(1.05)"; // Corrected scale property
      STTTextField.style.transition = "transform 0.3s ease-in-out"; // Applied transition to transform
      //STTTextField.style.padding = "1rem";
      //STTTextField.style.width = "5rem";
      //STTTextField.style.height = "5rem";
      //STTTextField.style.borderRadius = "50%";
    });
  });
});

const SpeechToTextField = document.querySelector(
  ".speechtotext__container__TextArea__textbox"
);

const STTTextField = document.getElementById("studioSTTTextField");

STTTextField.addEventListener("click", function () {
  SpeechToTextField.select();
  navigator.clipboard.writeText(SpeechToTextField.value);
  STTTextField.style.background = "gray";
  this.addEventListener("mouseleave", () => {
    STTTextField.style.background = "rgb(239, 239, 239)";
    //STTTextField.style.transform = "scale(1.05)"; // Corrected scale property
    //STTTextField.style.transition = "transform 0.3s ease-in-out"; // Applied transition to transform
    //STTTextField.style.padding = "1rem";
    //STTTextField.style.width = "5rem";
    //STTTextField.style.height = "5rem";
    //STTTextField.style.borderRadius = "50%";
  });
});
