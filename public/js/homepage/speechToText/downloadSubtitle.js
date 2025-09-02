document
  .getElementById("SttSrtDownloadButton")
  .addEventListener("click", function (e) {
    e.preventDefault();
    console.log(srtFilePath);
    // Replace this with the actual path or URL of the .srt file
    const srtFile = srtFilePath;

    if (!srtFile) {
      console.error("Subtitle file path is missing.");
      return;
    }
    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;

    const link = document.createElement("a");
    link.href = srtFile;
    link.download = srtFilePath.split("/").pop() || "subtitle.srt"; // Extracts filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

document
  .getElementById("SttVTTDownloadButton")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Replace this with the actual path or URL of the .srt file
    const srtFile = vttFilePath;

    if (!srtFile) {
      console.error("Subtitle file path is missing.");
      return;
    }

    const link = document.createElement("a");
    link.href = decodeURIComponent(srtFile);
    link.download = vttFilePath.split("/").pop() || "subtitle.vtt"; // Extracts filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

document
  .getElementById("SttJsonDownloadButton")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Replace this with the actual path or URL of the .srt file
    const srtFile = jsonFilePath;

    if (!srtFile) {
      console.error("Subtitle file path is missing.");
      return;
    }

    const link = document.createElement("a");
    link.href = srtFile;
    link.download = jsonFilePath.split("/").pop() || "subtitle.json"; // Extracts filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

document
  .getElementById("SttTSVDownloadButton")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Replace this with the actual path or URL of the .srt file
    const srtFile = tsvFilePath;

    if (!srtFile) {
      console.error("Subtitle file path is missing.");
      return;
    }

    const link = document.createElement("a");
    link.href = srtFile;
    link.download = tsvFilePath.split("/").pop() || "subtitle.tsv"; // Extracts filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

document
  .getElementById("SttTXTDownloadButton")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Replace this with the actual path or URL of the .srt file
    const srtFile = txtFilePath;

    if (!srtFile) {
      console.error("Subtitle file path is missing.");
      return;
    }

    const link = document.createElement("a");
    link.href = srtFile;
    link.download = txtFilePath.split("/").pop() || "subtitle.txt"; // Extracts filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
