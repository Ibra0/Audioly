const studioTTSAISVG = document.getElementById("studioTTSAISVG");
const submitAI_TTS_data = async (AIcontentBox) => {
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/ai",
      data: {
        AIcontentBox: AIcontentBox,
      },
    },
    (studioTTSAISVG.style.animation = "spin 2s linear infinite")
  );
  studioTTSAISVG.style.animation = "";
  const inputTextArea = res.data.data.data;
  console.log(inputTextArea);
  var TextBoxContent = document.getElementById("TTSStudiotexttospeech");
  TextBoxContent.value = inputTextArea;
  charCount(TextBoxContent);
};

var aiButton = document.querySelector("#studioTTSAISVG");
aiButton.addEventListener("click", function () {
  var AIcontentBox = document.getElementById("TTSStudioAiGenerator").value;
  submitAI_TTS_data(AIcontentBox);
});
