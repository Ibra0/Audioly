document.getElementById("VTdownload").addEventListener("click", function () {
  const uniqueParam = new Date().getTime();
  const audioFileUrl = `${videopath}?cache_buster=${uniqueParam}`; // Replace with your actual file URL
  const link = document.createElement("a");
  link.href = audioFileUrl;
  link.download = `${videopath.split("/").pop()}`; // Set the download filename
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
