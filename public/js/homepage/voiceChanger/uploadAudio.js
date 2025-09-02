const VchangerfileInput = document.getElementById("VChangerfile");
let Vchangerfile;

const VchangerSubmitButton = document.getElementById("VchangerSubmit");
const VchangerMicrophoneButton = document.getElementById("Vchangerrecord");
let voiceChangerAudioFilePath = "";
//input file upload gets the file we want to post:
handleAudioFile = (e) => {
  Vchangerfile = e.target.files;
  for (let i = 0; i <= Vchangerfile.length - 1; i++) {
    Vchangerfile = Vchangerfile[i];
  }
};
VchangerfileInput.addEventListener("change", handleAudioFile);

VchangerfileInput.addEventListener("change", function (e) {
  e.preventDefault();
  const formData = new FormData();
  const flagIconButton = document.querySelector(
    ".features__voiceChanger__flagsbutton"
  );
  var currentSpeakerValue = document.querySelector(
    ".features__voiceChanger__speakersbutton"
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

  const normalSpeaker = currentSpeakerValue.innerText;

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
  formData.append("audio", Vchangerfile);
  const VchangerPlayButton = document.querySelector(
    ".features__voiceChanger__featuresPlayButton__buttonArea__playbutton"
  );
  const VchangerDownloadButton = document.getElementById(
    "VChangerDownloadAudio"
  );
  const VchangerSubmitButton = document.getElementById("VChangerSubmit");

  fetch(
    "http://127.0.0.1:8000/homepage/voicechanger",
    {
      method: "post",
      body: formData,
    },
    (VchangerPlayButton.style.cursor = "not-allowed"),
    VchangerSubmitButton.classList.add("loading"),
    (VchangerSubmitButton.style.background = "rgb(46, 46, 46)"),
    (VchangerSubmitButton.style.cursor = "not-allowed"),
    (VchangerDownloadButton.style.cursor = "not-allowed"),
    (VchangerDownloadButton.style.color = "gray"),
    (VchangerDownloadButton.style.pointerEvents = "none"),
    (VchangerSubmitButton.style.pointerEvents = "none"),
    (VchangerPlayButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    VchangerfileInput.value = ""
  )
    .then(function (a) {
      VchangerPlayButton.style.cursor = "pointer";
      VchangerSubmitButton.style.cursor = "pointer";
      VchangerDownloadButton.style.cursor = "pointer";
      VchangerPlayButton.style.pointerEvents = "auto";
      VchangerSubmitButton.style.pointerEvents = "auto";
      VchangerDownloadButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      
      VchangerDownloadButton.style.color = "black";
      VchangerSubmitButton.classList.remove("loading");
      VchangerSubmitButton.style.background = "rgb(0, 0, 0)";
      VchangerSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      console.log(json);
      if (json.status === "Faild") {
        alert("Arabic (Egypt) is in development process, please enter an audio/video that is under 400 char or choose an E-name for longer chars.");
        return;
      }
      VchangeraudioFileWithinPlayButton.autoplay = true;
      VchangeraudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      voiceChangerAudioFilePath = json.data.outputFilePath;
      //VchangeraudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      VchangeraudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${formattedTime}`;

      const VChangerprogressBar = document.getElementById(
        "VChangerprogress-bar"
      );
      const VChangerprogressContainer = document.getElementById(
        "VChangerprogress-container"
      );

      // Update the progress bar
      VchangeraudioFileWithinPlayButton.addEventListener("timeupdate", () => {
        const percentage =
          (VchangeraudioFileWithinPlayButton.currentTime /
            VchangeraudioFileWithinPlayButton.duration) *
          100;
        VChangerprogressBar.style.width = percentage + "%";
      });

      // Seek audio on clicking the progress bar
      VChangerprogressContainer.addEventListener("click", (event) => {
        const containerWidth = VChangerprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VchangeraudioFileWithinPlayButton.duration;

        VchangeraudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
    })
    .catch((err) => ("Error occurred", err));
});
