const qualitytype = document.querySelectorAll(
  ".features__voiceDesign__featuresNoisesButton__noiseArea"
);

qualitytype.forEach((button) => {
  button.innerHTML = `
                      <button
                      class="features__voiceDesign__featuresNoisesButton__noiseArea__noiseButton"
                      >
                      <div
                        class="features__voiceDesign__featuresNoisesButton__noiseArea__noiseButton__text"
                      >
                        high quality audio
                      </div>
                      </button>
                      <button
                      class="features__voiceDesign__featuresNoisesButton__noiseArea__noiseButton"
                      >
                      <div
                        class="features__voiceDesign__featuresNoisesButton__noiseArea__noiseButton__text"
                      >
                        very noisy audio
                      </div>
                      </button>
    
                      `;
});

var mainEmotionButton = document.querySelector(
  ".features__voiceDesign__noisesButton"
);

var selectEmotionButton = document.querySelectorAll(
  ".features__voiceDesign__featuresNoisesButton__noiseArea__noiseButton"
);

selectEmotionButton.forEach((button) => {
  button.addEventListener("click", function () {
    mainEmotionButton.innerText = button.innerText;
  });
});