function STTcharCount(textarea) {
  var charachterCount = document.getElementById("STTtextcount");
  var length = textarea.value.length;
  charachterCount.innerText = length;
}