const submitButton = document.getElementById("btn");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("decrease");
const btn = document.getElementById("btn");
const audioDownloadSVG = document.getElementById("TTSDownloadAudio");
const playButton = document.querySelector(
  ".features__TextToSpeechWhiteArea__featuresPlayButton__buttonArea__playbutton"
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

    (playButton.style.cursor = "not-allowed"),
    (audioDownloadSVG.style.cursor = "not-allowed"),
    (aiButton.style.cursor = "not-allowed"),
    (speedButton.style.cursor = "not-allowed"),
    (increaseButton.style.cursor = "not-allowed"),
    (decreaseButton.style.cursor = "not-allowed"),
    btn.classList.add("loading"),
    (btn.style.background = "rgb(46, 46, 46)"),
    (btn.style.cursor = "not-allowed"),
    (playButton.style.pointerEvents = "none"),
    (audioDownloadSVG.style.pointerEvents = "none"),
    (btn.style.pointerEvents = "none"),
    (aiButton.style.pointerEvents = "none"),
    (speedButton.style.pointerEvents = "none"),
    (decreaseButton.style.pointerEvents = "none"),
    (increaseButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (audioDownloadSVG.style.color = "gray")
  );

  if (res.data.status == "Failed") {
    audioFileWithinPlayButton.src = "";
    playButton.style.cursor = "pointer";
    aiButton.style.cursor = "pointer";
    speedButton.style.cursor = "pointer";
    increaseButton.style.cursor = "pointer";
    decreaseButton.style.cursor = "pointer";
    document.body.style.cursor = "default";
    playButton.style.pointerEvents = "auto";
    audioDownloadSVG.style.pointerEvents = "auto";
    btn.style.pointerEvents = "auto";
    aiButton.style.pointerEvents = "auto";
    speedButton.style.pointerEvents = "auto";
    increaseButton.style.pointerEvents = "auto";
    decreaseButton.style.pointerEvents = "auto";
    audioDownloadSVG.style.color = "black";
    audioDownloadSVG.style.cursor = "pointer";
    btn.style.cursor = "pointer";
    btn.classList.remove("loading");
    btn.style.background = "rgb(0, 0, 0)";
    btn.style = ":hover {background rgb(46, 46, 46)}";
    alert("please type something to speech it");
  }
  if (res.status == 201 && res.statusText == "Created") {
    const uniqueParam = new Date().getTime();
    audioFileWithinPlayButton.autoplay = true;
    audioFileWithinPlayButton.load();
    audioFileWithinPlayButton.src = `audio/TTS/output.wav?cache_buster=${uniqueParam}`;
    playButton.style.cursor = "pointer";
    aiButton.style.cursor = "pointer";
    speedButton.style.cursor = "pointer";
    increaseButton.style.cursor = "pointer";
    decreaseButton.style.cursor = "pointer";
    document.body.style.cursor = "default";
    playButton.style.pointerEvents = "auto";
    audioDownloadSVG.style.pointerEvents = "auto";
    btn.style.pointerEvents = "auto";
    aiButton.style.pointerEvents = "auto";
    speedButton.style.pointerEvents = "auto";
    increaseButton.style.pointerEvents = "auto";
    decreaseButton.style.pointerEvents = "auto";
    audioDownloadSVG.style.color = "black";
    audioDownloadSVG.style.cursor = "pointer";
    btn.style.cursor = "pointer";
    btn.classList.remove("loading");
    btn.style.background = "rgb(0, 0, 0)";
    btn.style = ":hover {background rgb(46, 46, 46)}";

    const progressBar = document.getElementById("progress-bar");
    const progressContainer = document.getElementById("progress-container");

    // Update the progress bar
    audioFileWithinPlayButton.addEventListener("timeupdate", () => {
      const percentage =
        (audioFileWithinPlayButton.currentTime /
          audioFileWithinPlayButton.duration) *
        100;
      progressBar.style.width = percentage + "%";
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
  var TextBoxContent = document.getElementById("inputTextArea").value;
  if (TextBoxContent == "") {
    alert("please enter somthing to speech");
    return;
  }
  const flagIconButton = document.querySelector(
    ".features__TextToSpeechWhiteArea__flagsbutton"
  );
  var currentSpeakerValue = document.querySelector(
    ".features__TextToSpeechWhiteArea__speakersbutton"
  );
  var speed = document
    .querySelector(".wrapper__speedsButton")
    .innerText.replace(" x", "");

  let speedRate = "";
  if (speed === "speed") {
    speedRate = "0%";
  } else if (speed === "set") {
    speedRate = "0%";
  } else {
    speedRate = speed;
  }

  const normalSpeaker = currentSpeakerValue.innerText;
  
  console.log(flagIconButton);

  const Flag = flagIconButton.querySelector("img").classList[1];
  Language = flagIconButton.innerText;
  let speaker = "";

  if (normalSpeaker == "") {
    speaker = "default";
  } else if (normalSpeaker.length > 0) {
    speaker = normalSpeaker;
  }
  submitToSpeak(TextBoxContent, Language, Flag, speaker, speedRate);
});
