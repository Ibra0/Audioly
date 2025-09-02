document
  .getElementById("studioVoiceDesignDownloadAudio")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const uniqueParam = new Date().getTime();
    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

    const audioFileUrl = `audio/voiceDesign/output.wav?cache_buster=${formattedTime}`; // Replace with your actual file URL
    const link = document.createElement("a");
    link.href = audioFileUrl;
    //link.download = `downloaded_audio_${formattedTime}_${voiceDesignLanguage}.wav`; // Set the download filename
    link.download = `downloaded_audio_${formattedTime}.wav`; // Set the download filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
