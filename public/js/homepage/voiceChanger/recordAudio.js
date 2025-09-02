let VChangerrecorder = "";
let VChangerblob = null;

const VChangerrecordButton = document.getElementById("VChangerrecord");
const VChangerpauseButton = document.getElementById("VChangerpause");
const VChangerstopButton = document.getElementById("VChangerstop");
const VChangerrecordedAudioSubmitButton =
  document.getElementById("VChangerSubmit");
const VChangerdownloadButton = document.getElementById("VChangerDownloadAudio");

const VChangeruploadAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file

  const VchangerPlayButton = document.querySelector(
    ".features__voiceChanger__featuresPlayButton__buttonArea__playbutton"
  );
  const VchangerDownloadButton = document.getElementById(
    "VChangerDownloadAudio"
  );
  const VchangerSubmitButton = document.getElementById("VChangerSubmit");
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
  //formData.append("audio", Vchangerfile);
  
  await fetch(
    "http://127.0.0.1:8000/homepage/voicechanger",
    {
      method: "POST",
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
    (document.body.style.cursor = "not-allowed")
  )
    .then(function (a) {
      VchangerPlayButton.style.cursor = "pointer";
      VchangerSubmitButton.style.cursor = "pointer";
      VchangerDownloadButton.style.cursor = "pointer";
      VchangerPlayButton.style.pointerEvents = "auto";
      VchangerSubmitButton.style.pointerEvents = "auto";
      VchangerDownloadButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      VchangerfileInput.value = "";
      VchangerDownloadButton.style.color = "black";
      VchangerSubmitButton.classList.remove("loading");
      VchangerSubmitButton.style.background = "rgb(0, 0, 0)";
      VchangerSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
      return a.json(); // call the json method on the response to get JSON
    })
    .then(function (json) {
      VchangeraudioFileWithinPlayButton.autoplay = true;
      VchangeraudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();
      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

      VchangeraudioFileWithinPlayButton.src = `audio/voicechanger/output-recorded-audio.wav?cache_buster=${uniqueParam}`;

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
};

VChangerrecordButton.addEventListener("click", function () {
  if (VChangerrecorder === "") {
    VChangerstartRecording();
    VChangerrecordButton.style.display = "none";
    VChangerpauseButton.style.display = "flex";
    VChangerstopButton.style.display = "flex";
  }
  if (VChangerrecorder.state === "inactive") {
    VChangerstartRecording();
    VChangerrecordButton.style.display = "none";
    VChangerpauseButton.style.display = "flex";
    VChangerstopButton.style.display = "flex";
  }

  if (VChangerrecorder.state === "paused") {
    VChangerrecorder.resume();
    VChangerrecordButton.style.display = "none";
    VChangerpauseButton.style.display = "flex";
    VChangerstopButton.style.display = "flex";
  }
});

VChangerpauseButton.addEventListener("click", function () {
  VChangerrecordButton.style.display = "flex";
  VChangerpauseButton.style.display = "none";
  VChangerstopButton.style.display = "flex";
  if (VChangerrecorder.state === "recording") {
    VChangerrecorder.pause();
  }
});

VChangerstopButton.addEventListener("click", function () {
  VChangerstopRecording();
  VChangerrecordButton.style.display = "flex";
  VChangerpauseButton.style.display = "none";
  VChangerstopButton.style.display = "none";
});

async function VChangerstartRecording() {
  const audioStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
  VChangerrecorder = new MediaRecorder(audioStream);
  VChangerrecorder.start();
  VChangerrecorder.addEventListener("dataavailable", function (event) {
    VChangersaveAsFile(event.data);
  });
}

function VCsaveRecording(VChangerblob) {
  VChangerstopRecording();
  VChangerrecorder.stop();
}

function VChangerpauseRecording() {
  if (VChangerrecorder.state === "recording") {
    VChangerrecorder.pause();
  } else if (VChangerrecorder.state === "paused") {
    VChangerrecorder.resume();
  }
}

function VChangerstopRecording() {
  VChangerrecorder.stop();
}

function VChangersaveAsFile(VChangerblob) {
  const url = URL.createObjectURL(VChangerblob);

  VChangeruploadAudio(VChangerblob);
}
