const studioVoiceCloningAISVG = document.getElementById("studioVoiceCloningAISVG");
const submitAI_TTS_data = async (AIcontentBox) => {
  const res = await axios(
    {
      method: "POST",
      url: "http://127.0.0.1:8000/homepage/ai",
      data: {
        AIcontentBox: AIcontentBox,
      },
    },
    (studioVoiceCloningAISVG.style.animation = "spin 2s linear infinite")
  );
  studioVoiceCloningAISVG.style.animation = "";
  const inputTextArea = res.data.data.data;
  //console.log(inputTextArea);
  var TextBoxContent = document.getElementById("TTSStudiovoicecloning");
  TextBoxContent.value = inputTextArea;
  charCount(TextBoxContent);
};

var aiButton = document.querySelector("#studioVoiceCloningAISVG");
aiButton.addEventListener("click", function () {
  var AIcontentBox = document.getElementById("VoiceCloningStudioAiGenerator").value;
  submitAI_TTS_data(AIcontentBox);
});
