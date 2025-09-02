//let VCrecorder = "";
//let VCblob = null;
//
//const VCrecordButton = document.getElementById("VCrecord");
//const VCpauseButton = document.getElementById("VCpause");
//const VCstopButton = document.getElementById("VCstop");
//const VCrecordedAudioSubmitButton = document.getElementById("VCSubmit");
//const VCdownloadButton = document.getElementById("VCDownloadAudio");
//
//const VCuploadAudio = async (audioBlob) => {
//  const formData = new FormData();
//  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file
//
//  const VCPlayButton = document.querySelector(
//    ".features__voiceCleaning__featuresPlayButton__buttonArea__playbutton"
//  );
//  await fetch(
//    "http://127.0.0.1:8000/homepage/VC",
//    {
//      method: "POST",
//      body: formData,
//    },
//    //VCrecordedAudioSubmitButton.classList.add("loading"),
//    //(VCrecordedAudioSubmitButton.style.background = "rgb(46, 46, 46)"),
//    //(VCrecordedAudioSubmitButton.style.cursor = "not-allowed"),
//    //(VCrecordButton.style.cursor = "not-allowed"),
//    //(VCPlayButton.style.cursor = "not-allowed"),
//    //(document.body.style.cursor = "not-allowed"),
//    //(VCrecordedAudioSubmitButton.style.cursor = "not-allowed"),
//    //(VCMicrophoneButton.style.cursor = "not-allowed"),
//    //VCrecordedAudioSubmitButton.classList.add("loading"),
//    //(VCrecordedAudioSubmitButton.style.background = "rgb(46, 46, 46)"),
//    //(VCrecordedAudioSubmitButton.style.pointerEvents = "none"),
//    //(VCPlayButton.style.pointerEvents = "none"),
//    //(VCMicrophoneButton.style.pointerEvents = "none"),
//    //(VCdownloadButton.style.color = "gray")
//  )
//    .then(function (a) {
//      //VCPlayButton.style.cursor = "pointer";
//      //VCrecordButton.style.cursor = "pointer";
//      ////recordedSTTDownloadSVG.style.cursor = "pointer";
//      //VCrecordedAudioSubmitButton.style.cursor = "pointer";
//      //VCrecordedAudioSubmitButton.classList.remove("loading");
//      //VCrecordedAudioSubmitButton.style.background = "rgb(0, 0, 0)";
//      //VCrecordedAudioSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
////
//      //document.body.style.cursor = "default";
//      //VCPlayButton.style.cursor = "pointer";
//      //VCrecordedAudioSubmitButton.style.cursor = "pointer";
//      //VCMicrophoneButton.style.cursor = "pointer";
////
//      //VCrecordedAudioSubmitButton.classList.remove("loading");
//      //VCrecordedAudioSubmitButton.style.background = "rgb(0, 0, 0)";
//      //VCrecordedAudioSubmitButton.style = ":hover {background rgb(46, 46, 46)}";
////
//      //VCrecordedAudioSubmitButton.style.pointerEvents = "auto";
//      //VCPlayButton.style.pointerEvents = "auto";
//      //VCMicrophoneButton.style.pointerEvents = "auto";
//      //VCdownloadButton.style.color = "black";
//      return a.json(); // call the json method on the response to get JSON
//    })
//    .then(function (json) {
//      const uniqueParam = new Date().getTime();
//      const now = new Date();
//      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
//
//      VCaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
//
//      const VCVCprogressBar = document.getElementById("VCprogress-bar");
//      const VCVCprogressContainer = document.getElementById(
//        "VCprogress-container"
//      );
//
//      // Update the progress bar
//      VCaudioFileWithinPlayButton.addEventListener("timeupdate", () => {
//        const percentage =
//          (VCaudioFileWithinPlayButton.currentTime /
//            VCaudioFileWithinPlayButton.duration) *
//          100;
//        VCVCprogressBar.style.width = percentage + "%";
//      });
//
//      // Seek audio on clicking the progress bar
//      VCVCprogressContainer.addEventListener("click", (event) => {
//        const containerWidth = VCVCprogressContainer.offsetWidth;
//        const clickX = event.offsetX;
//        const duration = VCaudioFileWithinPlayButton.duration;
//
//        VCaudioFileWithinPlayButton.currentTime =
//          (clickX / containerWidth) * duration;
//      });
//    })
//    .catch((err) => ("Error occurred", err));
//};
//
//VCrecordButton.addEventListener("click", function () {
//  if (VCrecorder === "") {
//    VCstartRecording();
//    VCrecordButton.style.display = "none";
//    VCpauseButton.style.display = "flex";
//    VCstopButton.style.display = "flex";
//  }
//  if (VCrecorder.state === "inactive") {
//    VCstartRecording();
//    VCrecordButton.style.display = "none";
//    VCpauseButton.style.display = "flex";
//    VCstopButton.style.display = "flex";
//  }
//
//  if (VCrecorder.state === "paused") {
//    VCrecorder.resume();
//    VCrecordButton.style.display = "none";
//    VCpauseButton.style.display = "flex";
//    VCstopButton.style.display = "flex";
//  }
//});
//
//VCpauseButton.addEventListener("click", function () {
//  VCrecordButton.style.display = "flex";
//  VCpauseButton.style.display = "none";
//  VCstopButton.style.display = "flex";
//  if (VCrecorder.state === "recording") {
//    VCrecorder.pause();
//  }
//});
//
//VCstopButton.addEventListener("click", function () {
//  VCstopRecording();
//  VCrecordButton.style.display = "flex";
//  VCpauseButton.style.display = "none";
//  VCstopButton.style.display = "none";
//});
//
//async function VCstartRecording() {
//  const audioStream = await navigator.mediaDevices.getUserMedia({
//    audio: true,
//  });
//  VCrecorder = new MediaRecorder(audioStream);
//  VCrecorder.start();
//  VCrecorder.addEventListener("dataavailable", function (event) {
//    VCsaveAsFile(event.data);
//  });
//}
//
//function saveRecording(VCblob) {
//  VCstopRecording();
//  VCrecorder.stop();
//}
//
//function VCpauseRecording() {
//  if (VCrecorder.state === "recording") {
//    VCrecorder.pause();
//  } else if (VCrecorder.state === "paused") {
//    VCrecorder.resume();
//  }
//}
//
//function VCstopRecording() {
//  VCrecorder.stop();
//}
//
//function VCsaveAsFile(VCblob) {
//  const url = URL.createObjectURL(VCblob);
//
//  VCuploadAudio(VCblob);
//}
//

let VCrecorder = "";
let VCblob = null;

const VCrecordButton = document.getElementById("VCrecord");
const VCpauseButton = document.getElementById("VCpause");
const VCstopButton = document.getElementById("VCstop");
const VCrecordedAudioSubmitButton = document.getElementById("VCSubmit");
const VCdownloadButton = document.getElementById("VCDownloadAudio");

const VCuploadAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file

  const VCPlayButton = document.querySelector(
    ".features__voiceCleaning__featuresPlayButton__buttonArea__playbutton"
  );
  const VCdownloadButton = document.getElementById("VCDownloadAudio");

  await fetch(
    "http://127.0.0.1:8000/homepage/VC",
    {
      method: "POST",
      body: formData,
    },
    (VCPlayButton.style.cursor = "not-allowed"),
    VCSubmitButton.classList.add("loading"),
    (VCSubmitButton.style.background = "rgb(46, 46, 46)"),
    (VCSubmitButton.style.cursor = "not-allowed"),
    (VCdownloadButton.style.cursor = "not-allowed"),
    (VCdownloadButton.style.color = "gray"),
    (VCdownloadButton.style.pointerEvents = "none"),
    (VCSubmitButton.style.pointerEvents = "none"),
    (VCPlayButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed")
  )
    .then(function (a) {
      VCPlayButton.style.cursor = "pointer";
      VCSubmitButton.style.cursor = "pointer";
      VCdownloadButton.style.cursor = "pointer";
      VCPlayButton.style.pointerEvents = "auto";
      VCSubmitButton.style.pointerEvents = "auto";
      VCdownloadButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      VCdownloadButton.style.color = "black";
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
};

VCrecordButton.addEventListener("click", function () {
  if (VCrecorder === "") {
    VCstartRecording();
    VCrecordButton.style.display = "none";
    VCpauseButton.style.display = "flex";
    VCstopButton.style.display = "flex";
  }
  if (VCrecorder.state === "inactive") {
    VCstartRecording();
    VCrecordButton.style.display = "none";
    VCpauseButton.style.display = "flex";
    VCstopButton.style.display = "flex";
  }

  if (VCrecorder.state === "paused") {
    VCrecorder.resume();
    VCrecordButton.style.display = "none";
    VCpauseButton.style.display = "flex";
    VCstopButton.style.display = "flex";
  }
});

VCpauseButton.addEventListener("click", function () {
  VCrecordButton.style.display = "flex";
  VCpauseButton.style.display = "none";
  VCstopButton.style.display = "flex";
  if (VCrecorder.state === "recording") {
    VCrecorder.pause();
  }
});

VCstopButton.addEventListener("click", function () {
  VCstopRecording();
  VCrecordButton.style.display = "flex";
  VCpauseButton.style.display = "none";
  VCstopButton.style.display = "none";
});

async function VCstartRecording() {
  const audioStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
  VCrecorder = new MediaRecorder(audioStream);
  VCrecorder.start();
  VCrecorder.addEventListener("dataavailable", function (event) {
    VCsaveAsFile(event.data);
  });
}

function VCsaveRecording(VCblob) {
  VCstopRecording();
  VCrecorder.stop();
}

function VCpauseRecording() {
  if (VCrecorder.state === "recording") {
    VCrecorder.pause();
  } else if (VCrecorder.state === "paused") {
    VCrecorder.resume();
  }
}

function VCstopRecording() {
  VCrecorder.stop();
}

function VCsaveAsFile(VCblob) {
  const url = URL.createObjectURL(VCblob);

  VCuploadAudio(VCblob);
}
