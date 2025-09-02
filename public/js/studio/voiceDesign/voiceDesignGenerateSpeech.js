const voiceDesignSubmitButton = document.getElementById(
  "VoiceDesignGenerateButton"
);

const voiceDesignPlayButton = document.querySelector(
  ".voicedesign__studioAudioArea__playButton"
);
const voiceDesigndownloadButton = document.getElementById(
  "studioVoiceDesignDownloadAudio"
);

//var voiceDesignLanguage = "";

const studioVoiceDesignAudioCurrentTime = document.getElementById(
  "studioVoiceDesignAudioCurrentTime"
);
const studioVoiceDesignAudioDuration = document.getElementById(
  "studioVoiceDesignAudioDuration"
);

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
    voiceDesignSubmitButton.classList.add("voicedesign__studioTextArea__generateDownload__button__loading"),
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
    voiceDesignSubmitButton.classList.remove("voicedesign__studioTextArea__generateDownload__button__loading");
    voiceDesignSubmitButton.style.background = "rgb(0, 0, 0)";
    voiceDesignSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
    //console.log(res);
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

    const progressBar = document.getElementById(
      "studioVoiceDesignprogress-bar"
    );
    const progressContainer = document.getElementById(
      "studioVoiceDesignprogress-container"
    );

    // Update the progress bar
    voiceDesignAudioFileWithinPlayButton.addEventListener("timeupdate", () => {
      const percentage =
        (voiceDesignAudioFileWithinPlayButton.currentTime /
          voiceDesignAudioFileWithinPlayButton.duration) *
        100;
      progressBar.style.width = percentage + "%";

      function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, "0")}`;
      }

      voiceDesignAudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        studioVoiceDesignAudioDuration.innerText = formatTime(
          voiceDesignAudioFileWithinPlayButton.duration
        );
        studioVoiceDesignAudioCurrentTime.innerText = formatTime(
          voiceDesignAudioFileWithinPlayButton.currentTime
        );
      });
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

voiceDesignSubmitButton.addEventListener("click", function () {
  const flagIconButton = document.querySelector(
    ".voicedesign__studioAudioArea__playButton"
  );

  var voiceDesignDescription = document.getElementById(
    "inputVoiceDescriptionText"
  ).value;
  if (voiceDesignDescription === "") {
    alert("please enter a description");
    return;
  }
  var voiceDesignTextBoxContent = document.getElementById(
    "TTSStudiovoicedesign"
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
