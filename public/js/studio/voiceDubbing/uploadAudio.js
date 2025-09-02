const voiceDubbingfileInput = document.getElementById("studiovoicedubbingFile");
let voiceDubbingfile;

const voiceDubbingSubmitButton = document.getElementById(
  "studiovoicedubbingUpload"
);
const voiceDubbingMicrophoneButton = document.getElementById("record");
let voiceDubbingAudioFilePath = "";
//input file upload gets the file we want to post:

const studiovoicedubbingAudioCurrentTime = document.getElementById(
  "studiovoicedubbingAudioCurrentTime"
);
const studiovoicedubbingAudioDuration = document.getElementById(
  "studiovoicedubbingAudioDuration"
);
handleAudioFile = (e) => {
  voiceDubbingfile = e.target.files;
  for (let i = 0; i <= voiceDubbingfile.length - 1; i++) {
    voiceDubbingfile = voiceDubbingfile[i];
  }
};
voiceDubbingfileInput.addEventListener("change", handleAudioFile);

voiceDubbingfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  const formData = new FormData();
  const flagIconButton = document.querySelector(
    ".voicedubbing__studioTextArea__studioTTSLanguageButton"
  );
  var currentSpeakerValue = document.querySelector(
    ".voicedubbing__studioTextArea__studioTTSpeakerButton"
  );

  const normalSpeaker = currentSpeakerValue.innerText;

  const Flag = flagIconButton.querySelector("span").classList[1];
  const Language = flagIconButton.innerText;
  let speedRate = "0%";
  let Speaker = "";

  if (normalSpeaker == "") {
    Speaker = "default";
  } else if (normalSpeaker.length > 0) {
    Speaker = normalSpeaker;
  }
  formData.append("Language", Language);
  formData.append("Flag", Flag);
  formData.append("speedRate", speedRate);
  formData.append("Speaker", Speaker);

  formData.append("audio", voiceDubbingfile);
  const voiceDubbingPlayButton = document.querySelector(
    ".voicedubbing__studioAudioArea__playButton"
  );
  const voiceDubbingDownloadButton = document.getElementById(
    "studiovoicedubbingDownloadAudio"
  );
  //const voiceDubbingSubmitButton = document.getElementById("voiceDubbingSubmit");

  fetch(
    "http://127.0.0.1:8000/homepage/voiceDubbing",
    {
      method: "post",
      body: formData,
    },
    (voiceDubbingPlayButton.style.cursor = "not-allowed"),
    voiceDubbingSubmitButton.classList.add(
      "voicedubbing__studioTextArea__textarea__upload__button__loading"
    ),
    (voiceDubbingSubmitButton.style.background = "rgb(46, 46, 46)"),
    (voiceDubbingSubmitButton.style.cursor = "not-allowed"),
    (voiceDubbingDownloadButton.style.cursor = "not-allowed"),
    (voiceDubbingDownloadButton.style.color = "gray"),
    (voiceDubbingDownloadButton.style.pointerEvents = "none"),
    (voiceDubbingSubmitButton.style.pointerEvents = "none"),
    (voiceDubbingPlayButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed")
  )
    .then(function (a) {
      voiceDubbingPlayButton.style.cursor = "pointer";
      voiceDubbingSubmitButton.style.cursor = "pointer";
      voiceDubbingDownloadButton.style.cursor = "pointer";
      voiceDubbingPlayButton.style.pointerEvents = "auto";
      voiceDubbingSubmitButton.style.pointerEvents = "auto";
      voiceDubbingDownloadButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      voiceDubbingfileInput.value = "";
      voiceDubbingDownloadButton.style.color = "black";
      voiceDubbingSubmitButton.classList.remove(
        "voicedubbing__studioTextArea__textarea__upload__button__loading"
      );
      voiceDubbingSubmitButton.style.background = "rgb(0, 0, 0)";
      voiceDubbingSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      VoiceDubbingaudioFileWithinPlayButton.autoplay = true;
      VoiceDubbingaudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      voiceDubbingAudioFilePath = json.data.outputFilePath;
      //voiceDubbingaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      VoiceDubbingaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${formattedTime}`;

      const voiceDubbingprogressBar = document.getElementById(
        "studiovoicedubbingprogress-bar"
      );
      const voiceDubbingprogressContainer = document.getElementById(
        "studiovoicedubbingprogress-container"
      );

      // Update the progress bar
      VoiceDubbingaudioFileWithinPlayButton.addEventListener(
        "timeupdate",
        () => {
          const percentage =
            (VoiceDubbingaudioFileWithinPlayButton.currentTime /
              VoiceDubbingaudioFileWithinPlayButton.duration) *
            100;
          voiceDubbingprogressBar.style.width = percentage + "%";

          function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${minutes}:${secs.toString().padStart(2, "0")}`;
          }

          VoiceDubbingaudioFileWithinPlayButton.addEventListener(
            "timeupdate",
            () => {
              studiovoicedubbingAudioDuration.innerText = formatTime(
                VoiceDubbingaudioFileWithinPlayButton.duration
              );
              studiovoicedubbingAudioCurrentTime.innerText = formatTime(
                VoiceDubbingaudioFileWithinPlayButton.currentTime
              );
            }
          );
        }
      );

      // Seek audio on clicking the progress bar
      voiceDubbingprogressContainer.addEventListener("click", (event) => {
        const containerWidth = voiceDubbingprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VoiceDubbingaudioFileWithinPlayButton.duration;

        VoiceDubbingaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
