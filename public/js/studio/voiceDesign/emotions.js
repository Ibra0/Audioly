const emotiontype = document.querySelectorAll(
  ".voicedesign__speaker__emotionsArea"
);

emotiontype.forEach((button) => {
  button.innerHTML = `
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        happy
                      </div>
                      </button>
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        confused
                      </div>
                      </button>
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        default
                      </div>
                      </button>
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        laughing
                      </div>
                      </button>
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        sad
                      </div>
                      </button>
                      <button
                      class="voicedesign__speaker__emotionsArea__button"
                      >
                      <div
                        class="voicedesign__speaker__emotionsArea__button__text"
                      >
                        whisper
                      </div>
                      </button>
       
                      `;
});

var mainbutton = document.querySelector(
  ".voicedesign__studioTextArea__speakerEmotionWrapper__studioVoiceDesignEmotionButton"
);

var selectbutton = document.querySelectorAll(
  ".voicedesign__speaker__emotionsArea__button"
);

selectbutton.forEach((button) => {
  button.addEventListener("click", function () {
    mainbutton.innerText = button.innerText;
  });
});