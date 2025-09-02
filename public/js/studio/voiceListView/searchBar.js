
document.getElementById("voiceSearch").addEventListener("input", function () {
  let searchValue = this.value.toLowerCase().trim().toString();
  //let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");
  let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");

  buttons.forEach((button) => {
    let text = button.textContent.toLowerCase().trim().toString();
    console.log(text);
    //button.style.display = text.includes(searchValue) ? "flex" : "none";
    button.style.display = text.includes(searchValue) ? "flex" : "none";
  });
});



document.getElementById("voiceSearch").addEventListener("focus", function () {
  let searchValue = this.value.toLowerCase();
  let buttons = document.querySelectorAll(".voicelist__voiceListArea__button");

  buttons.forEach((button) => {
    let text = button.textContent.toLowerCase();
    button.style.display = text.includes(searchValue) ? "flex" : "none";
  });
});

const advertisingCard = document.getElementById("advertisingCard");
const conversationalCard = document.getElementById("conversationalCard");
const narrativeCard = document.getElementById("narrativeCard");
const entertainmentCard = document.getElementById("entertainmentCard");
const characterCard = document.getElementById("characterCard");
const educationalCard = document.getElementById("educationalCard");

const voiceSearchBar = document.getElementById("voiceSearch");

advertisingCard.addEventListener("click", function () {
  voiceSearchBar.value = "Advertising";
  voiceSearchBar.focus();
});
conversationalCard.addEventListener("click", function () {
  voiceSearchBar.value = "Conversational";
  voiceSearchBar.focus();
});
narrativeCard.addEventListener("click", function () {
  voiceSearchBar.value = "Narrative";
  voiceSearchBar.focus();
});
entertainmentCard.addEventListener("click", function () {
  voiceSearchBar.value = "Entertainment";
  voiceSearchBar.focus();
});
characterCard.addEventListener("click", function () {
  voiceSearchBar.value = "Character";
  voiceSearchBar.focus();
});
educationalCard.addEventListener("click", function () {
  voiceSearchBar.value = "Educational";
  voiceSearchBar.focus();
});
