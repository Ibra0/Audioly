var voiceDesignCurrentValueOfSpeakerButton = document.querySelectorAll(
  ".features__voiceDesign__featuresSpeakersButton__speakersArea__speakersButton"
);

var voiceDesignMainSpeaker = document.querySelector(
  ".features__voiceDesign__speakersbutton"
);


voiceDesignMainSpeaker.addEventListener("click", function () {

  voiceDesignCurrentValueOfSpeakerButton.forEach((button) => {
    button.addEventListener("click", function () {
      voiceDesignMainSpeaker.innerHTML = button.innerHTML;
    });
  });
});
