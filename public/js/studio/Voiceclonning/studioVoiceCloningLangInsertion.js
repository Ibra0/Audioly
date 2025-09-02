const studioTTSlanguage = document.getElementById("studioVoiceCloninglanguage");

studioTTSlanguage.innerHTML = `
             <input
              id="voicecloningStudioLanguageSearch"
              placeholder="search language"
              class="voicecloning__speaker__languagesArea__search"
              type="text"
            />

          
            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-sa"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Arabic
                <span class="font-Studio-TTS-langs">(Saudi Arabia)</span>
              </div>
            </button>
          

          
            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-cn"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Chinese
                <span class="font-Studio-TTS-langs">(Simplified)</span>
              </div>
            </button>

            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-cz"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Czech
              </div>
            </button>

            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-nl"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Dutch
              </div>
            </button>


            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-us"></span>

              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                English
              </div>
            </button>

            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-fr"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                French
              </div>
            </button>


            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-de"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                German
              </div>
            </button>




            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-in"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Hindi
              </div>
            </button>
            
            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-hu"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Hungarian
              </div>
            </button>
            
            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-it"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Italian
              </div>
            </button>



            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-jp"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Japanese
              </div>
            </button>



            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-kr"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Korean
              </div>
            </button>


            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-pl"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Polish
              </div>
            </button>

            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-pt"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Portuguese
              </div>
            </button>


            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-ru"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Russian
              </div>
            </button>


            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-es"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Spanish
              </div>
            </button>

            <button
              class="voicecloning__speaker__languagesArea__button"
            >
              <span class="fi fi-tr"></span>
              <div
                class="voicecloning__speaker__languagesArea__button__text"
              >
                Turkish
              </div>
            </button>
`;


var voicecloning__speaker__languagesArea__button = document.querySelectorAll(
  ".voicecloning__speaker__languagesArea__button"
);

voicecloning__speaker__languagesArea__button.forEach((button) => {
  button.addEventListener("click", function () {
    studioLanguageTextAreaButton.innerHTML = button.innerHTML;
  });
});