

const VCfileInput = document.getElementById("VCfile");
let VCfile;

const VCSubmitButton = document.getElementById("VCSubmit");
const VCMicrophoneButton = document.getElementById("VCrecord");
let VCaudioFilePath = "";
//input file upload gets the file we want to post:
handleAudioFile = (e) => {
  VCfile = e.target.files;
  for (let i = 0; i <= VCfile.length - 1; i++) {
    VCfile = VCfile[i];
  }
};
VCfileInput.addEventListener("change", handleAudioFile);

VCfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  const formData = new FormData();
  formData.append("audio", VCfile);

  const VCPlayButton = document.querySelector(
    ".features__voiceCleaning__featuresPlayButton__buttonArea__playbutton"
  );
  const VCDownloadButton = document.getElementById("VCDownloadAudio");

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
      const VCprogressBar = document.getElementById("VCprogress-bar");
      const VCprogressContainer = document.getElementById(
        "VCprogress-container"
      );
      
      // Update the progress bar
      VCaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (VCaudioFileWithinPlayButton.currentTime /
            VCaudioFileWithinPlayButton.duration) *
          100;
        VCprogressBar.style.width = percentage + "%";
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
