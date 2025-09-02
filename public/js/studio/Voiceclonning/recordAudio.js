let voiceCloningrecorder = "";
let voiceCloningblob = null;
var Language = "";
const voiceCloningrecordButton = document.getElementById("record");
const voiceCloningpauseButton = document.getElementById("pause");
const voiceCloningstopButton = document.getElementById("stop");

const voiceCloningDownloadButton = document.getElementById(
  "studioVoiceCloningDownloadAudio"
);

const studioVoiceCloningAudioDuration = document.getElementById(
  "studioVoiceCloningAudioDuration"
);
const studioVoiceCloningAudioCurrentTime = document.getElementById(
  "studioVoiceCloningAudioCurrentTime"
);

const voiceCloninguploadAudio = async (audioBlob) => {
  const formData = new FormData();
  const TTSStudiovoicecloning = document.getElementById(
    "TTSStudiovoicecloning"
  ).value;
  formData.append("TextBox", TTSStudiovoicecloning);
  const voiceCloningPlayButton = document.querySelector(
    ".voicecloning__studioAudioArea__playButton"
  );

  const studioVoiceCloningUpload = document.getElementById(
    "studioVoiceCloningUpload"
  );
  const flagIconButton = document.querySelector(
    ".voicecloning__studioTextArea__languageAndVoiceCloning__studioTTSLanguageButton"
  );

  const Flag = flagIconButton.querySelector("span").classList[1];
  console.log("Flag: ", Flag);
  Language = flagIconButton.innerText;

  formData.append("audio", audioBlob, "recorded-audio.wav"); // Add the audio file
  formData.append("Language", Language);
  formData.append("Flag", Flag);

  //await fetch(
  await axios(
    "http://127.0.0.1:8000/voicecloning",
    {
      method: "POST",
      //body: formData,
      data: formData,
    },
    (voiceCloningPlayButton.style.cursor = "not-allowed"),
    (voiceCloningrecordButton.style.cursor = "not-allowed"),
    studioVoiceCloningUpload.classList.add(
      "voicecloning__studioTextArea__languageAndVoiceCloning__voiceClonningAudio__button__loading"
    ),
    (studioVoiceCloningUpload.style.background = "rgb(46, 46, 46)"),
    (studioVoiceCloningUpload.style.cursor = "not-allowed"),
    (voiceCloningDownloadButton.style.cursor = "not-allowed"),
    (voiceCloningDownloadButton.style.color = "gray"),
    (voiceCloningDownloadButton.style.pointerEvents = "none"),
    (studioVoiceCloningUpload.style.pointerEvents = "none"),
    (voiceCloningPlayButton.style.pointerEvents = "none"),
    (voiceCloningrecordButton.style.pointerEvents = "none"),
    (voiceCloningDownloadButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed")
  )
    .then(function (a) {
      voiceCloningPlayButton.style.cursor = "pointer";
      voiceCloningrecordButton.style.cursor = "pointer";
      studioVoiceCloningUpload.style.cursor = "pointer";
      voiceCloningDownloadButton.style.cursor = "pointer";
      voiceCloningPlayButton.style.pointerEvents = "auto";
      studioVoiceCloningUpload.style.pointerEvents = "auto";
      voiceCloningDownloadButton.style.pointerEvents = "auto";
      voiceCloningrecordButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";
      //voiceCloningfileInput.value = "";
      voiceCloningDownloadButton.style.color = "black";
      studioVoiceCloningUpload.classList.remove(
        "voicecloning__studioTextArea__languageAndVoiceCloning__voiceClonningAudio__button__loading"
      );
      studioVoiceCloningUpload.style.background = "rgb(0, 0, 0)";
      studioVoiceCloningUpload.style = ":hover {background rgb(46, 46, 46)}";
      console.log(a);
      VoiceCloningaudioFileWithinPlayButton.autoplay = true;
      VoiceCloningaudioFileWithinPlayButton.load();
      const uniqueParam = new Date().getTime();
      const now = new Date();

      const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

      VoiceCloningaudioFileWithinPlayButton.src = `audio/voicecloning/output.wav?cache_buster=${uniqueParam}`;

      const voiceCloningprogressBar = document.getElementById(
        "studioVoiceCloningprogress-bar"
      );
      const voiceCloningprogressContainer = document.getElementById(
        "studioVoiceCloningprogress-container"
      );

      // Update the progress bar
      VoiceCloningaudioFileWithinPlayButton.addEventListener(
        "timeupdate",
        () => {
          const percentage =
            (VoiceCloningaudioFileWithinPlayButton.currentTime /
              VoiceCloningaudioFileWithinPlayButton.duration) *
            100;
          voiceCloningprogressBar.style.width = percentage + "%";
          function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${minutes}:${secs.toString().padStart(2, "0")}`;
          }
          VoiceCloningaudioFileWithinPlayButton.addEventListener(
            "timeupdate",
            () => {
              studioVoiceCloningAudioDuration.innerText = formatTime(
                VoiceCloningaudioFileWithinPlayButton.duration
              );
              studioVoiceCloningAudioCurrentTime.innerText = formatTime(
                VoiceCloningaudioFileWithinPlayButton.currentTime
              );
            }
          );
        }
      );

      // Seek audio on clicking the progress bar
      voiceCloningprogressContainer.addEventListener("click", (event) => {
        const containerWidth = voiceCloningprogressContainer.offsetWidth;
        const clickX = event.offsetX;
        const duration = VoiceCloningaudioFileWithinPlayButton.duration;

        VoiceCloningaudioFileWithinPlayButton.currentTime =
          (clickX / containerWidth) * duration;
      });
      return a.json(); // call the json method on the response to get JSON
    })
    //.then(function (json) {
    //  console.log(json);
      //VoiceCloningaudioFileWithinPlayButton.autoplay = true;
      //VoiceCloningaudioFileWithinPlayButton.load();
      //const uniqueParam = new Date().getTime();
      //const now = new Date();
      //
      //const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      //
      //VoiceCloningaudioFileWithinPlayButton.src = `audio/voicecloning/output.wav?cache_buster=${uniqueParam}`;
      //
      //const voiceCloningprogressBar = document.getElementById(
      //  "studioVoiceCloningprogress-bar"
      //);
      //const voiceCloningprogressContainer = document.getElementById(
      //  "studioVoiceCloningprogress-container"
      //);
      //
      //// Update the progress bar
      //VoiceCloningaudioFileWithinPlayButton.addEventListener(
      //  "timeupdate",
      //  () => {
      //    const percentage =
      //      (VoiceCloningaudioFileWithinPlayButton.currentTime /
      //        VoiceCloningaudioFileWithinPlayButton.duration) *
      //      100;
      //    voiceCloningprogressBar.style.width = percentage + "%";
      //    function formatTime(seconds) {
      //      const minutes = Math.floor(seconds / 60);
      //      const secs = Math.floor(seconds % 60);
      //      return `${minutes}:${secs.toString().padStart(2, "0")}`;
      //    }
      //    VoiceCloningaudioFileWithinPlayButton.addEventListener(
      //      "timeupdate",
      //      () => {
      //        studioVoiceCloningAudioDuration.innerText = formatTime(
      //          VoiceCloningaudioFileWithinPlayButton.duration
      //        );
      //        studioVoiceCloningAudioCurrentTime.innerText = formatTime(
      //          VoiceCloningaudioFileWithinPlayButton.currentTime
      //        );
      //      }
      //    );
      //  }
      //);
      //
      //// Seek audio on clicking the progress bar
      //voiceCloningprogressContainer.addEventListener("click", (event) => {
      //  const containerWidth = voiceCloningprogressContainer.offsetWidth;
      //  const clickX = event.offsetX;
      //  const duration = VoiceCloningaudioFileWithinPlayButton.duration;
      //
      //  VoiceCloningaudioFileWithinPlayButton.currentTime =
      //    (clickX / containerWidth) * duration;
      //});
    //})
    .catch((err) => ("Error occurred", err));
};

voiceCloningrecordButton.addEventListener("click", function () {
  if (voiceCloningrecorder === "") {
    voiceCloningstartRecording();
    voiceCloningrecordButton.style.display = "none";
    voiceCloningpauseButton.style.display = "flex";
    voiceCloningstopButton.style.display = "flex";
  }
  if (voiceCloningrecorder.state === "inactive") {
    voiceCloningstartRecording();
    voiceCloningrecordButton.style.display = "none";
    voiceCloningpauseButton.style.display = "flex";
    voiceCloningstopButton.style.display = "flex";
  }

  if (voiceCloningrecorder.state === "paused") {
    voiceCloningrecorder.resume();
    voiceCloningrecordButton.style.display = "none";
    voiceCloningpauseButton.style.display = "flex";
    voiceCloningstopButton.style.display = "flex";
  }
});

voiceCloningpauseButton.addEventListener("click", function () {
  voiceCloningrecordButton.style.display = "flex";
  voiceCloningpauseButton.style.display = "none";
  voiceCloningstopButton.style.display = "flex";
  if (voiceCloningrecorder.state === "recording") {
    voiceCloningrecorder.pause();
  }
});

voiceCloningstopButton.addEventListener("click", function () {
  voiceCloningstopRecording();
  voiceCloningrecordButton.style.display = "flex";
  voiceCloningpauseButton.style.display = "none";
  voiceCloningstopButton.style.display = "none";
});

async function voiceCloningstartRecording() {
  const audioStream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
  voiceCloningrecorder = new MediaRecorder(audioStream);
  voiceCloningrecorder.start();
  voiceCloningrecorder.addEventListener("dataavailable", function (event) {
    voiceCloningsaveAsFile(event.data);
  });
}

function VCsaveRecording(voiceCloningblob) {
  voiceCloningstopRecording();
  voiceCloningrecorder.stop();
}

function voiceCloningpauseRecording() {
  if (voiceCloningrecorder.state === "recording") {
    voiceCloningrecorder.pause();
  } else if (voiceCloningrecorder.state === "paused") {
    voiceCloningrecorder.resume();
  }
}

function voiceCloningstopRecording() {
  voiceCloningrecorder.stop();
}

function voiceCloningsaveAsFile(voiceCloningblob) {
  const url = URL.createObjectURL(voiceCloningblob);

  voiceCloninguploadAudio(voiceCloningblob);
}
