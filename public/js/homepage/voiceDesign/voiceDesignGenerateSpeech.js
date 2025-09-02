const voiceDesignSubmitButton = document.getElementById("voiceDesignBtn");

const voiceDesignAudioDownloadSVG = document.getElementById(
  "voiceDesignDownloadAudio"
);
const voiceDesignPlayButton = document.querySelector(
  ".features__voiceDesign__featuresPlayButton__buttonArea__playbutton"
);
const voiceDesigndownloadButton = document.getElementById(
  "voiceDesignDownloadAudio"
);

//var voiceDesignLanguage = "";

const voiceDesignSubmitToSpeak = async (
  voiceDesignDescriptionBoxArea,
  voiceDesignTextBoxArea
  //voiceDesignLanguage
) => {
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/voicedesign",
      data: {
        voiceDesignDescriptionBoxArea: voiceDesignDescriptionBoxArea,

        voiceDesignTextBoxArea: voiceDesignTextBoxArea,
        //voiceDesignLanguage: voiceDesignLanguage,
      },
    },
    voiceDesignSubmitButton.classList.add("loading"),
    (voiceDesignSubmitButton.style.background = "rgb(46, 46, 46)"),
    (voiceDesignSubmitButton.style.cursor = "not-allowed"),
    (voiceDesignSubmitButton.style.pointerEvents = "none"),
    (voiceDesigndownloadButton.style.cursor = "not-allowed"),
    (voiceDesigndownloadButton.style.pointerEvents = "none"),
    (voiceDesignPlayButton.style.cursor = "not-allowed"),
    (voiceDesignPlayButton.style.pointerEvents = "none"),
    (voiceDesigndownloadButton.style.color = "gray"),
    (document.body.style.cursor = "not-allowed")
  );

  if (res.status == 201) {
    document.body.style.cursor = "default";
    voiceDesignSubmitButton.style.pointerEvents = "auto";
    voiceDesignSubmitButton.style.cursor = "pointer";
    voiceDesignSubmitButton.classList.remove("loading");
    voiceDesignSubmitButton.style.background = "rgb(0, 0, 0)";
    voiceDesignSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
    console.log(res);
    voiceDesigndownloadButton.style.color = "gray";
    voiceDesigndownloadButton.style.pointerEvents = "auto";
    voiceDesigndownloadButton.style.color = "black";
    voiceDesigndownloadButton.style.cursor = "pointer";
    voiceDesignPlayButton.style.cursor = "pointer";
    voiceDesignPlayButton.style.pointerEvents = "auto";

    const uniqueParam = new Date().getTime();
    voiceDesignAudioFileWithinPlayButton.autoplay = true;
    voiceDesignAudioFileWithinPlayButton.load();
    voiceDesignAudioFileWithinPlayButton.src = `audio/voiceDesign/output.wav?cache_buster=${uniqueParam}`;

    const progressBar = document.getElementById("voiceDesignProgress-bar");
    const progressContainer = document.getElementById(
      "voiceDesignProgress-container"
    );

    // Update the progress bar
    voiceDesignAudioFileWithinPlayButton.addEventListener("timeupdate", () => {
      const percentage =
        (voiceDesignAudioFileWithinPlayButton.currentTime /
          voiceDesignAudioFileWithinPlayButton.duration) *
        100;
      progressBar.style.width = percentage + "%";
    });

    // Seek audio on clicking the progress bar
    progressContainer.addEventListener("click", (event) => {
      const containerWidth = progressContainer.offsetWidth;
      const clickX = event.offsetX;
      const duration = voiceDesignAudioFileWithinPlayButton.duration;

      voiceDesignAudioFileWithinPlayButton.currentTime =
        (clickX / containerWidth) * duration;
    });
  }
};

voiceDesignCurrentValueOfSpeakerButton.forEach((button) => {
  button.addEventListener("click", function () {
    var assignVoiceDesignDescription = document.getElementById(
      "inputVoiceDescriptionText"
    );
    var namesToReplace = [
      "Thomas",
      "Talia",
      "Elisabeth",
      "Jerry",
      //"Mike",
      //"Laura",
      //"Lauren",
      //"Eileen",
      //"Alisa",
      //"Karen",
      //"Barbara",
      //"Carol",
      //"Emily",
      //"Rose",
      //"Will",
      //"Patrick",
      //"Eric",
      //"Rick",
      //"Anna",
      //"Tina",
    ];

    var regex = new RegExp(namesToReplace.join("|"), "g"); // Create regex dynamically

    var newDescriptionValue = assignVoiceDesignDescription.value.replace(
      regex,
      button.innerText
    );

    assignVoiceDesignDescription.value = newDescriptionValue;
  });
});


const currentEmotionButton = document.querySelectorAll(
  ".features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
);

selectEmotionButton.forEach((button) => {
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
voiceDesignSubmitButton.addEventListener("click", function () {
  const flagIconButton = document.querySelector(
    ".features__voiceDesign__flagsbutton"
  );

  var voiceDesignDescription = document.getElementById(
    "inputVoiceDescriptionText"
  ).value;
  if (voiceDesignDescription === "") {
    alert("please enter a description");
    return;
  }
  var voiceDesignTextBoxContent = document.getElementById(
    "voiceDesignInputTextArea"
  ).value;

  //voiceDesignLanguage = flagIconButton.innerText;
  //console.log(voiceDesignLanguage);
  if (voiceDesignTextBoxContent === "") {
    alert("please enter somthing to speech");
    return;
  }

  voiceDesignSubmitToSpeak(
    voiceDesignTextBoxContent,
    voiceDesignDescription
    //voiceDesignLanguage
  );
});
