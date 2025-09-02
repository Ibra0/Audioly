const form = document.querySelector("form");
const fileInput = document.getElementById("file");
let file;
var srtFilePath = "";
var vttFilePath = "";
var jsonFilePath = "";
var tsvFilePath = "";
var txtFilePath = "";
var updatedPaths = "";
const AudioSubmitButton = document.getElementById("STTSubmit");
const translateButton = document.getElementById("translate");
const MicrophoneButton = document.getElementById("record");
const subtitleDownloadSVG = document.querySelectorAll(
  ".features__SpeechToTextWhiteArea__downloadbutton__button__svg"
);

const srtButton = document.getElementById("SttSrtDownloadButton");
const vttButton = document.getElementById("SttVTTDownloadButton");
const jsonButton = document.getElementById("SttJsonDownloadButton");
const tsvButton = document.getElementById("SttTSVDownloadButton");
const txtButton = document.getElementById("SttTXTDownloadButton");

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
    ".features__SpeechToTextWhiteArea__featuresPlayButton__buttonArea__playbutton"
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
    AudioSubmitButton.classList.add("loading"),
    (AudioSubmitButton.style.background = "rgb(46, 46, 46)"),
    subtitleDownloadSVG.forEach((button) => {
      button.style.color = "gray";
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
        AudioSubmitButton.classList.remove("loading");
      AudioSubmitButton.style.background = "rgb(0, 0, 0)";
      AudioSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      //subtitleDownloadSVG.style.color = "black";
      subtitleDownloadSVG.forEach((button) => {
        button.style.color = "black";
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
      console.log("Success:", json);
      var SpeechToTextBoxContent = document.getElementById("SpeechToTextArea");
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
      console.log(json.data.audiopath);
      STTaudioFileWithinPlayButton.src = `${json.data.audiopath.toString()}?cache_buster=${uniqueParam}`;

      const progressBar = document.getElementById("STTprogress-bar");
      const progressContainer = document.getElementById(
        "STTprogress-container"
      );

      // Update the progress bar
      STTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (STTaudioFileWithinPlayButton.currentTime /
            STTaudioFileWithinPlayButton.duration) *
          100;
        progressBar.style.width = percentage + "%";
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
