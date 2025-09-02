const form = document.querySelector("form");
const fileInput = document.getElementById("studioSTTFile");
let file;
var srtFilePath = "";
var vttFilePath = "";
var jsonFilePath = "";
var tsvFilePath = "";
var txtFilePath = "";
var updatedPaths = "";
const AudioSubmitButton = document.getElementById("studioSTTUpload");
const translateButton = document.getElementById("studioSTTtranslate");
const MicrophoneButton = document.getElementById("record");
const subtitleDownloadSVG = document.querySelectorAll(
  ".speechtotext__container__downloadsubtitles__button__svg__color"
);

const srtButton = document.getElementById("SttSrtDownloadButton");
const vttButton = document.getElementById("SttVTTDownloadButton");
const jsonButton = document.getElementById("SttJsonDownloadButton");
const tsvButton = document.getElementById("SttTSVDownloadButton");
const txtButton = document.getElementById("SttTXTDownloadButton");

const studioSTTAudioCurrentTime = document.getElementById(
  "studioSTTAudioCurrentTime"
);
const studioSTTAudioDuration = document.getElementById(
  "studioSTTAudioDuration"
);

//input file upload gets the file we want to post:
handleAudioFile = (e) => {
  file = e.target.files;
  for (let i = 0; i <= file.length - 1; i++) {
    file = file[i];
  }
};
fileInput.addEventListener("change", handleAudioFile);

fileInput.addEventListener("change", function (e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append("audio", file);
  //submit_upload_request(formData);
  const STTPlayButton = document.querySelector(
    ".speechtotext__container__third_row__playDownloadArea__playButton"
  );
  fetch(
    "http://127.0.0.1:8000/homepage/STT",
    {
      method: "post",
      body: formData,
    },
    (srtButton.style.cursor = "not-allowed"),
    (vttButton.style.cursor = "not-allowed"),
    (jsonButton.style.cursor = "not-allowed"),
    (tsvButton.style.cursor = "not-allowed"),
    (txtButton.style.cursor = "not-allowed"),
    (STTPlayButton.style.cursor = "not-allowed"),
    (document.body.style.cursor = "not-allowed"),
    (AudioSubmitButton.style.cursor = "not-allowed"),
    (translateButton.style.cursor = "not-allowed"),
    (MicrophoneButton.style.cursor = "not-allowed"),
    AudioSubmitButton.classList.add("speechtotext__container__upload__button__loading"),
    (AudioSubmitButton.style.background = "rgb(46, 46, 46)"),
    subtitleDownloadSVG.forEach((button) => {
      button.style.stroke = "rgb(165, 164, 164);";
    }),
    (AudioSubmitButton.style.pointerEvents = "none"),
    (STTPlayButton.style.pointerEvents = "none"),
    (srtButton.style.pointerEvents = "none"),
    (vttButton.style.pointerEvents = "none"),
    (jsonButton.style.pointerEvents = "none"),
    (tsvButton.style.pointerEvents = "none"),
    (txtButton.style.pointerEvents = "none"),
    (translateButton.style.pointerEvents = "none"),
    (MicrophoneButton.style.pointerEvents = "none")
  )
    .then(function (a) {
      document.body.style.cursor = "default";
      srtButton.style.cursor = "pointer";
      vttButton.style.cursor = "pointer";
      jsonButton.style.cursor = "pointer";
      tsvButton.style.cursor = "pointer";
      txtButton.style.cursor = "pointer";
      STTPlayButton.style.cursor = "pointer";
      AudioSubmitButton.style.cursor = "pointer";
      translateButton.style.cursor = "pointer";
      MicrophoneButton.style.cursor = "pointer";
      fileInput.value = ""; // Clear the file input after submission
      subtitleDownloadSVG.forEach((button) => {
        button.style.cursor = "pointer";
      }),
        AudioSubmitButton.classList.remove("speechtotext__container__upload__button__loading");
      AudioSubmitButton.style.background = "rgb(0, 0, 0)";
      AudioSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      //subtitleDownloadSVG.style.color = "black";
      subtitleDownloadSVG.forEach((button) => {
        button.style.stroke = "black";
      }),
        (srtButton.style.pointerEvents = "auto");
      vttButton.style.pointerEvents = "auto";
      jsonButton.style.pointerEvents = "auto";
      tsvButton.style.pointerEvents = "auto";
      txtButton.style.pointerEvents = "auto";
      AudioSubmitButton.style.pointerEvents = "auto";
      STTPlayButton.style.pointerEvents = "auto";
      translateButton.style.pointerEvents = "auto";
      MicrophoneButton.style.pointerEvents = "auto";

      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
     
      var SpeechToTextBoxContent = document.getElementById("studioSTTText");
      SpeechToTextBoxContent.value = json.data.data;
      STTcharCount(SpeechToTextBoxContent);

      function replaceFileExtension(filePath, newExtension) {
        return filePath.replace(/\.[^/.]+$/, `.${newExtension}`);
      }

      // Example usage:
      let filePath = `${json.data.audiopath}`;
      let formats = ["srt", "vtt", "json", "tsv", "txt"];

      updatedPaths = formats.map((format) =>
        replaceFileExtension(filePath, format)
      );

      const uniqueParam = new Date().getTime();

      //srtFilePath = `audio/text/${updatedPaths[0].match(/[^\\/]+$/)[0]}?cache_buster=${uniqueParam}`;
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

      srtFilePath = `audio/STT/text/${updatedPaths[0].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      vttFilePath = `audio/STT/text/${updatedPaths[1].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      jsonFilePath = `audio/STT/text/${updatedPaths[2].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      tsvFilePath = `audio/STT/text/${updatedPaths[3].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      txtFilePath = `audio/STT/text/${updatedPaths[4].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      STTaudioFileWithinPlayButton.autoplay = true;
      STTaudioFileWithinPlayButton.load();
      STTaudioFileWithinPlayButton.src = `${json.data.audiopath}?cache_buster=${uniqueParam}`;

      const progressBar = document.getElementById("studioSTTprogress-bar");
      const progressContainer = document.getElementById(
        "studioSTTprogress-container"
      );

      // Update the progress bar
      STTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (STTaudioFileWithinPlayButton.currentTime /
            STTaudioFileWithinPlayButton.duration) *
          100;
        progressBar.style.width = percentage + "%";
        function formatTime(seconds) {
          const minutes = Math.floor(seconds / 60);
          const secs = Math.floor(seconds % 60);
          return `${minutes}:${secs.toString().padStart(2, "0")}`;
        }
        STTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
          studioSTTAudioDuration.innerText = formatTime(
            STTaudioFileWithinPlayButton.duration
          );
          studioSTTAudioCurrentTime.innerText = formatTime(
            STTaudioFileWithinPlayButton.currentTime
          );
        });
      });

      // Seek audio on clicking the progress bar
      progressContainer.addEventListener("click", (event) => {
        const containerWidth = progressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = STTaudioFileWithinPlayButton.duration;

        STTaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
