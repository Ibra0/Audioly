const voiceDubbingfileInput = document.getElementById("voiceDubbingfile");
let voiceDubbingfile;

const voiceDubbingSubmitButton = document.getElementById("voiceDubbingSubmit");
const voiceDubbingMicrophoneButton = document.getElementById("voiceDubbingrecord");
let voiceDubbingAudioFilePath = "";
//input file upload gets the file we want to post:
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
    ".features__voiceDubbing__flagsbutton"
  );
  var currentSpeakerValue = document.querySelector(
    ".features__voiceDubbing__speakersbutton"
  );
  var speed = document
    .querySelector(".wrapper__speedsButton")
    .innerText.replace(/\s/g, "");

  let speedRate = "";
  if (speed === "speed") {
    speedRate = "0%";
  } else if (speed === "set") {
    speedRate = "0%";
  } else {
    speedRate = speed;
  }

  const normalSpeaker = currentSpeakerValue.innerText.replace(" ", "");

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
  formData.append("audio", voiceDubbingfile);
  const voiceDubbingPlayButton = document.querySelector(
    ".features__voiceDubbing__featuresPlayButton__buttonArea__playbutton"
  );
  const voiceDubbingDownloadButton = document.getElementById(
    "voiceDubbingDownloadAudio"
  );
  const voiceDubbingSubmitButton = document.getElementById("voiceDubbingSubmit");

  fetch(
    "http://127.0.0.1:8000/homepage/voiceDubbing",
    {
      method: "post",
      body: formData,
    },
    (voiceDubbingPlayButton.style.cursor = "not-allowed"),
    voiceDubbingSubmitButton.classList.add("loading"),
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
      voiceDubbingSubmitButton.classList.remove("loading");
      voiceDubbingSubmitButton.style.background = "rgb(0, 0, 0)";
      voiceDubbingSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      voiceDubbingaudioFileWithinPlayButton.autoplay = true;
      voiceDubbingaudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      voiceDubbingAudioFilePath = json.data.outputFilePath;
      //voiceDubbingaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      voiceDubbingaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${formattedTime}`;
      
      const voiceDubbingprogressBar = document.getElementById(
        "voiceDubbingprogress-bar"
      );
      const voiceDubbingprogressContainer = document.getElementById(
        "voiceDubbingprogress-container"
      );

      // Update the progress bar
      voiceDubbingaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (voiceDubbingaudioFileWithinPlayButton.currentTime /
            voiceDubbingaudioFileWithinPlayButton.duration) *
          100;
        voiceDubbingprogressBar.style.width = percentage + "%";
      });

      // Seek audio on clicking the progress bar
      voiceDubbingprogressContainer.addEventListener("click", (event) => {
        const containerWidth = voiceDubbingprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = voiceDubbingaudioFileWithinPlayButton.duration;

        voiceDubbingaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
