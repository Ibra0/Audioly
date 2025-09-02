let voiceDubbingrecorder = "";
let voiceDubbingblob = null;

const voiceDubbingrecordButton = document.getElementById("voiceDubbingrecord");
const voiceDubbingpauseButton = document.getElementById("voiceDubbingpause");
const voiceDubbingstopButton = document.getElementById("voiceDubbingstop");
const voiceDubbingrecordedAudioSubmitButton =
  document.getElementById("voiceDubbingSubmit");
const voiceDubbingdownloadButton = document.getElementById(
  "voiceDubbingDownloadAudio"
);

const voiceDubbinguploadAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file

  const voiceDubbingPlayButton = document.querySelector(
    ".features__voiceDubbing__featuresPlayButton__buttonArea__playbutton"
  );
  const voiceDubbingDownloadButton = document.getElementById(
    "voiceDubbingDownloadAudio"
  );
  const voiceDubbingSubmitButton =
    document.getElementById("voiceDubbingSubmit");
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

  await fetch(
    "http://127.0.0.1:8000/homepage/voiceDubbing",
    {
      method: "POST",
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

      //voiceDubbingaudioFileWithinPlayButton.src = `audio/output-voiceDubbing.wav?cache_buster=${uniqueParam}`;
      voiceDubbingaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${formattedTime}`;

      const voiceDubbingprogressBar = document.getElementById(
        "voiceDubbingprogress-bar"
      );
      const voiceDubbingprogressContainer = document.getElementById(
        "voiceDubbingprogress-container"
      );

      // Update the progress bar
      voiceDubbingaudioFileWithinPlayButton.addEventListener(
        "timeupdate",
        () => {
          const percentage =
            (voiceDubbingaudioFileWithinPlayButton.currentTime /
              voiceDubbingaudioFileWithinPlayButton.duration) *
            100;
          voiceDubbingprogressBar.style.width = percentage + "%";
        }
      );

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
};

voiceDubbingrecordButton.addEventListener("click", function () {
  if (voiceDubbingrecorder === "") {
    voiceDubbingstartRecording();
    voiceDubbingrecordButton.style.display = "none";
    voiceDubbingpauseButton.style.display = "flex";
    voiceDubbingstopButton.style.display = "flex";
  }
  if (voiceDubbingrecorder.state === "inactive") {
    voiceDubbingstartRecording();
    voiceDubbingrecordButton.style.display = "none";
    voiceDubbingpauseButton.style.display = "flex";
    voiceDubbingstopButton.style.display = "flex";
  }

  if (voiceDubbingrecorder.state === "paused") {
    voiceDubbingrecorder.resume();
    voiceDubbingrecordButton.style.display = "none";
    voiceDubbingpauseButton.style.display = "flex";
    voiceDubbingstopButton.style.display = "flex";
  }
});

voiceDubbingpauseButton.addEventListener("click", function () {
  voiceDubbingrecordButton.style.display = "flex";
  voiceDubbingpauseButton.style.display = "none";
  voiceDubbingstopButton.style.display = "flex";
  if (voiceDubbingrecorder.state === "recording") {
    voiceDubbingrecorder.pause();
  }
});

voiceDubbingstopButton.addEventListener("click", function () {
  voiceDubbingstopRecording();
  voiceDubbingrecordButton.style.display = "flex";
  voiceDubbingpauseButton.style.display = "none";
  voiceDubbingstopButton.style.display = "none";
});

async function voiceDubbingstartRecording() {
  const audioStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
  voiceDubbingrecorder = new MediaRecorder(audioStream);
  voiceDubbingrecorder.start();
  voiceDubbingrecorder.addEventListener("dataavailable", function (event) {
    voiceDubbingsaveAsFile(event.data);
  });
}

function VCsaveRecording(voiceDubbingblob) {
  voiceDubbingstopRecording();
  voiceDubbingrecorder.stop();
}

function voiceDubbingpauseRecording() {
  if (voiceDubbingrecorder.state === "recording") {
    voiceDubbingrecorder.pause();
  } else if (voiceDubbingrecorder.state === "paused") {
    voiceDubbingrecorder.resume();
  }
}

function voiceDubbingstopRecording() {
  voiceDubbingrecorder.stop();
}

function voiceDubbingsaveAsFile(voiceDubbingblob) {
  const url = URL.createObjectURL(voiceDubbingblob);

  voiceDubbinguploadAudio(voiceDubbingblob);
}
