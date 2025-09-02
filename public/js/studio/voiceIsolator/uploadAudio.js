const VCfileInput = document.getElementById("studioVoiceIsolatorFile");
let VCfile;

const VCSubmitButton = document.getElementById("studioVoiceIsolatorUpload");
const VCMicrophoneButton = document.getElementById("record");
let VCaudioFilePath = "";
//input file upload gets the file we want to post:
handleAudioFile = (e) => {
  VCfile = e.target.files;
  for (let i = 0; i <= VCfile.length - 1; i++) {
    VCfile = VCfile[i];
  }
};

const studioVoiceIsolatorAudioCurrentTime = document.getElementById(
  "studioVoiceIsolatorAudioCurrentTime"
);

const studioVoiceIsolatorAudioDuration = document.getElementById(
  "studioVoiceIsolatorAudioDuration"
);

VCfileInput.addEventListener("change", handleAudioFile);

VCfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  const formData = new FormData();
  formData.append("audio", VCfile);

  const VCPlayButton = document.querySelector(
    ".voiceisolator__container__third_row__playDownloadArea__playButton"
  );
  const VCDownloadButton = document.getElementById(
    "studioVoiceIsolatorDownloadAudio"
  );

  fetch(
    "http://127.0.0.1:8000/homepage/VC",
    {
      method: "post",
      body: formData,
    },
    (VCPlayButton.style.cursor = "not-allowed"),
    VCSubmitButton.classList.add("loading"),
    (VCSubmitButton.style.background = "rgb(46, 46, 46)"),
    (VCSubmitButton.style.cursor = "not-allowed"),
    (VCDownloadButton.style.cursor = "not-allowed"),
    (VCDownloadButton.style.color = "gray"),
    (VCDownloadButton.style.pointerEvents = "none"),
    (VCSubmitButton.style.pointerEvents = "none"),
    (VCPlayButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed")
  )
    .then(function (a) {
      VCPlayButton.style.cursor = "pointer";
      VCSubmitButton.style.cursor = "pointer";
      VCDownloadButton.style.cursor = "pointer";
      VCPlayButton.style.pointerEvents = "auto";
      VCSubmitButton.style.pointerEvents = "auto";
      VCDownloadButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      VCfileInput.value = "";
      VCDownloadButton.style.color = "black";
      VCSubmitButton.classList.remove("loading");
      VCSubmitButton.style.background = "rgb(0, 0, 0)";
      VCSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      VCaudioFileWithinPlayButton.autoplay = true;
      VCaudioFileWithinPlayButton.load();
      VCaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      VCaudioFilePath = json.data.outputFilePath;
      const VCprogressBar = document.getElementById(
        "studioVoiceIsolatorprogress-bar"
      );
      const VCprogressContainer = document.getElementById(
        "studioVoiceIsolatorprogress-container"
      );

      // Update the progress bar
      VCaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (VCaudioFileWithinPlayButton.currentTime /
            VCaudioFileWithinPlayButton.duration) *
          100;
        VCprogressBar.style.width = percentage + "%";

        function formatTime(seconds) {
          const minutes = Math.floor(seconds / 60);
          const secs = Math.floor(seconds % 60);
          return `${minutes}:${secs.toString().padStart(2, "0")}`;
        }

        VCaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
          studioVoiceIsolatorAudioDuration.innerText = formatTime(
            VCaudioFileWithinPlayButton.duration
          );
          studioVoiceIsolatorAudioCurrentTime.innerText = formatTime(
            VCaudioFileWithinPlayButton.currentTime
          );
        });
      });


      // Seek audio on clicking the progress bar
      VCprogressContainer.addEventListener("click", (event) => {
        const containerWidth = VCprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VCaudioFileWithinPlayButton.duration;

        VCaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
