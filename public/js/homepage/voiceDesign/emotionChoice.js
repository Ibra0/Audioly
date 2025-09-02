const emotiontype = document.querySelectorAll(
  ".features__voiceDesign__featuresEmotionButton__emotionArea"
);

emotiontype.forEach((button) => {
  button.innerHTML = `
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        happy
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        confused
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        default
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        laughing
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        sad
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
                      >
                      <div
                        class="features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton__text"
                      >
                        whisper
                      </div>
                      </button>
       
                      `;
});

var mainEmotionButton = document.querySelector(
  ".features__voiceDesign__emotionsButton"
);

var selectEmotionButton = document.querySelectorAll(
  ".features__voiceDesign__featuresEmotionButton__emotionArea__emotionButton"
);

selectEmotionButton.forEach((button) => {
  button.addEventListener("click", function () {
    mainEmotionButton.innerText = button.innerText;
  });
});
