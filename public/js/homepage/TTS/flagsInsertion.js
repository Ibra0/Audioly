const countryInsertFlagButtonSelect = document.querySelectorAll(
  ".features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea"
);

countryInsertFlagButtonSelect.forEach((button) => {
  button.innerHTML = `
  
<input type="text" id="languageSearch" placeholder="Search language...  " />

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-za" src="img/flags/za.png" />
  

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Afrikaans
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-al" src="img/flags/al.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Albanian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
 
  <img class="fi fi-et" src="img/flags/et.png" />
  
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Amharic
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-eg" src="img/flags/eg.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs"> (Egypt) </span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-bh" src="img/flags/bh.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Bahrain)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>

  <img class="fi fi-dz" src="img/flags/dz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Algeria)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-iq" src="img/flags/iq.png" />

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Iraq)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-jo" src="img/flags/jo.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Jordan)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-kw" src="img/flags/kw.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Kuwait)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-lb" src="img/flags/lb.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Lebanon)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ly" src="img/flags/ly.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Libya)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ma" src="img/flags/ma.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Morocco)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-om" src="img/flags/om.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Oman)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-qa" src="img/flags/qa.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Qatar)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-sa" src="img/flags/sa.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Saudi Arabia)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-sy" src="img/flags/sy.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Syria)</span>
    <span class="font-features-TTS-langs"> </span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-tn" src="img/flags/tn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Tunisia)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ae" src="img/flags/ae.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(UAE)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ye" src="img/flags/ye.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Arabic <span class="font-features-TTS-langs">(Yemen)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Assamese <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-az" src="img/flags/az.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Azerbaijani
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-by" src="img/flags/by.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Belarusian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-bd" src="img/flags/bd.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Bengali <span class="font-features-TTS-langs">(Bangladesh)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Bengali <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Bodo <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ba" src="img/flags/ba.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Bosnian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-bg" src="img/flags/bg.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Bulgarian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-mm" src="img/flags/mm.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Burmese <span class="font-features-TTS-langs">(Myanmar)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-es" src="img/flags/es.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Catalan
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-hk" src="img/flags/hk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Chinese <span class="font-features-TTS-langs">(Cantonese)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-cn" src="img/flags/cn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Chinese <span class="font-features-TTS-langs">(Simplified)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-cn" src="img/flags/cn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Mandarin
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-tw" src="img/flags/tw.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Chinese <span class="font-features-TTS-langs">(Taiwan)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Chhattisgarhi <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>


<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-hr" src="img/flags/hr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Croatian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-cz" src="img/flags/cz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Czech
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-dk" src="img/flags/dk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Danish
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Dogri <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-nl" src="img/flags/nl.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Dutch</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-be" src="img/flags/be.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Dutch <span class="font-features-TTS-langs">(Belgium)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-us" src="img/flags/us.png" />

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-au" src="img/flags/au.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Australia)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-gb" src="img/flags/gb.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(UK)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-ca" src="img/flags/ca.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Canada)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-hk" src="img/flags/hk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Hong Kong)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-ie" src="img/flags/ie.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Ireland)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ke" src="img/flags/ke.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Kenya)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-nz" src="img/flags/nz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(New Zealand)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ng" src="img/flags/ng.png" />

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Nigeria)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-ph" src="img/flags/ph.png" />

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Philippines)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-sg" src="img/flags/sg.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Singapore)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-tz" src="img/flags/tz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(Tanzania)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-za" src="img/flags/za.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    English <span class="font-features-TTS-langs">(South Africa)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ee" src="img/flags/ee.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Estonian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ph" src="img/flags/ph.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Filipino
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-fi" src="img/flags/fi.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Finnish
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-fr" src="img/flags/fr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    French
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-be" src="img/flags/be.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    French <span class="font-features-TTS-langs">(Belgium)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ca" src="img/flags/ca.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    French <span class="font-features-TTS-langs">(Canada)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ch" src="img/flags/ch.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    French <span class="font-features-TTS-langs">(Switzerland)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-es" src="img/flags/es.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Galician <span class="font-features-TTS-langs">(Spain)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ge" src="img/flags/ge.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Georgian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-de" src="img/flags/de.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    German 
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-at" src="img/flags/at.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    German <span class="font-features-TTS-langs">(Austria)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ch" src="img/flags/ch.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    German <span class="font-features-TTS-langs">(Switzerland)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-gr" src="img/flags/gr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Greek
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Gujarati <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-td" src="img/flags/td.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Hausa
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-il" src="img/flags/il.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Hebrew (US)
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Hindi</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-hu" src="img/flags/hu.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Hungarian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-is" src="img/flags/is.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Icelandic
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-id" src="img/flags/id.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Indonesian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-ie" src="img/flags/ie.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Irish
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-it" src="img/flags/it.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Italian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-jp" src="img/flags/jp.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Japanese
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-id" src="img/flags/id.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Javanese
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Kashmiri <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Kannada <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-kz" src="img/flags/kz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Kazakh <span class="font-features-TTS-langs">(Kazakhstan)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-kh" src="img/flags/kh.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Khmer <span class="font-features-TTS-langs">(Cambodia)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-kr" src="img/flags/kr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Korean
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-la" src="img/flags/la.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Lao
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-gr" src="img/flags/gr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Latin
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-lv" src="img/flags/lv.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Latvian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-lt" src="img/flags/lt.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Lithuanian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-mk" src="img/flags/mk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Macedonian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-my" src="img/flags/my.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Malay
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Malayalam <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-mt" src="img/flags/mt.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Maltese
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Marathi <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Manipuri <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-mn" src="img/flags/mn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Mongolian <span class="font-features-TTS-langs">(Mongolia)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-np" src="img/flags/np.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Nepali <span class="font-features-TTS-langs">(Nepal)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Nepali <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-no" src="img/flags/no.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Norwegian
  </div>
</button>


<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Odia <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-af" src="img/flags/af.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Pashto <span class="font-features-TTS-langs">(Afghanistan)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ir" src="img/flags/ir.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Persian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pl" src="img/flags/pl.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Polish
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pt" src="img/flags/pt.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Portuguese
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-br" src="img/flags/br.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Portuguese <span class="font-features-TTS-langs">(Brazil)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Punjabi <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ro" src="img/flags/ro.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Romanian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ru" src="img/flags/ru.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Russian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
     Sanskrit <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-rs" src="img/flags/rs.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Serbian
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Sindhi <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-lk" src="img/flags/lk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Sinhala <span class="font-features-TTS-langs">(Sri Lanka)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-sk" src="img/flags/sk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Slovak
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-si" src="img/flags/si.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Slovenian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-so" src="img/flags/so.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Somali
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-es" src="img/flags/es.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish 
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ar" src="img/flags/ar.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Argentina)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-bo" src="img/flags/bo.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Bolivia)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-cl" src="img/flags/cl.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Chile)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-co" src="img/flags/co.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Colombia)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-cr" src="img/flags/cr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Costa Rica)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-cu" src="img/flags/cu.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Cuba)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-do" src="img/flags/do.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Dominican Republic)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ec" src="img/flags/ec.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Ecuador)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
    <img class="fi fi-sv" src="img/flags/sv.png" />

  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(El Salvador)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
<img class="fi fi-gq" src="img/flags/gq.png" />

<div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Equatorial Guinea)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-gt" src="img/flags/gt.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Guatemala)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-hn" src="img/flags/hn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Honduras)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-mx" src="img/flags/mx.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Mexico)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ni" src="img/flags/ni.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Nicaragua)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pa" src="img/flags/pa.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Panama)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-py" src="img/flags/py.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Paraguay)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pe" src="img/flags/pe.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Peru)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pr" src="img/flags/pr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Puerto Rico)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-uy" src="img/flags/uy.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Uruguay)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-us" src="img/flags/us.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(US)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ve" src="img/flags/ve.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Spanish <span class="font-features-TTS-langs">(Venezuela)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-id" src="img/flags/id.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Sundanese
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ke" src="img/flags/ke.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Swahili <span class="font-features-TTS-langs">(Kenya)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-tz" src="img/flags/tz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Swahili <span class="font-features-TTS-langs">(Tanzania)</span>
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-se" src="img/flags/se.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Swedish
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Tamil 
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-my" src="img/flags/my.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Tamil
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-sg" src="img/flags/sg.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Tamil 
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-lk" src="img/flags/lk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Tamil
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Telugu <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-th" src="img/flags/th.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Thai <span class="font-features-TTS-langs">(Thailand)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-tr" src="img/flags/tr.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Turkish
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-ua" src="img/flags/ua.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Ukrainian
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-in" src="img/flags/in.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Urdu <span class="font-features-TTS-langs">(India)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-pk" src="img/flags/pk.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Urdu <span class="font-features-TTS-langs">(Pakistan)</span>
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-uz" src="img/flags/uz.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Uzbek
  </div>
</button>
<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-vn" src="img/flags/vn.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Vietnamese
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-gb-wls" src="img/flags/gb-wls.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Welsh
  </div>
</button>

<button
  class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
>
  <img class="fi fi-za" src="img/flags/za.png" />
  <div
    class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
  >
    Zulu
  </div>
</button>
    `;
});

//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Dogri
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Gujarati
//              </div>
//            </button>
//
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Kannada
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Kashmiri
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Malayalam
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Manipuri
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Marathi
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Nepali
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Odia
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Punjabi
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Sanskrit
//              </div>
//            </button>
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Sindhi
//              </div>
//            </button>
//
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Tamil
//              </div>
//            </button>
//
//            <button
//              class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton"
//            >
//              <span class="fi fi-in"></span>
//              <div
//                class="features__TextToSpeechWhiteArea__featuresLanguageButton__languageArea__languageButton__text"
//              >
//                Telugu
//              </div>
//            </button>
