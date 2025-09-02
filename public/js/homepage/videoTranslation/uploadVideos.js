const VTform = document.getElementById("VTform");
const VTfileInput = document.getElementById("VTfile");
let VTfile;
var videopath = "";
const downloadVideo = document.getElementById("VTdownload");
const VTsubmitButton = document.getElementById("VideoSubmit");
const progressContainer = document.getElementById("VTprogress-container");
const recordVideo = document.getElementById("recordVideo");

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
    ".features__videoTranslationWhiteArea__featuresLanguageButton__languageArea__languageButton"
  );
  var currentValueOfSubtitleButton = document.querySelector(
    ".features__videoTranslationWhiteArea__subtitlesButton"
  );
  var FlagLanguage = document.querySelector(
    ".features__videoTranslationWhiteArea__flagsbutton"
  );
  if (currentValueOfSubtitleButton.innerText === "Hard subtitle") {
    var currentLanguage = document.querySelector(
      ".features__videoTranslationWhiteArea__flagsbutton"
    );
    const Language = currentLanguage.innerText.trim();
    console.log(Language);
    formData.append("Language", Language);
    formData.append("subType", "Hard");
    if (FlagLanguage.innerText === "") {
      alert("please choose subtitle Language");
      location.reload();
      return;
    }
  } else if (currentValueOfSubtitleButton.innerText === "Soft subtitle") {
    videoTranslationflagbuttonSelect.forEach((button) => {
      if (button.style.background === "rgb(210, 199, 199)") {
        var temp = [button.innerText.trim()];
        langList = langList.concat(temp);
      }
    });
    if (langList.length === 0) {
      alert("please choose subtitle languages");
      location.reload();
      return;
    }
    formData.append("Language", langList);
    formData.append("subType", "Soft");
  } else {
    alert("please choose subtitle type");
    location.reload();
    return;
  }

  formData.append("video", VTfile);

  fetch(
    "http://127.0.0.1:8000/homepage/VT",
    {
      method: "post",
      body: formData,
    },
    (VTPlayButton.style.cursor = "not-allowed"),
    VTsubmitButton.classList.add("loading"),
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
        VTsubmitButton.classList.remove("loading");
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

      const progressBar = document.getElementById("VTprogress-bar");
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
