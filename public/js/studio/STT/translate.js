const translateLanguage = document.getElementById("studioSTTtranslate");

const submit_translate = async (Language, TextToTranslate, subtitlesArray) => {
  const STTPlayButton = document.querySelector(
    ".speechtotext__container__third_row__playDownloadArea__playButton"
  );
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/translate",
      data: {
        Language: Language,
        TextToTranslate: TextToTranslate,
        subtitlesArray: subtitlesArray,
      },
    },
    translateLanguage.classList.add("speechtotext__container__third_row__translateButton__loading"),
    (translateLanguage.style.background = "rgb(225, 225, 225)"),
    (translateLanguage.style.cursor = "not-allowed"),
    (srtButton.style.cursor = "not-allowed"),
    (vttButton.style.cursor = "not-allowed"),
    (jsonButton.style.cursor = "not-allowed"),
    (tsvButton.style.cursor = "not-allowed"),
    (txtButton.style.cursor = "not-allowed"),
    (STTPlayButton.style.cursor = "not-allowed"),
    (document.body.style.cursor = "not-allowed"),
    (AudioSubmitButton.style.cursor = "not-allowed"),
    (translateButton.style.cursor = "not-allowed"),
    (MicrophoneButton.style.cursor = "not-allowed"),
    subtitleDownloadSVG.forEach((button) => {
      button.style.stroke = "gray";
    }),
    (AudioSubmitButton.style.pointerEvents = "none"),
    (STTPlayButton.style.pointerEvents = "none"),
    (srtButton.style.pointerEvents = "none"),
    (vttButton.style.pointerEvents = "none"),
    (jsonButton.style.pointerEvents = "none"),
    (tsvButton.style.pointerEvents = "none"),
    (txtButton.style.pointerEvents = "none"),
    (translateButton.style.pointerEvents = "none"),
    (MicrophoneButton.style.pointerEvents = "none")
  );

  if (res.status == 201) {
    translateLanguage.style.cursor = "pointer";
    translateLanguage.classList.remove("speechtotext__container__third_row__translateButton__loading");
    translateLanguage.style.background = "rgb(255, 255, 255)";
    translateLanguage.style = ":hover {background rgb(210, 202, 202)}";
    var SpeechToTextBoxContent = document.getElementById("studioSTTText");
    SpeechToTextBoxContent.value = res.data.data.translatedData;
    console.log(res.data.translatedPaths);
    document.body.style.cursor = "default";
    srtButton.style.cursor = "pointer";
    vttButton.style.cursor = "pointer";
    jsonButton.style.cursor = "pointer";
    tsvButton.style.cursor = "pointer";
    txtButton.style.cursor = "pointer";
    STTPlayButton.style.cursor = "pointer";
    AudioSubmitButton.style.cursor = "pointer";
    translateButton.style.cursor = "pointer";
    MicrophoneButton.style.cursor = "pointer";

    subtitleDownloadSVG.forEach((button) => {
      button.style.cursor = "pointer";
    });

    subtitleDownloadSVG.forEach((button) => {
      button.style.stroke = "black";
    });
    srtButton.style.pointerEvents = "auto";
    vttButton.style.pointerEvents = "auto";
    jsonButton.style.pointerEvents = "auto";
    tsvButton.style.pointerEvents = "auto";
    txtButton.style.pointerEvents = "auto";
    AudioSubmitButton.style.pointerEvents = "auto";
    STTPlayButton.style.pointerEvents = "auto";
    translateButton.style.pointerEvents = "auto";
    MicrophoneButton.style.pointerEvents = "auto";

    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getDate().toString().padStart(2, "0")}_${now.getHours().toString().padStart(2, "0")}-${now.getMinutes().toString().padStart(2, "0")}`;
    srtFilePath = `audio/STT/translated_subs/${res.data.translatedPaths[0].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
    vttFilePath = `audio/STT/translated_subs/${res.data.translatedPaths[1].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
    jsonFilePath = `audio/STT/translated_subs/${res.data.translatedPaths[2].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
    tsvFilePath = `audio/STT/translated_subs/${res.data.translatedPaths[3].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;
    txtFilePath = `audio/STT/translated_subs/${res.data.translatedPaths[4].match(/[^\\/]+$/)[0]}?cache_buster=${formattedTime}`;

  }
};

translateLanguage.addEventListener("click", function () {
  var currentLanguage = document.querySelector(
    ".speechtotext__container__third_row__flagsbutton"
  );
  var inputBox = document.querySelector(
    "#studioSTTText"
  ).value;

  const Flag = currentLanguage.querySelector("span").classList[1];
  const Language = currentLanguage.innerText;

  console.log(Language);
  console.log(inputBox);
  submit_translate(Language, inputBox, updatedPaths);
});
