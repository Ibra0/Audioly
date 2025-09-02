var aiButton = document.querySelector(
  ".features__TextToSpeechWhiteArea__aiGenerateContent__button"
);
var aiButtonSVG = document.querySelector(
  ".features__TextToSpeechWhiteArea__aiGenerateContent__button__svg"
);

const submitAI_TTS_data = async (AIcontentBox) => {
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/ai",
      data: {
        AIcontentBox: AIcontentBox,
      },
    },
    (aiButtonSVG.style.animation = "spin 2s linear infinite")
  );
  (aiButtonSVG.style.animation = "");
  const inputTextArea = res.data.data.data;
  console.log(inputTextArea);
  var TextBoxContent = document.getElementById("inputTextArea");
  TextBoxContent.value = inputTextArea;
  charCount(TextBoxContent);
};

aiButton.addEventListener("click", function () {
  var AIcontentBox = document.getElementById("inputAiText").value;
  submitAI_TTS_data(AIcontentBox);
  //const addloading = aiButton.classList.add(
  //  "features__TextToSpeechWhiteArea__aiGenerateContent__button__loading"
  //);

  //const promise1 = Promise.resolve(addloading);
  //const promise2 = new Promise((resolve, reject) => {
  //  resolve(submitAI_TTS_data(AIcontentBox));
  //});
  //Promise.all([promise1, promise2]).then(() => {
  //  aiButton.classList.remove(
  //    "features__TextToSpeechWhiteArea__aiGenerateContent__button__loading"
  //  );
  //});
});
