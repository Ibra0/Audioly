function charCount(textarea) {
  var charachterCount = document.getElementById("studioTTSCharCount");
  var length = textarea.value.length;
  charachterCount.innerText = length;
}
