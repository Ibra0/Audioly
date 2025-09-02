let vchunks = [];
let vrecorder = "";
let vblob = null;
const vrecordButton = document.getElementById("record");
const vpauseButton = document.getElementById("pause");
const vstopButton = document.getElementById("stop");
const recordedVTsubmitButton = document.getElementById(
  "studioAddVideoSubtitleUpload"
);
const recordDownloadVideo = document.getElementById(
  "studioAddVideoSubtitleDownloadAudio"
);
const uploadVideo = async (audioBlob) => {
  var langList = [];
  const formData = new FormData();
  formData.append("video", audioBlob, "recorded-video.mp4"); // Add the audio file
  const VTPlayButton = document.querySelector(
    ".addvideosubtitle__studioAudioArea__playButton"
  );
  var currentValueOfSubtitleButton = document.querySelector(
    ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioSubtitleType"
  );
  var FlagLanguage = document.querySelector(
    ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioTTSLanguageButton"
  );

  //if (currentValueOfSubtitleButton.innerText === "Hard subtitle") {
  var currentLanguage = document.querySelector(
    ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioTTSLanguageButton"
  );
  const Language = currentLanguage.innerText.trim();
  console.log(Language);
  formData.append("Language", Language);

  if (FlagLanguage.innerText === "") {
    alert("please choose subtitle Language");
    location.reload();
    return;
  }
  if (currentValueOfSubtitleButton.innerText === "Hard Subtitle") {
    formData.append("subType", "Hard");
  } else {
    formData.append("subType", "Soft");
  }

  await fetch(
    "http://127.0.0.1:8000/homepage/VT",
    {
      method: "POST",
      body: formData,
    },

    (VTPlayButton.style.cursor = "not-allowed"),
    (VTPlayButton.style.pointerEvents = "none"),
    recordedVTsubmitButton.classList.add(
      "addvideosubtitle__studioVideoArea__voiceClonningAudio__button__loading"
    ),
    (recordedVTsubmitButton.style.background = "rgb(46, 46, 46)"),
    (recordedVTsubmitButton.style.cursor = "not-allowed"),
    (recordedVTsubmitButton.style.pointerEvents = "none"),
    (recordDownloadVideo.style.cursor = "not-allowed"),
    (vrecordButton.style.cursor = "not-allowed"),
    (vrecordButton.style.pointerEvents = "none"),
    (recordDownloadVideo.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (recordDownloadVideo.style.color = "gray")
  )
    .then(function (a) {
      VTPlayButton.style.cursor = "pointer";
      VTPlayButton.style.pointerEvents = "auto";
      recordedVTsubmitButton.style.cursor = "pointer";
      vrecordButton.style.cursor = "pointer";
      recordedVTsubmitButton.style.pointerEvents = "auto";
      recordDownloadVideo.style.cursor = "pointer";
      recordDownloadVideo.style.pointerEvents = "auto";
      recordDownloadVideo.style.color = "black";
      recordedVTsubmitButton.classList.remove(
        "addvideosubtitle__studioVideoArea__voiceClonningAudio__button__loading"
      );
      recordedVTsubmitButton.style.background = "rgb(0, 0, 0)";
      recordedVTsubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      document.body.style.cursor = "default";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      const uniqueParam = new Date().getTime();
      VTaudioFileWithinPlayButton.autoplay = true;
      VTaudioFileWithinPlayButton.load();
      VTaudioFileWithinPlayButton.src = `${json.data.videopath}?cache_buster=${uniqueParam}`;
      videopath = `${json.data.videopath}?cache_buster=${uniqueParam}`;

      const progressBar = document.getElementById(
        "studioAddVideoSubtitleprogress-bar"
      );
      const progressContainer = document.getElementById(
        "studioAddVideoSubtitleprogress-container"
      );

      // Update the progress bar
      VTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (VTaudioFileWithinPlayButton.currentTime /
            VTaudioFileWithinPlayButton.duration) *
          100;
        progressBar.style.width = percentage + "%";
        progressBar.style.transition = "transform 0.5s ease-in-out";
        function formatTime(seconds) {
          const minutes = Math.floor(seconds / 60);
          const secs = Math.floor(seconds % 60);
          return `${minutes}:${secs.toString().padStart(2, "0")}`;
        }
        VTaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
          studioSTTAudioDuration.innerText = formatTime(
            VTaudioFileWithinPlayButton.duration
          );
          studioSTTAudioCurrentTime.innerText = formatTime(
            VTaudioFileWithinPlayButton.currentTime
          );
        });
      });

      // Seek audio on clicking the progress bar
      progressContainer.addEventListener("click", (event) => {
        const containerWidth = progressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VTaudioFileWithinPlayButton.duration;

        VTaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
};

vrecordButton.addEventListener("click", function () {
  if (vrecorder === "") {
    startVRecording();
    vrecordButton.style.display = "none";
    vpauseButton.style.display = "flex";
    vstopButton.style.display = "flex";
  }
  if (vrecorder.state === "inactive") {
    startVRecording();
    vrecordButton.style.display = "none";
    vpauseButton.style.display = "flex";
    vstopButton.style.display = "flex";
  }

  if (vrecorder.state === "paused") {
    vrecorder.resume();
    vrecordButton.style.display = "none";
    vpauseButton.style.display = "flex";
    vstopButton.style.display = "flex";
  }
});

vpauseButton.addEventListener("click", function () {
  vrecordButton.style.display = "flex";
  vpauseButton.style.display = "none";
  vstopButton.style.display = "flex";
  if (vrecorder.state === "recording") {
    vrecorder.pause();
  }
});

vstopButton.addEventListener("click", function () {
  stopVRecording();
  vrecordButton.style.display = "flex";
  vpauseButton.style.display = "none";
  vstopButton.style.display = "none";
});

async function startVRecording() {
  const videoStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
    video: true,
  });
  vrecorder = new MediaRecorder(videoStream, { mimeType: "video/mp4" });
  console.log(vrecorder);
  vrecorder.start();
  vrecorder.addEventListener("dataavailable", function (event) {
    saveVAsFile(event.data);
  });
}

function saveRecording(vblob) {
  stopVRecording();
  vrecorder.stop();
}

function pauseRecording() {
  if (vrecorder.state === "recording") {
    vrecorder.pause();
  } else if (vrecorder.state === "paused") {
    vrecorder.resume();
  }
}

function stopVRecording() {
  try {
    vrecorder.stop();
  } catch (err) {
    alert("please make sure that your camera is functional");
    location.reload();
    return;
  }
}

function saveVAsFile(vblob) {
  const url = URL.createObjectURL(vblob);
  //addEntry(url);
  uploadVideo(vblob);
}
