const VTform = document.getElementById("VTform");
const VTfileInput = document.getElementById("studioAddVideoSubtitleFile");
let VTfile;
var videopath = "";
const downloadVideo = document.getElementById(
  "studioAddVideoSubtitleDownloadAudio"
);
const VTsubmitButton = document.getElementById("studioAddVideoSubtitleUpload");
const progressContainer = document.getElementById(
  "studioAddVideoSubtitleprogress-container"
);
const recordVideo = document.getElementById("record");

const studioSTTAudioCurrentTime = document.getElementById(
  "studioAddVideoSubtitleAudioCurrentTime"
);
const studioSTTAudioDuration = document.getElementById(
  "studioAddVideoSubtitleAudioDuration"
);

handleAudioFile = (e) => {
  VTfile = e.target.files;
  for (let i = 0; i <= VTfile.length - 1; i++) {
    VTfile = VTfile[i];
  }
};

VTfileInput.addEventListener("change", handleAudioFile);

VTfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  var langList = [];

  const formData = new FormData();

  const VTPlayButton = document.getElementById("VideoPlayButton");
  const videoTranslationflagbuttonSelect = document.querySelectorAll(
    ".addvideosubtitle__speaker__languagesArea__button"
  );
  var currentValueOfSubtitleButton = document.querySelector(
    ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioSubtitleType"
  );
  var FlagLanguage = document.querySelector(
    ".addvideosubtitle__studioVideoArea__languageAndVoiceCloning__studioTTSLanguageButton"
  );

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

  formData.append("video", VTfile);

  fetch(
    "http://127.0.0.1:8000/homepage/VT",
    {
      method: "post",
      body: formData,
    },
    (VTPlayButton.style.cursor = "not-allowed"),
    VTsubmitButton.classList.add(
      "addvideosubtitle__studioVideoArea__voiceClonningAudio__button__loading"
    ),
    (VTsubmitButton.style.background = "rgb(46, 46, 46)"),
    (VTsubmitButton.style.cursor = "not-allowed"),
    (downloadVideo.style.cursor = "not-allowed"),
    (progressContainer.style.cursor = "not-allowed"),
    (recordVideo.style.cursor = "not-allowed"),
    (downloadVideo.style.color = "gray"),
    (downloadVideo.style.pointerEvents = "none"),
    (VTsubmitButton.style.pointerEvents = "none"),
    (VTPlayButton.style.pointerEvents = "none"),
    (progressContainer.style.pointerEvents = "none"),
    (recordVideo.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (VTfileInput.value = "")
  )
    .then(function (a) {
      VTPlayButton.style.cursor = "pointer";
      VTsubmitButton.style.cursor = "pointer";
      downloadVideo.style.cursor = "pointer";
      progressContainer.style.cursor = "pointer";
      recordVideo.style.cursor = "pointer";
      VTPlayButton.style.pointerEvents = "auto";
      VTsubmitButton.style.pointerEvents = "auto";
      downloadVideo.style.pointerEvents = "auto";
      progressContainer.style.pointerEvents = "auto";
      recordVideo.style.pointerEvents = "auto";
      document.body.style.cursor = "default";

      (downloadVideo.style.color = "black"),
        VTsubmitButton.classList.remove(
          "addvideosubtitle__studioVideoArea__voiceClonningAudio__button__loading"
        );
      VTsubmitButton.style.background = "rgb(0, 0, 0)";
      VTsubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      console.log(json.data.videopath);
      videopath = json.data.videopath;
      const uniqueParam = new Date().getTime();
      VTaudioFileWithinPlayButton.autoplay = true;
      VTaudioFileWithinPlayButton.load();
      VTaudioFileWithinPlayButton.src = `${json.data.videopath}?cache_buster=${uniqueParam}`;

      const progressBar = document.getElementById(
        "studioAddVideoSubtitleprogress-bar"
      );
      videoTranslationflagbuttonSelect.forEach((button) => {
        button.style.background = ""; // Reset background
      });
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
});
