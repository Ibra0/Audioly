let chunks = [];
let recorder = "";
let blob = null;

const recordButton = document.getElementById("record");
const pauseButton = document.getElementById("pause");
const stopButton = document.getElementById("stop");
const recordedAudioSubmitButton = document.getElementById("studioSTTUpload");

const uploadAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file

  const STTPlayButton = document.querySelector(
    ".speechtotext__container__third_row__playDownloadArea__playButton"
  );
  await fetch(
    "http://127.0.0.1:8000/homepage/STT",
    {
      method: "POST",
      body: formData,
    },

    recordedAudioSubmitButton.classList.add(
      "speechtotext__container__upload__button__loading"
    ),
    (recordedAudioSubmitButton.style.background = "rgb(46, 46, 46)"),
    (recordedAudioSubmitButton.style.cursor = "not-allowed"),
    (recordButton.style.cursor = "not-allowed"),
    (srtButton.style.cursor = "not-allowed"),
    (vttButton.style.cursor = "not-allowed"),
    (jsonButton.style.cursor = "not-allowed"),
    (tsvButton.style.cursor = "not-allowed"),
    (txtButton.style.cursor = "not-allowed"),
    (STTPlayButton.style.cursor = "not-allowed"),
    (document.body.style.cursor = "not-allowed"),
    (translateButton.style.cursor = "not-allowed"),
    (MicrophoneButton.style.cursor = "not-allowed"),

    subtitleDownloadSVG.forEach((button) => {
      button.style.stroke = "rgb(165, 164, 164);";
    }),
    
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
      recordButton.style.cursor = "pointer";
      
      recordedAudioSubmitButton.style.cursor = "pointer";
      recordedAudioSubmitButton.classList.remove(
        "speechtotext__container__upload__button__loading"
      );
      recordedAudioSubmitButton.style.background = "rgb(0, 0, 0)";
      recordedAudioSubmitButton.style = ":hover {background rgb(46, 46, 46)}";

      document.body.style.cursor = "default";
      srtButton.style.cursor = "pointer";
      vttButton.style.cursor = "pointer";
      jsonButton.style.cursor = "pointer";
      tsvButton.style.cursor = "pointer";
      txtButton.style.cursor = "pointer";
      STTPlayButton.style.cursor = "pointer";
      translateButton.style.cursor = "pointer";
      MicrophoneButton.style.cursor = "pointer";

      subtitleDownloadSVG.forEach((button) => {
        button.style.cursor = "pointer";
      });
   
      subtitleDownloadSVG.forEach((button) => {
        button.style.stroke = "black";
      });
      srtButton.style.pointerEvents = "auto";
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

      const uniqueParam = new Date().getTime();
      STTaudioFileWithinPlayButton.autoplay = true;
      STTaudioFileWithinPlayButton.load();
      STTaudioFileWithinPlayButton.src = `${json.data.audiopath}?cache_buster=${uniqueParam}`;

      function replaceFileExtension(filePath, newExtension) {
        return filePath.replace(/\.[^/.]+$/, `.${newExtension}`);
      }

      // Example usage:
      let filePath = `${json.data.audiopath}`;
      let formats = ["srt", "vtt", "json", "tsv", "txt"];

      let updatedPaths = formats.map((format) =>
        replaceFileExtension(filePath, format)
      );
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

      srtFilePath = `audio/text/${updatedPaths[0].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      vttFilePath = `audio/text/${updatedPaths[1].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      jsonFilePath = `audio/text/${updatedPaths[2].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      tsvFilePath = `audio/text/${updatedPaths[3].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
      txtFilePath = `audio/text/${updatedPaths[4].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;

      const STTprogressBar = document.getElementById("studioSTTprogress-bar");
      const STTprogressContainer = document.getElementById(
        "studioSTTprogress-container"
      );

      // Update the progress bar
      STTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (STTaudioFileWithinPlayButton.currentTime /
            STTaudioFileWithinPlayButton.duration) *
          100;
        STTprogressBar.style.width = percentage + "%";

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
      STTprogressContainer.addEventListener("click", (event) => {
        const containerWidth = STTprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = STTaudioFileWithinPlayButton.duration;

        STTaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
};

recordButton.addEventListener("click", function () {
  if (recorder === "") {
    startRecording();
    recordButton.style.display = "none";
    pauseButton.style.display = "flex";
    stopButton.style.display = "flex";
  }
  if (recorder.state === "inactive") {
    startRecording();
    recordButton.style.display = "none";
    pauseButton.style.display = "flex";
    stopButton.style.display = "flex";
  }

  if (recorder.state === "paused") {
    recorder.resume();
    recordButton.style.display = "none";
    pauseButton.style.display = "flex";
    stopButton.style.display = "flex";
  }
});

pauseButton.addEventListener("click", function () {
  recordButton.style.display = "flex";
  pauseButton.style.display = "none";
  stopButton.style.display = "flex";
  if (recorder.state === "recording") {
    recorder.pause();
  }
});

stopButton.addEventListener("click", function () {
  stopRecording();
  recordButton.style.display = "flex";
  pauseButton.style.display = "none";
  stopButton.style.display = "none";
});

async function startRecording() {
  const audioStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
  recorder = new MediaRecorder(audioStream);
  recorder.start();
  recorder.addEventListener("dataavailable", function (event) {
    saveAsFile(event.data);
  });
}

function saveRecording(blob) {
  stopRecording();
  recorder.stop();
}

function pauseRecording() {
  if (recorder.state === "recording") {
    recorder.pause();
  } else if (recorder.state === "paused") {
    recorder.resume();
  }
}

function stopRecording() {
  recorder.stop();
}

function saveAsFile(blob) {
  const url = URL.createObjectURL(blob);
  //addEntry(url);
  uploadAudio(blob);
}


