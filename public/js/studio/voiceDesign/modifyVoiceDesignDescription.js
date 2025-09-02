voiceDesignCurrentValueOfSpeakerButton.forEach((button) => {
  button.addEventListener("click", function () {
    var assignVoiceDesignDescription = document.getElementById(
      "inputVoiceDescriptionText"
    );
    var namesToReplace = ["Thomas", "Talia", "Elisabeth", "Jerry"];

    var regex = new RegExp(namesToReplace.join("|"), "g"); // Create regex dynamically

    var newDescriptionValue = assignVoiceDesignDescription.value.replace(
      regex,
      button.innerText
    );

    assignVoiceDesignDescription.value = newDescriptionValue;
  });
});

const currentEmotionButton = document.querySelectorAll(
  ".voicedesign__speaker__emotionsArea__button"
);

selectbutton.forEach((button) => {
  button.addEventListener("click", function () {
    var assignVoiceDesignDescription = document.getElementById(
      "inputVoiceDescriptionText"
    );
    var emotionsToReplace = [
      "happy",
      "confused",
      "default",
      "laughing",
      "sad",
      "whisper",
    ];

    var emotionRegex = new RegExp(emotionsToReplace.join("|"), "g"); // Create regex dynamically

    var emotionValue = assignVoiceDesignDescription.value.replace(
      emotionRegex,
      button.innerText
    );

    assignVoiceDesignDescription.value = emotionValue;
  });
});
