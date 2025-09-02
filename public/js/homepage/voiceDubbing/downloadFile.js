document
  .getElementById("voiceDubbingDownloadAudio")
  .addEventListener("click", function (e) {
    e.preventDefault();
    
    const uniqueParam = new Date().getTime();
    const audioFileUrl = `${voiceDubbingAudioFilePath}?cache_buster=${uniqueParam}`; // Replace with your actual file URL
    const link = document.createElement("a");
    link.href = audioFileUrl;
    link.download = `${voiceDubbingAudioFilePath.split("/").pop() }`; // Set the download filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });