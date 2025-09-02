const voiceDesigncountryInsertFlagButtonSelect = document.querySelectorAll(
  ".features__voiceDesign__featuresLanguageButton__languageArea"
);

voiceDesigncountryInsertFlagButtonSelect.forEach((button) => {
  button.innerHTML = `
  
<input type="text" id="voiceDesignlanguageSearch" placeholder="Search language...  " />
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-us"></span>

  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    English
  </div>
</button>
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-fr"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    French
  </div>
</button>
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-es"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish 
  </div>
</button>
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-pt"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    Portuguese
  </div>
</button>
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-pl"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    Polish
  </div>
</button>

<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-de"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    German 
  </div>
</button>

<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-it"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    Italian
  </div>
</button> 
<button
  class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton"
>
  <span class="fi fi-nl"></span>
  <div
    class="features__voiceDesign__featuresLanguageButton__languageArea__languageButton__text"
  >
    Dutch</span>
  </div>
</button> 

    `;
});
