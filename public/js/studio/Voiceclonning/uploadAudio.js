const VoiceCloningfileInput = document.getElementById("studioVoiceCloningFile");
let VoiceCloningfile;

const VoiceCloningSubmitButton = document.getElementById(
  "studioVoiceCloningUpload"
);
const VoiceCloningMicrophoneButton = document.getElementById("record");
let voiceChangerAudioFilePath = "";

handleAudioFile = (e) => {
  VoiceCloningfile = e.target.files;
  for (let i = 0; i <= VoiceCloningfile.length - 1; i++) {
    VoiceCloningfile = VoiceCloningfile[i];
  }
};
VoiceCloningfileInput.addEventListener("change", handleAudioFile);

VoiceCloningfileInput.addEventListener("change", async function (e) {
  e.preventDefault();
  const formData = new FormData();
  const flagIconButton = document.querySelector(
    "#studioLanguageTextAreaButton"
  );
  const TTSStudiovoicecloning = document.getElementById(
    "TTSStudiovoicecloning"
  ).value;
  formData.append("TextBox", TTSStudiovoicecloning);

  console.log("VoiceCloningfile: ", VoiceCloningfile);

  const Flag = flagIconButton.querySelector("span").classList[1];
  Language = flagIconButton.innerText;

  formData.append("Language", Language);
  formData.append("Flag", Flag);

  formData.append("audio", VoiceCloningfile);
  const VoiceCloningPlayButton = document.querySelector(
    ".voicecloning__studioAudioArea__playButton"
  );
  const VoiceCloningDownloadButton = document.getElementById(
    "studioVoiceCloningDownloadAudio"
  );
  //const VoiceCloningSubmitButton = document.getElementById("VoiceCloningSubmit");

 await axios(
    "http://127.0.0.1:8000/voicecloning",
    {
      method: "POST",
      data: formData,
    },
    (VoiceCloningPlayButton.style.cursor = "not-allowed"),
    VoiceCloningSubmitButton.classList.add(
      "voicecloning__studioTextArea__languageAndVoiceCloning__voiceClonningAudio__button__loading"
    ),
    (VoiceCloningSubmitButton.style.background = "rgb(46, 46, 46)"),
    (VoiceCloningSubmitButton.style.cursor = "not-allowed"),
    (VoiceCloningDownloadButton.style.cursor = "not-allowed"),
    (VoiceCloningMicrophoneButton.style.cursor = "not-allowed"),
    (VoiceCloningDownloadButton.style.color = "gray"),
    (VoiceCloningDownloadButton.style.pointerEvents = "none"),
    (VoiceCloningSubmitButton.style.pointerEvents = "none"),
    (VoiceCloningPlayButton.style.pointerEvents = "none"),
    (VoiceCloningMicrophoneButton.style.pointerEvents = "none"),
    (document.body.style.cursor = "not-allowed"),
    (VoiceCloningfileInput.value = "")
  )
    .then(function (a) {
      VoiceCloningPlayButton.style.cursor = "pointer";
      VoiceCloningSubmitButton.style.cursor = "pointer";
      VoiceCloningDownloadButton.style.cursor = "pointer";
      VoiceCloningMicrophoneButton.style.cursor = "pointer";
      VoiceCloningPlayButton.style.pointerEvents = "auto";
      VoiceCloningSubmitButton.style.pointerEvents = "auto";
      VoiceCloningDownloadButton.style.pointerEvents = "auto";
      VoiceCloningMicrophoneButton.style.pointerEvents = "auto";
      document.body.style.cursor = "default";

      VoiceCloningDownloadButton.style.color = "black";
      VoiceCloningSubmitButton.classList.remove(
        "voicecloning__studioTextArea__languageAndVoiceCloning__voiceClonningAudio__button__loading"
      );
      VoiceCloningSubmitButton.style.background = "rgb(0, 0, 0)";
      VoiceCloningSubmitButton.style = ":hover {background rgb(46, 46, 46)}";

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
      //  if (json.status === "Faild") {
      //    alert("please try again");
      //    return;
      //  }
      //  VoiceCloningaudioFileWithinPlayButton.autoplay = true;
      //  VoiceCloningaudioFileWithinPlayButton.load();
      //  const uniqueParam = new Date().getTime();
      //  const now = new Date();
      //  const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
      //  voiceChangerAudioFilePath = json.data.outputFilePath;
      //  //VoiceCloningaudioFileWithinPlayButton.src = `${json.data.outputFilePath}?cache_buster=${uniqueParam}`;
      //  VoiceCloningaudioFileWithinPlayButton.src = `audio/voicecloning/output.wav?cache_buster=${uniqueParam}`;
      //
      //  const VoiceCloningprogressBar = document.getElementById(
      //    "studioVoiceCloningprogress-bar"
      //  );
      //  const VoiceCloningprogressContainer = document.getElementById(
      //    "studioVoiceCloningprogress-container"
      //  );
      //
      //  // Update the progress bar
      //  VoiceCloningaudioFileWithinPlayButton.addEventListener(
      //    "timeupdate",
      //    () => {
      //      const percentage =
      //        (VoiceCloningaudioFileWithinPlayButton.currentTime /
      //          VoiceCloningaudioFileWithinPlayButton.duration) *
      //        100;
      //      VoiceCloningprogressBar.style.width = percentage + "%";
      //
      //      function formatTime(seconds) {
      //        const minutes = Math.floor(seconds / 60);
      //        const secs = Math.floor(seconds % 60);
      //        return `${minutes}:${secs.toString().padStart(2, "0")}`;
      //      }
      //
      //      VoiceCloningaudioFileWithinPlayButton.addEventListener(
      //        "timeupdate",
      //        () => {
      //          studioVoiceCloningAudioDuration.innerText = formatTime(
      //            VoiceCloningaudioFileWithinPlayButton.duration
      //          );
      //          studioVoiceCloningAudioCurrentTime.innerText = formatTime(
      //            VoiceCloningaudioFileWithinPlayButton.currentTime
      //          );
      //        }
      //      );
      //    }
      //  );
      //
      //  // Seek audio on clicking the progress bar
      //  VoiceCloningprogressContainer.addEventListener("click", (event) => {
      //    const containerWidth = VoiceCloningprogressContainer.offsetWidth;
      //    const clickX = event.offsetX;
      //    const duration = VoiceCloningaudioFileWithinPlayButton.duration;
      //
      //    VoiceCloningaudioFileWithinPlayButton.currentTime =
      //      (clickX / containerWidth) * duration;
      //  });
    //})
    .catch((err) => ("Error occurred", err));
});
