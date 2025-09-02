const submitButton = document.getElementById("TTSGenerateButton");
const studioTTSAudioCurrentTime = document.getElementById(
  "studioTTSAudioCurrentTime"
);
const studioTTSAudioDuration = document.getElementById(
  "studioTTSAudioDuration"
);

var Language = "";
const submitToSpeak = async (
  TTSBoxArea,
  Language,
  Flag,
  Speaker,
  speedRate
) => {
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/inputbox",
      data: {
        TTSBoxArea: TTSBoxArea,
        Language: Language,
        Flag: Flag,
        Speaker: Speaker,
        speedRate: speedRate,
      },
    },
    submitButton.classList.add("texttospeech__studioTextArea__generateDownload__button__loading"),
    (studioTTSAISVG.style.cursor = "not-allowed"),
    (playbuttonsvg.style.cursor = "not-allowed"),
    (studioTTSDownloadAudio.style.cursor = "not-allowed"),
    (aiButton.style.cursor = "not-allowed"),
    (submitButton.style.background = "rgb(46, 46, 46)"),
    (submitButton.style.cursor = "not-allowed"),
    (playbuttonsvg.style.pointerEvents = "none"),
    (studioTTSDownloadAudio.style.pointerEvents = "none"),
    (submitButton.style.pointerEvents = "none"),
    (aiButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (studioTTSDownloadAudio.style.color = "gray")
  );

  if (res.status == 201 && res.statusText == "Created") {
    submitButton.classList.remove(
      "texttospeech__studioTextArea__generateDownload__button__loading"
    );
    studioTTSAISVG.style.cursor = "pointer";
    playbuttonsvg.style.cursor = "pointer";
    studioTTSDownloadAudio.style.cursor = "pointer";
    aiButton.style.cursor = "pointer";
    submitButton.style.background = "rgb(0, 0, 0)";
    submitButton.style = ":hover {background rgb(46, 46, 46)}";
    submitButton.style.cursor = "pointer";
    playbuttonsvg.style.pointerEvents = "auto";
    studioTTSDownloadAudio.style.pointerEvents = "auto";
    submitButton.style.pointerEvents = "auto";
    aiButton.style.pointerEvents = "auto";
    document.body.style.cursor = "default";
    studioTTSDownloadAudio.style.color = "black";
    const uniqueParam = new Date().getTime();
    audioFileWithinPlayButton.autoplay = true;
    audioFileWithinPlayButton.load();
    audioFileWithinPlayButton.src = `audio/TTS/output.wav?cache_buster=${uniqueParam}`;

    const progressBar = document.getElementById("studioTTSprogress-bar");
    const progressContainer = document.getElementById(
      "studioTTSprogress-container"
    );

    // Update the progress bar
    audioFileWithinPlayButton.addEventListener("timeupdate", () => {
      const percentage =
        (audioFileWithinPlayButton.currentTime /
          audioFileWithinPlayButton.duration) *
        100;
      progressBar.style.width = percentage + "%";

      function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, "0")}`;
      }

      audioFileWithinPlayButton.addEventListener("timeupdate", () => {
        studioTTSAudioDuration.innerText = formatTime(
          audioFileWithinPlayButton.duration
        );
        studioTTSAudioCurrentTime.innerText = formatTime(
          audioFileWithinPlayButton.currentTime
        );
      });
    });

    // Seek audio on clicking the progress bar
    progressContainer.addEventListener("click", (event) => {
      const containerWidth = progressContainer.offsetWidth;
      const clickX = event.offsetX;
      const duration = audioFileWithinPlayButton.duration;

      audioFileWithinPlayButton.currentTime =
        (clickX / containerWidth) * duration;
    });
  }
};

submitButton.addEventListener("click", function () {
  var TextBoxContent = document.getElementById("TTSStudiotexttospeech").value;
  if (TextBoxContent == "") {
    alert("please enter somthing to speech");
    return;
  }
  const flagIconButton = document.querySelector(
    "#studioLanguageTextAreaButton"
  );
  var currentSpeakerValue = document.querySelector(
    "#studioSpeakerTextAreaButton"
  );
  //var speed = document
  //  .querySelector(".wrapper__speedsButton")
  //  .innerText.replace(" x", "");

  let speedRate = "0%";
  //if (speed === "speed") {
  //  speedRate = "0%";
  //} else if (speed === "set") {
  //  speedRate = "0%";
  //} else {
  //  speedRate = speed;
  //}

  const normalSpeaker = currentSpeakerValue.innerText;

  const Flag = flagIconButton.querySelector("span").classList[1];
  Language = flagIconButton.innerText;
  let speaker = "";

  if (normalSpeaker == "") {
    speaker = "default";
  } else if (normalSpeaker.length > 0) {
    speaker = normalSpeaker;
  }
  submitToSpeak(TextBoxContent, Language, Flag, speaker, speedRate);
});
