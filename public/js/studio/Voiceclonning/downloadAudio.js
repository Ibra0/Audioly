document
  .getElementById("studioVoiceCloningDownloadAudio")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const uniqueParam = new Date().getTime();
    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

    const audioFileUrl = `audio/voicecloning/output.wav?cache_buster=${formattedTime}`; // Replace with your actual file URL
    const link = document.createElement("a");
    link.href = audioFileUrl;
    if (Language === "") {
      link.download = `downloaded_audio_${formattedTime}_English.wav`; // Set the download filename
    } else {
      link.download = `downloaded_audio_${formattedTime}_${Language.replace(" ", "")}.wav`; // Set the download filename
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
