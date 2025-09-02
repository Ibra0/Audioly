const VoiceOverfileInput = document.getElementById("studioVoiceOverFile");
let VoiceOverfile;

const VoiceOverSubmitButton = document.getElementById("studioVoiceOverUpload");
const VoiceOverMicrophoneButton = document.getElementById("record");
let voiceChangerAudioFilePath = "";

const studioVoiceOverAudioCurrentTime = document.getElementById(
  "studioVoiceOverAudioCurrentTime"
);
const studioVoiceOverAudioDuration = document.getElementById(
  "studioVoiceOverAudioDuration"
);
//input file upload gets the file we want to post:
handleAudioFile = (e) => {
  VoiceOverfile = e.target.files;
  for (let i = 0; i <= VoiceOverfile.length - 1; i++) {
    VoiceOverfile = VoiceOverfile[i];
  }
};
VoiceOverfileInput.addEventListener("change", handleAudioFile);

VoiceOverfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  const formData = new FormData();
  const flagIconButton = document.querySelector(
    "#studioLanguageTextAreaButton"
  );
  var currentSpeakerValue = document.querySelector(
    "#studioSpeakerTextAreaButton"
  );

  let speedRate = "0%";
  console.log("VoiceOverfile: ",VoiceOverfile);
  const normalSpeaker = currentSpeakerValue.innerText;
  console.log(normalSpeaker);
  const Flag = flagIconButton.querySelector("span").classList[1];
  const Language = flagIconButton.innerText;
  let Speaker = "";
  
  if (normalSpeaker == "") {
    Speaker = "default";
  } else if (normalSpeaker.length > 0) {
    Speaker = normalSpeaker;
  }
  formData.append("Language", Language);
  formData.append("Flag", Flag);
  formData.append("Speaker", Speaker);
  formData.append("speedRate", speedRate);
  formData.append("audio", VoiceOverfile);
  const VoiceOverPlayButton = document.querySelector(
    ".voiceover__studioAudioArea__playButton"
  );
  const VoiceOverDownloadButton = document.getElementById(
    "studioVoiceOverDownloadAudio"
  );
  //const VoiceOverSubmitButton = document.getElementById("VoiceOverSubmit");

  fetch(
    "http://127.0.0.1:8000/homepage/voicechanger",
    {
      method: "post",
      body: formData,
    },
    (VoiceOverPlayButton.style.cursor = "not-allowed"),
    VoiceOverSubmitButton.classList.add("voiceover__studioTextArea__textarea__upload__button__loading"),
    (VoiceOverSubmitButton.style.background = "rgb(46, 46, 46)"),
    (VoiceOverSubmitButton.style.cursor = "not-allowed"),
    (VoiceOverDownloadButton.style.cursor = "not-allowed"),
    VoiceOverMicrophoneButton.style.cursor = "not-allowed",
    (VoiceOverDownloadButton.style.color = "gray"),
    (VoiceOverDownloadButton.style.pointerEvents = "none"),
    (VoiceOverSubmitButton.style.pointerEvents = "none"),
    (VoiceOverPlayButton.style.pointerEvents = "none"),
    (VoiceOverMicrophoneButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (VoiceOverfileInput.value = "")
  )
    .then(function (a) {
      VoiceOverPlayButton.style.cursor = "pointer";
      VoiceOverSubmitButton.style.cursor = "pointer";
      VoiceOverDownloadButton.style.cursor = "pointer";
      VoiceOverMicrophoneButton.style.cursor = "pointer";
      VoiceOverPlayButton.style.pointerEvents = "auto";
      VoiceOverSubmitButton.style.pointerEvents = "auto";
      VoiceOverDownloadButton.style.pointerEvents = "auto";
      VoiceOverMicrophoneButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";

      VoiceOverDownloadButton.style.color = "black";
      VoiceOverSubmitButton.classList.remove("voiceover__studioTextArea__textarea__upload__button__loading");
      VoiceOverSubmitButton.style.background = "rgb(0, 0, 0)";
      VoiceOverSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      console.log(json);
      if (json.status === "Faild") {
        alert("please try again");
        return;
      }
      VoiceOveraudioFileWithinPlayButton.autoplay = true;
      VoiceOveraudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      voiceChangerAudioFilePath = json.data.outputFilePath;
      //VoiceOveraudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      VoiceOveraudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${formattedTime}`;

      const VoiceOverprogressBar = document.getElementById(
        "studioVoiceOverprogress-bar"
      );
      const VoiceOverprogressContainer = document.getElementById(
        "studioVoiceOverprogress-container"
      );

      // Update the progress bar
      VoiceOveraudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (VoiceOveraudioFileWithinPlayButton.currentTime /
            VoiceOveraudioFileWithinPlayButton.duration) *
          100;
        VoiceOverprogressBar.style.width = percentage + "%";

        function formatTime(seconds) {
          const minutes = Math.floor(seconds / 60);
          const secs = Math.floor(seconds % 60);
          return `${minutes}:${secs.toString().padStart(2, "0")}`;
        }

        VoiceOveraudioFileWithinPlayButton.addEventListener("timeupdate", () => {
          studioVoiceOverAudioDuration.innerText = formatTime(
            VoiceOveraudioFileWithinPlayButton.duration
          );
          studioVoiceOverAudioCurrentTime.innerText = formatTime(
            VoiceOveraudioFileWithinPlayButton.currentTime
          );
        });
      });

      // Seek audio on clicking the progress bar
      VoiceOverprogressContainer.addEventListener("click", (event) => {
        const containerWidth = VoiceOverprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VoiceOveraudioFileWithinPlayButton.duration;

        VoiceOveraudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
