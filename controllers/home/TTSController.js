const getSpeaker = require("../../utils/speakers");
const catchAsync = require("../../utils/catchAsync");
const { spawn } = require("node:child_process");
const fsExtra = require("fs-extra");

exports.TTSdeleteFiles = catchAsync(async (req, res, next) => {
  let dir = "public/audio/TTS";
  await fsExtra.emptyDir(dir);
  next();
});

exports.postAIText = catchAsync(async (req, res, next) => {
  const ollamaGenerateText = spawn("python", [
    "public/python/TTS_modules/ollama-magicwriter.py",
    req.body.AIcontentBox,
  ]);
  ollamaGenerateText.stdout.on("data", (data) => {
    data = data.toString();
    res.status(201).json({
      status: "success",
      data: {
        data,
      },
    });
  });
});

exports.postInputToSpeech = catchAsync(async (req, res, next) => {
  console.log("Language: " + req.body.Language);
  console.log("Flag: " + req.body.Flag);
  console.log("Speaker: " + req.body.Speaker);
  const referenceSpeaker = getSpeaker(req);
  console.log("refernceSpeaker: " + referenceSpeaker);
  console.log("speedRate: " + req.body.speedRate);
  if (!req.body.TTSBoxArea) {
    console.log("null input");

    res.status(201).json({
      status: "Failed",
    });
  } else {
    console.log(req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""));

    async function generalModelCall(model, reqBody, lang, speaker) {
      return new Promise((resolve, reject) => {
        let modelcall = "";
        if (model == "public/python/TTS_modules/coqui-EG-tts.py") {
          modelcall = spawn("python", [
            model,
            reqBody,
            lang,
            `public/audio/TTS/output.wav`,
            "public/python/AIModels/EGTTS-V0.1/config.json",
            "public/python/AIModels/EGTTS-V0.1/vocab.json",
            "public/python/AIModels/EGTTS-V0.1/",
            speaker,
          ]);
          // } else if (model == "public/python/TTS_modules/coquiApiSpeak.py") {
        } else if (model == "public/python/TTS_modules/coquiApiSpeak.py") {
          modelcall = spawn("python", [
            model,
            reqBody,
            lang,
            speaker,
            `public/audio/TTS/output.wav`,

          ]);
        } else if (model == "public/python/TTS_modules/kokoro-TTS.py") {
          modelcall = spawn("python", [
            model,
            reqBody,
            lang,
            speaker,

            `public/audio/TTS/output.wav`,
          ]);
        } else if (model == "public/python/TTS_modules/coqui-urdu-xtts.py") {
          modelcall = spawn("public/python/urduTTSenv/bin/python", [
            model,
            reqBody,
            lang,
            speaker,
            `public/audio/TTS/output.wav`,
            "public/python/AIModels/XTTS-v2-Urdu-FT/model.pth",
            "public/python/AIModels/XTTS-v2-Urdu-FT/config.json",
            "public/python/AIModels/XTTS-v2-Urdu-FT/vocab.json",
          ]);
        } else if (model == "public/python/TTS_modules/parler-tts.py") {
          modelcall = spawn("public/python/parlerenv/bin/python3", [
            model,
            reqBody,
            speaker,
            `public/audio/TTS/output.wav`,
          ]);
        } else if (model == "public/python/TTS_modules/edge-tts.py") {
          modelcall = spawn("python", [
            model,
            reqBody,
            speaker,
            String(req.body.speedRate),
            `public/audio/TTS/output.wav`,
          ]);
        }

        modelcall.stdout.on("data", (data) => {
          console.log("EGTTSModelCall data: " + data);
        });
        modelcall.stderr.on("data", (data) => {
          console.error(`Python stderr: ${data}`);
        });

        modelcall.on("close", (code) => {
          if (code === 0) {
            resolve("Process completed successfully!");
          } else {
            reject(new Error(`Process exited with code ${code}`));
          }
        });

        modelcall.on("error", (err) => {
          reject(new Error(`Failed to start Python process: ${err.message}`));
        });
      });
    }

    if (
      req.body.Language == "" ||
      req.body.Language == "English" ||
      req.body.Language == "English (UK)" ||
      req.body.Language == "English (Australia)" ||
      req.body.Language == "English (Canada)" ||
      req.body.Language == "English (Hong Kong)" ||
      req.body.Language == "English (India)" ||
      req.body.Language == "English (Ireland)" ||
      req.body.Language == "English (Kenya)" ||
      req.body.Language == "English (New Zealand)" ||
      req.body.Language == "English (Nigeria)" ||
      req.body.Language == "English (Philippines)" ||
      req.body.Language == "English (Singapore)" ||
      req.body.Language == "English (Tanzania)" ||
      req.body.Language == "English (South Africa)"
    ) {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "en",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-af_heart" ||
        req.body.Speaker == "K-af_alloy" ||
        req.body.Speaker == "K-af_aoede" ||
        req.body.Speaker == "K-af_bella" ||
        req.body.Speaker == "K-af_jessica" ||
        req.body.Speaker == "K-af_kore" ||
        req.body.Speaker == "K-af_nicole" ||
        req.body.Speaker == "K-af_nova" ||
        req.body.Speaker == "K-af_river" ||
        req.body.Speaker == "K-af_sarah" ||
        req.body.Speaker == "K-af_sky" ||
        req.body.Speaker == "K-am_adam" ||
        req.body.Speaker == "K-am_echo" ||
        req.body.Speaker == "K-am_eric" ||
        req.body.Speaker == "K-am_fenrir" ||
        req.body.Speaker == "K-am_liam" ||
        req.body.Speaker == "K-am_michael" ||
        req.body.Speaker == "K-am_onyx" ||
        req.body.Speaker == "K-am_puck" ||
        req.body.Speaker == "K-am_santa"
      ) {
        if (req.body.Flag == "fi-us") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "a",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-bf_alice" ||
        req.body.Speaker == "K-bf_emma" ||
        req.body.Speaker == "K-bf_isabella" ||
        req.body.Speaker == "K-bf_lily" ||
        req.body.Speaker == "K-bm_daniel" ||
        req.body.Speaker == "K-bm_fable" ||
        req.body.Speaker == "K-bm_george" ||
        req.body.Speaker == "K-bm_lewis"
      ) {
        if (req.body.Flag == "fi-gb") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "b",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Thoma" ||
        req.body.Speaker == "Mary" ||
        req.body.Speaker == "Swapna" ||
        req.body.Speaker == "Dinesh" ||
        req.body.Speaker == "Meera" ||
        req.body.Speaker == "Jatin" ||
        req.body.Speaker == "Aakash" ||
        req.body.Speaker == "Sneha" ||
        req.body.Speaker == "Kabir" ||
        req.body.Speaker == "Tisha" ||
        req.body.Speaker == "Chingkhei" ||
        req.body.Speaker == "Thoiba" ||
        req.body.Speaker == "Priya" ||
        req.body.Speaker == "Tarun" ||
        req.body.Speaker == "Gauri" ||
        req.body.Speaker == "Nisha" ||
        req.body.Speaker == "Raghav" ||
        req.body.Speaker == "Kavya" ||
        req.body.Speaker == "Ravi" ||
        req.body.Speaker == "Vikas" ||
        req.body.Speaker == "Riya"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/parler-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (req.body.Speaker == "E-Neerja" || req.body.Speaker == "E-Prabhat") {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Ana" ||
        req.body.Speaker == "E-Aria" ||
        req.body.Speaker == "E-Christopher" ||
        req.body.Speaker == "E-Eric" ||
        req.body.Speaker == "E-Guy" ||
        req.body.Speaker == "E-Jenny" ||
        req.body.Speaker == "E-Michelle" ||
        req.body.Speaker == "E-Roger" ||
        req.body.Speaker == "E-Steffan" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-us") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Libby" ||
        req.body.Speaker == "E-Maisie" ||
        req.body.Speaker == "E-Ryan" ||
        req.body.Speaker == "E-Sonia" ||
        req.body.Speaker == "E-Thomas"
      ) {
        if (req.body.Flag == "fi-gb") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Liam" ||
        req.body.Speaker == "E-Clara"
      ) {
        if (req.body.Flag == "fi-ca") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-William" ||
        req.body.Speaker == "E-Natasha"
      ) {
        if (req.body.Flag == "fi-au") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Sam" ||
        req.body.Speaker == "E-Yan"
      ) {
        if (req.body.Flag == "fi-hk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Connor" ||
        req.body.Speaker == "E-Emily"
      ) {
        if (req.body.Flag == "fi-ie") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Asilia" ||
        req.body.Speaker == "E-Chilemba"
      ) {
        if (req.body.Flag == "fi-ke") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Mitchell" ||
        req.body.Speaker == "E-Molly"
      ) {
        if (req.body.Flag == "fi-nz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Abeo" ||
        req.body.Speaker == "E-Ezinne"
      ) {
        if (req.body.Flag == "fi-ng") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Rosa" ||
        req.body.Speaker == "E-James"
      ) {
        if (req.body.Flag == "fi-ph") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Wayne" ||
        req.body.Speaker == "E-Luna"
      ) {
        if (req.body.Flag == "fi-sg") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Elimu" ||
        req.body.Speaker == "E-Imani"
      ) {
        if (req.body.Flag == "fi-tz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Leah" ||
        req.body.Speaker == "E-Luke"
      ) {
        if (req.body.Flag == "fi-za") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Arabic (Egypt)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Salma" ||
        req.body.Speaker == "E-Shakir" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-eg") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      //if (
      //  req.body.Speaker == "default" ||
      //  req.body.Speaker == "Musk" ||
      //  req.body.Speaker == "Snoop" ||
      //  req.body.Speaker == "DiCaprio" ||
      //  req.body.Speaker == "Obama" ||
      //  req.body.Speaker == "Vin Diesel" ||
      //  req.body.Speaker == "Adam" ||
      //  req.body.Speaker == "Alice" ||
      //  req.body.Speaker == "Antoni" ||
      //  req.body.Speaker == "Arnold" ||
      //  req.body.Speaker == "Bill" ||
      //  req.body.Speaker == "Brian" ||
      //  req.body.Speaker == "Charlie" ||
      //  req.body.Speaker == "Charlotte" ||
      //  req.body.Speaker == "Chris" ||
      //  req.body.Speaker == "Clyde" ||
      //  req.body.Speaker == "Daniel" ||
      //  req.body.Speaker == "Dave" ||
      //  req.body.Speaker == "Domi" ||
      //  req.body.Speaker == "Dorothy" ||
      //  req.body.Speaker == "Drew" ||
      //  req.body.Speaker == "Elli" ||
      //  req.body.Speaker == "Emily" ||
      //  req.body.Speaker == "Ethan_whisper" ||
      //  req.body.Speaker == "Fin" ||
      //  req.body.Speaker == "Freya" ||
      //  req.body.Speaker == "George" ||
      //  req.body.Speaker == "Gigi" ||
      //  req.body.Speaker == "Giovanni" ||
      //  req.body.Speaker == "Glinda" ||
      //  req.body.Speaker == "Grace" ||
      //  req.body.Speaker == "Harry" ||
      //  req.body.Speaker == "James" ||
      //  req.body.Speaker == "Jeremy" ||
      //  req.body.Speaker == "Jessie" ||
      //  req.body.Speaker == "Joseph" ||
      //  req.body.Speaker == "Josh" ||
      //  req.body.Speaker == "Liam" ||
      //  req.body.Speaker == "Lily" ||
      //  req.body.Speaker == "Matthew" ||
      //  req.body.Speaker == "Michael" ||
      //  req.body.Speaker == "Mimi" ||
      //  req.body.Speaker == "Nicole_whisper" ||
      //  req.body.Speaker == "Patrick" ||
      //  req.body.Speaker == "Paul" ||
      //  req.body.Speaker == "Rachel" ||
      //  req.body.Speaker == "Sam" ||
      //  req.body.Speaker == "Sarah" ||
      //  req.body.Speaker == "Serena" ||
      //  req.body.Speaker == "Thomas" ||
      //  req.body.Speaker == "Haytham"
      //) {
      //  const result = await generalModelCall(
      //    "public/python/TTS_modules/coqui-EG-tts.py",
      //    req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
      //    "ar",
      //    referenceSpeaker
      //  );
      //  res.status(201).send("Process finished successfully!");
      //}
    } else if (req.body.Language == "Japanese") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "ja",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-jf_alpha" ||
        req.body.Speaker == "K-jf_gongitsune" ||
        req.body.Speaker == "K-jf_nezumi" ||
        req.body.Speaker == "K-jf_tebukuro" ||
        req.body.Speaker == "K-jm_kumo"
      ) {
        if (req.body.Flag == "fi-jp") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "j",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Keita" ||
        req.body.Speaker == "E-Nanami" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-jp") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "es",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-ef_dora" ||
        req.body.Speaker == "K-em_alex" ||
        req.body.Speaker == "K-em_santa"
      ) {
        if (req.body.Flag == "fi-es") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "e",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "French") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "fr",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (req.body.Speaker == "default" || req.body.Speaker == "K-ff_siwis") {
        if (req.body.Flag == "fi-fr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "f",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Denise" ||
        req.body.Speaker == "E-Eloise" ||
        req.body.Speaker == "E-Henri" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Chinese (Simplified)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "zh-cn",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Xiaoxiao" ||
        req.body.Speaker == "E-Xiaoyi" ||
        req.body.Speaker == "E-Yunjian" ||
        req.body.Speaker == "E-Yunxi" ||
        req.body.Speaker == "E-Yunxia" ||
        req.body.Speaker == "E-Yunyang" ||
        req.body.Speaker == "E-liaoning-Xiaobei" ||
        req.body.Speaker == "E-shaanxi-Xiaoni" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-cn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Mandarin") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-zf_xiaobei" ||
        req.body.Speaker == "K-zf_xiaoni" ||
        req.body.Speaker == "K-zf_xiaoxiao" ||
        req.body.Speaker == "K-zf_xiaoyi" ||
        req.body.Speaker == "K-zm_yunjian" ||
        req.body.Speaker == "K-zm_yunxi" ||
        req.body.Speaker == "K-zm_yunxia" ||
        req.body.Speaker == "K-zm_yunyang"
      ) {
        if (req.body.Flag == "fi-cn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "z",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Chinese (Cantonese)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-HiuGaai" ||
        req.body.Speaker == "E-HiuMaan" ||
        req.body.Speaker == "E-WanLung" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Chinese (Taiwan)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-HsiaoChen" ||
        req.body.Speaker == "E-HsiaoYu" ||
        req.body.Speaker == "E-YunJhe" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tw") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Portuguese") {
      if (req.body.Flag == "fi-pt") {
        if (
          req.body.Speaker == "default" ||
          req.body.Speaker == "Musk" ||
          req.body.Speaker == "Snoop" ||
          req.body.Speaker == "DiCaprio" ||
          req.body.Speaker == "Obama" ||
          req.body.Speaker == "Vin Diesel" ||
          req.body.Speaker == "Adam" ||
          req.body.Speaker == "Alice" ||
          req.body.Speaker == "Antoni" ||
          req.body.Speaker == "Arnold" ||
          req.body.Speaker == "Bill" ||
          req.body.Speaker == "Brian" ||
          req.body.Speaker == "Charlie" ||
          req.body.Speaker == "Charlotte" ||
          req.body.Speaker == "Chris" ||
          req.body.Speaker == "Clyde" ||
          req.body.Speaker == "Daniel" ||
          req.body.Speaker == "Dave" ||
          req.body.Speaker == "Domi" ||
          req.body.Speaker == "Dorothy" ||
          req.body.Speaker == "Drew" ||
          req.body.Speaker == "Elli" ||
          req.body.Speaker == "Emily" ||
          req.body.Speaker == "Ethan_whisper" ||
          req.body.Speaker == "Fin" ||
          req.body.Speaker == "Freya" ||
          req.body.Speaker == "George" ||
          req.body.Speaker == "Gigi" ||
          req.body.Speaker == "Giovanni" ||
          req.body.Speaker == "Glinda" ||
          req.body.Speaker == "Grace" ||
          req.body.Speaker == "Harry" ||
          req.body.Speaker == "James" ||
          req.body.Speaker == "Jeremy" ||
          req.body.Speaker == "Jessie" ||
          req.body.Speaker == "Joseph" ||
          req.body.Speaker == "Josh" ||
          req.body.Speaker == "Liam" ||
          req.body.Speaker == "Lily" ||
          req.body.Speaker == "Matthew" ||
          req.body.Speaker == "Michael" ||
          req.body.Speaker == "Mimi" ||
          req.body.Speaker == "Nicole_whisper" ||
          req.body.Speaker == "Patrick" ||
          req.body.Speaker == "Paul" ||
          req.body.Speaker == "Rachel" ||
          req.body.Speaker == "Sam" ||
          req.body.Speaker == "Sarah" ||
          req.body.Speaker == "Serena" ||
          req.body.Speaker == "Thomas" ||
          req.body.Speaker == "Bogdan" ||
          req.body.Speaker == "Dan" ||
          req.body.Speaker == "Noah" ||
          req.body.Speaker == "Newman – Narrator" ||
          req.body.Speaker == "Aaditya" ||
          req.body.Speaker == "Aaira" ||
          req.body.Speaker == "Aakash Aryan" ||
          req.body.Speaker == "Aaron" ||
          req.body.Speaker == "Abel Lz" ||
          req.body.Speaker == "Abrar Sabbah" ||
          req.body.Speaker == "Adam Stone" ||
          req.body.Speaker == "Adeline" ||
          req.body.Speaker == "Gggie" ||
          req.body.Speaker == "Agustin" ||
          req.body.Speaker == "Aida" ||
          req.body.Speaker == "Aimee" ||
          req.body.Speaker == "Al" ||
          req.body.Speaker == "Albert" ||
          req.body.Speaker == "Alejandro" ||
          //req.body.Speaker == "Alex Wright" ||
          req.body.Speaker == "Alexander Kensington" ||
          req.body.Speaker == "Alexandra" ||
          req.body.Speaker == "Alexandre Boutin" ||
          req.body.Speaker == "Alexis Lancaster" ||
          req.body.Speaker == "Allison" ||
          req.body.Speaker == "Alphavox" ||
          req.body.Speaker == "Amelia" ||
          req.body.Speaker == "Amit Gupta" ||
          req.body.Speaker == "Amrut Deshmukh" ||
          req.body.Speaker == "Amsdell" ||
          req.body.Speaker == "Amy Japanese" ||
          req.body.Speaker == "Ana Croatian" ||
          req.body.Speaker == "Ana Rita" ||
          req.body.Speaker == "Ana English" ||
          req.body.Speaker == "Anas" ||
          req.body.Speaker == "André" ||
          req.body.Speaker == "Andreas German" ||
          req.body.Speaker == "Andrew Smooth" ||
          req.body.Speaker == "Andy Acting" ||
          req.body.Speaker == "Angela Podcast" ||
          req.body.Speaker == "Aika - Animated" ||
          req.body.Speaker == "Anjali - Soothing" ||
          req.body.Speaker == "Anna Kim" ||
          req.body.Speaker == "Annie K" ||
          req.body.Speaker == "Anton Dark" ||
          req.body.Speaker == "Anton - Narrator" ||
          req.body.Speaker == "Antonio - Acting" ||
          req.body.Speaker == "Anushri - Natural" ||
          req.body.Speaker == "Apollo - Documentary" ||
          req.body.Speaker == "Apple - Quirky" ||
          req.body.Speaker == "Arabella - Narrator" ||
          req.body.Speaker == "Archer - Conversational" ||
          req.body.Speaker == "Arianna Huffington" ||
          req.body.Speaker == "Arthur - Energetic" ||
          req.body.Speaker == "Arthur - Acting" ||
          req.body.Speaker == "Ashar - Storyteller" ||
          req.body.Speaker == "Ashish - Hindi Storyteller" ||
          req.body.Speaker == "Ashley - Travel Agency" ||
          req.body.Speaker == "French - Storyteller" ||
          req.body.Speaker == "Audrey - French" ||
          req.body.Speaker == "Austin - Dramatic Narration" ||
          req.body.Speaker == "Autumn Veil - Warm" ||
          req.body.Speaker == "Ava - German" ||
          req.body.Speaker == "Avendro - Turkish" ||
          req.body.Speaker == "Ayesha - Energetic Indian" ||
          req.body.Speaker == "Oxley - Hardscrabble" ||
          req.body.Speaker == "Giffen - Confident" ||
          req.body.Speaker == "Balazs - Commentor" ||
          req.body.Speaker == "Balkanika - Slavic Narrator" ||
          req.body.Speaker == "Bárbara - Spanish" ||
          req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
          req.body.Speaker == "Beata Pro - Polish" ||
          req.body.Speaker == "Bee Ard - Clear" ||
          req.body.Speaker == "Belle - Conversational" ||
          req.body.Speaker == "belma - dynamic" ||
          req.body.Speaker == "ben - German" ||
          req.body.Speaker == "Benjamin - Deep" ||
          req.body.Speaker == "Benji - Calm" ||
          req.body.Speaker == "Beth - Gentle" ||
          req.body.Speaker == "Bob - English" ||
          req.body.Speaker == "Booker - Story Man" ||
          req.body.Speaker == "Borges" ||
          req.body.Speaker == "Boston Cob - Wicked" ||
          req.body.Speaker == "Boyd - Narrator" ||
          req.body.Speaker == "Bunty – Reel" ||
          req.body.Speaker == "Busy Bea - Corporate" ||
          req.body.Speaker == "Cal - Deep" ||
          req.body.Speaker == "Otman - Turkish Audioguide" ||
          req.body.Speaker == "Camille Martin - French" ||
          req.body.Speaker == "Can - Conversational" ||
          req.body.Speaker == "carla - children's story narrator" ||
          req.body.Speaker == "Carla - Conversational" ||
          req.body.Speaker == "carla - vsl" ||
          req.body.Speaker == "carla - whispery asmr" ||
          //req.body.Speaker == "Carla – Playful" ||
          req.body.Speaker == "carmelo la rosa - italian" ||
          req.body.Speaker == "carter the mountain king" ||
          req.body.Speaker == "carter's edge" ||
          req.body.Speaker == "carter motivational" ||
          req.body.Speaker == "carter sutra" ||
          req.body.Speaker == "casey - clean, crisp female voice" ||
          req.body.Speaker == "cassidy" ||
          req.body.Speaker == "cat - droll and dry" ||
          req.body.Speaker == "cavit p. - energetic" ||
          req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
          req.body.Speaker ==
            "celia kwentista - storyteller of children's stories" ||
          req.body.Speaker ==
            "charlie - bright and open narratives and stories" ||
          req.body.Speaker == "charmion - soft and husky" ||
          req.body.Speaker == "chelsea" ||
          req.body.Speaker == "chill phil vf – calm meditative narrator" ||
          req.body.Speaker == "chris basetta - audio books" ||
          //req.body.Speaker == "Chris Basetta – Social Media" ||
          req.body.Speaker == "chris brift" ||
          req.body.Speaker == "christian alexander" ||
          req.body.Speaker == "christian plasa - entertainment & tv" ||
          //req.body.Speaker == "Christian Plasa – Warm Voice" ||
          req.body.Speaker == "christian" ||
          req.body.Speaker == "christoffer weiss" ||
          req.body.Speaker == "christopher - friendly guy next door" ||
          req.body.Speaker == "christopher - old american" ||
          req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
          req.body.Speaker == "clara - relaxing" ||
          req.body.Speaker == "claudia whispers-spanish" ||
          req.body.Speaker == "clemens hartmann 3 - the narrator" ||
          req.body.Speaker == "clyde - vintage male radio announcer" ||
          req.body.Speaker == "cocky male villain voice" ||
          req.body.Speaker == "cody - energetic upbeat educato" ||
          req.body.Speaker == "conversational carl" ||
          req.body.Speaker == "conversational kaimil" ||
          req.body.Speaker == "cornelius" ||
          req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
          req.body.Speaker == "cowboy" ||
          req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
          req.body.Speaker == "dakota h" ||
          req.body.Speaker ==
            "damian - suspense - thrill - horror - tense - scary" ||
          req.body.Speaker == "dan - warm conversational" ||
          req.body.Speaker == "Daniel - news" ||
          req.body.Speaker == "daniela - friendly host" ||
          req.body.Speaker == "danielle - canadian narrator" ||
          req.body.Speaker == "danish khan - expressive old voice" ||
          req.body.Speaker == "darwin - mature suspense voice" ||
          req.body.Speaker == "david - american narrator" ||
          req.body.Speaker == "david - british documentary" ||
          req.body.Speaker == "david - british storyteller" ||
          req.body.Speaker == "david - epic movie trailer" ||
          req.body.Speaker == "david - gruff cowboy" ||
          req.body.Speaker == "david castlemore - newsreader and educator" ||
          req.body.Speaker == "david eclipse" ||
          req.body.Speaker == "david" ||
          req.body.Speaker == "david's audiobook - story telling generic" ||
          req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
          req.body.Speaker == "deep lax" ||
          req.body.Speaker == "deep ray – deep voice of god" ||
          req.body.Speaker ==
            "delia – professional radio romanian female voice" ||
          req.body.Speaker == "demon monster" ||
          req.body.Speaker == "derin roman – epic, dark, powerful" ||
          req.body.Speaker == "devi – clear hindi pronunciation" ||
          req.body.Speaker == "diana – smooth audio books" ||
          req.body.Speaker == "dimi" ||
          req.body.Speaker == "dmitry" ||
          req.body.Speaker == "doacast" ||
          req.body.Speaker == "dodong macoy – the cebuano advertising" ||
          //req.body.Speaker == "Doga" ||
          req.body.Speaker == "donovan" ||
          req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
          req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
          req.body.Speaker == "drew – deep, soothing, guided meditation" ||
          req.body.Speaker == "dyego noticias" ||
          req.body.Speaker == "edward – british, dark, seductive, low" ||
          req.body.Speaker == "Edward Narrator" ||
          req.body.Speaker == "Efrayn - Spanish" ||
          req.body.Speaker == "Elena – stories and narrations" ||
          req.body.Speaker == "elias – social media, podcasts" ||
          req.body.Speaker == "Ember – energetic confident protagonist" ||
          req.body.Speaker == "Emilia – german narrator" ||
          req.body.Speaker == "Emilie Lacroix" ||
          req.body.Speaker == "Emily – whisper" ||
          req.body.Speaker == "Emma – adorable and upbeat" ||
          req.body.Speaker == "Emma Taylor" ||
          req.body.Speaker == "Emma - Dutch" ||
          req.body.Speaker == "English – French accent narration" ||
          req.body.Speaker == "Enrique Mondragón" ||
          req.body.Speaker == "Eric – pro narrator" ||
          req.body.Speaker == "Eryn – American Southern, casual & fun" ||
          req.body.Speaker == "Eryn – natural conversational" ||
          req.body.Speaker == "Faiq – Standard Hindi" ||
          req.body.Speaker == "Father Christmas – magical storyteller" ||
          req.body.Speaker ==
            "Feelam Mac – feeling Amerikano English narrator" ||
          req.body.Speaker == "Fefa Ini" ||
          req.body.Speaker == "Felicity – young and well-spoken" ||
          req.body.Speaker == "Felix – smooth German chaos" ||
          req.body.Speaker == "Fernando Martinez" ||
          req.body.Speaker == "Finnegan – exciting children’s stories" ||
          req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
          //req.body.Speaker == "Francesca’s Secret" ||
          req.body.Speaker == "Francesco – premium" ||
          req.body.Speaker == "Francesco - Italian" ||
          req.body.Speaker == "Frank – warm, intimate narrator" ||
          req.body.Speaker == "Frederick – calm & soothing meditation" ||
          req.body.Speaker == "Frederick Surrey" ||
          req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
          req.body.Speaker == "Gareth – clear & grounded narration" ||
          req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
          req.body.Speaker == "Géza B." ||
          req.body.Speaker == "Ghizlane" ||
          req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
          req.body.Speaker == "Gianp – narrative storytelling" ||
          req.body.Speaker == "Gianp – news & documentary" ||
          req.body.Speaker == "Gianp – social media & ads" ||
          req.body.Speaker == "Giovanni Rossi – giovane" ||
          req.body.Speaker == "God – divine narrator" ||
          req.body.Speaker == "Grandpa Georg – funny & gruff" ||
          req.body.Speaker == "Grandpa Spuds Oxley" ||
          req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
          req.body.Speaker == "Gregory – tech reviewer & social media" ||
          req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
          req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
          req.body.Speaker == "Guillaume – French narration & voiceover" ||
          req.body.Speaker == "Gulab – mature, narrative voice" ||
          req.body.Speaker == "Guru – rich, bass Hindi voice" ||
          req.body.Speaker == "Hale – great for commercials!" ||
          req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
          req.body.Speaker == "Halley – friendly & expressive" ||
          req.body.Speaker == "Hamid – professional & sincere" ||
          req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
          req.body.Speaker == "Hans Kraft – efficient & direct" ||
          req.body.Speaker == "Hans C. – articulate & confident" ||
          req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
          req.body.Speaker == "Haseeb – Canadian French" ||
          req.body.Speaker == "Haseeb – Canadian narration" ||
          req.body.Speaker == "Haven Sands – warm & soothing" ||
          req.body.Speaker == "Haytham – conversational tone" ||
          req.body.Speaker == "Haytham – professional narrative" ||
          req.body.Speaker == "Health News – narrator" ||
          req.body.Speaker == "Helena – kids' storyteller" ||
          req.body.Speaker == "Brad – clear documentary narrator" ||
          req.body.Speaker == "Brad – happy to help" ||
          req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
          req.body.Speaker == "Brad – your favorite boyfriend" ||
          req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
          req.body.Speaker == "Hinata – gentle & expressive" ||
          req.body.Speaker == "Hiro Satake – confident & composed" ||
          req.body.Speaker == "Hope – corporate training voice" ||
          req.body.Speaker == "Hope – natural conversations" ||
          req.body.Speaker == "Hope – smooth talker" ||
          req.body.Speaker == "Hope – soothing narrator" ||
          req.body.Speaker == "Hope – the podcaster" ||
          req.body.Speaker == "Hope – the storyteller" ||
          req.body.Speaker == "Hope – upbeat and clear" ||
          req.body.Speaker == "Hope – your conversational bestie" ||
          req.body.Speaker == "Huyen – warm & articulate" ||
          req.body.Speaker == "Hyuk – modern & composed" ||
          req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
          req.body.Speaker == "Ingmar – intimately mysterious" ||
          req.body.Speaker == "Irem – composed & modern" ||
          req.body.Speaker == "Iris – romantic tone" ||
          req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
          req.body.Speaker == "Isla – calm & articulate" ||
          req.body.Speaker == "Ivy – free spirit" ||
          req.body.Speaker == "Ivy – alluring tone" ||
          req.body.Speaker == "J. Bengt – audiobook narrator" ||
          req.body.Speaker == "J – classic audiobook narrator" ||
          req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
          req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
          req.body.Speaker == "Jaime Fregoso – professional announcer" ||
          req.body.Speaker == "Jaime – tu locutor online" ||
          req.body.Speaker == "Jamahal – smooth & soulful" ||
          req.body.Speaker == "James – husky & engaging" ||
          req.body.Speaker == "James – narrative & story" ||
          req.body.Speaker == "James – serious & grim" ||
          req.body.Speaker == "James – native Dutch voice" ||
          req.body.Speaker == "James Gao – confident & articulate" ||
          req.body.Speaker == "Jameson – guided meditation" ||
          req.body.Speaker == "Jan – kind & gentle" ||
          req.body.Speaker == "Jan – comforting tone" ||
          req.body.Speaker == "Jane – audiobook narrator" ||
          req.body.Speaker == "Jane Doe – soft tone" ||
          req.body.Speaker == "Jann – Flemish voice" ||
          req.body.Speaker == "Janvi – expressive Indian voice" ||
          req.body.Speaker == "Jawid Iqbal – professional tone" ||
          req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
          req.body.Speaker == "Jay – proper Mancunian" ||
          req.body.Speaker == "Jay – soft & introspective" ||
          req.body.Speaker == "Jayce – modern tone" ||
          req.body.Speaker == "Jaysoft – gentle tone" ||
          req.body.Speaker == "Jean Petit – youthful French energy" ||
          req.body.Speaker == "Jeevan – expressive Indian voice" ||
          req.body.Speaker == "Jeff – clear & professional" ||
          req.body.Speaker == "Jenna – warm & articulate" ||
          req.body.Speaker == "Jenny – upbeat corporate" ||
          req.body.Speaker == "Jerry – corporate narrator" ||
          req.body.Speaker == "Jerry – calm & soothing" ||
          req.body.Speaker == "Jerry – presenter & announcer" ||
          req.body.Speaker == "Jerry B. – storyteller & documentary" ||
          req.body.Speaker == "Jerry B. – evil & horror narrator" ||
          req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
          req.body.Speaker == "Jerry B. – energetic tags & promos" ||
          req.body.Speaker == "Jerry Beharry – conversational" ||
          req.body.Speaker == "Jerry – default professional" ||
          req.body.Speaker == "Jessica – character & animation" ||
          req.body.Speaker == "Jessy – bright & friendly" ||
          req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
          req.body.Speaker == "Jhenny – meditation & affirmations" ||
          req.body.Speaker == "Jhenny – calm, soft & sweet" ||
          req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
          req.body.Speaker == "Joel – poetic recital" ||
          req.body.Speaker == "Joey – upbeat news host" ||
          req.body.Speaker == "John Doe – deep & cinematic" ||
          req.body.Speaker == "John Doe – calm, clear, & steady" ||
          req.body.Speaker == "John Doe – gentle & compassionate" ||
          req.body.Speaker == "John Shaw – polite customer care" ||
          req.body.Speaker == "Johnny Boy – action movie voice" ||
          req.body.Speaker == "Johnny Kid – serious & youthful" ||
          req.body.Speaker == "Jonas – calm Swedish explainer" ||
          req.body.Speaker == "José Borda – deep & resonant" ||
          req.body.Speaker == "José Borda – expressive & emotional" ||
          req.body.Speaker == "Josh T. – clear & casual professional" ||
          req.body.Speaker == "Juan Carlos – narrative warmth" ||
          req.body.Speaker == "Juan Manuel – steady & sincere" ||
          req.body.Speaker == "Julian – classic British presence" ||
          req.body.Speaker == "Juniper – quirky & cheerful" ||
          req.body.Speaker == "Jurek – warm & melodic narrator" ||
          req.body.Speaker == "Jusuf – Balkan storyteller" ||
          req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
          req.body.Speaker == "Kade Murdock – modern & confident" ||
          req.body.Speaker == "Kai – calm, modern narrator" ||
          req.body.Speaker == "Kallixis – monstrous & deep" ||
          req.body.Speaker == "Kanika – relatable Hindi voice" ||
          req.body.Speaker == "Kanika – cozy late-night storyteller" ||
          req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
          req.body.Speaker == "Karl – calm, professional presence" ||
          req.body.Speaker == "Karl – poised & trustworthy narrator" ||
          req.body.Speaker == "Kassandra – Seer & Oracle" ||
          req.body.Speaker == "Katie – English customer support tone" ||
          req.body.Speaker == "Kayla – urban & casual tone" ||
          req.body.Speaker == "Kishan – authoritative narrator" ||
          req.body.Speaker == "Knox – dark, cinematic grit" ||
          req.body.Speaker == "Koko – teenage dramatist" ||
          req.body.Speaker == "Kaimil – casual & conversational" ||
          req.body.Speaker == "Krishna – energetic Hindi voice" ||
          req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
          req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
          req.body.Speaker == "Kuya Jerry – student storyteller" ||
          req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
          req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
          req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
          req.body.Speaker == "KW Smith – mellow bass narrator" ||
          req.body.Speaker == "Kylee – modern & upbeat narrator" ||
          req.body.Speaker == "Labhaoise – Irish narrator voice" ||
          req.body.Speaker == "Laksh – young & emotional" ||
          req.body.Speaker == "Lana – meditation & mindfulness guide" ||
          req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
          req.body.Speaker == "Lavender – nurturing educator voice" ||
          req.body.Speaker == "Lavish – bedtime storyteller" ||
          req.body.Speaker == "Lax – laid-back lifestyle voice" ||
          req.body.Speaker == "Lea – explainer & instructor voice" ||
          req.body.Speaker == "Lea – warm & clear explainer" ||
          req.body.Speaker == "Lee – Aussie narrator voice" ||
          req.body.Speaker == "Leo – energetic Hindi narrator" ||
          req.body.Speaker == "Leo – energetic Indian voice" ||
          req.body.Speaker == "Léo – Québec French narrator" ||
          req.body.Speaker == "Leo – Spanish kid character voice" ||
          req.body.Speaker == "Leon – fiction & fantasy narrator" ||
          req.body.Speaker == "Leoni – elegant narrative voice" ||
          req.body.Speaker == "Leonie – graceful & introspective" ||
          req.body.Speaker == "Liberty X – stylish AI voice" ||
          req.body.Speaker == "Lilith – demon queen & dark seductress" ||
          req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
          req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
          req.body.Speaker == "Lizy – young & sophisticated narrator" ||
          req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
          req.body.Speaker == "Locução – Brazilian promo voice" ||
          req.body.Speaker == "Louisa – professional & composed voice" ||
          req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
          req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
          req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
          req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
          req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
          req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
          req.body.Speaker == "Lumina – clear & natural narrator" ||
          req.body.Speaker == "Luna – mysterious & lyrical voice" ||
          req.body.Speaker == "Lutz – chuckling & giggly voice" ||
          req.body.Speaker == "Lyla – Victorian British voice" ||
          req.body.Speaker == "Maciek – friendly & modern narrator" ||
          req.body.Speaker ==
            "Mademoiselle French – cultured French narrator" ||
          req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
          req.body.Speaker ==
            "Mademoiselle French – conversational French voice" ||
          req.body.Speaker ==
            "Mademoiselle French – institutional French voice" ||
          req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
          req.body.Speaker == "Madsri – friendly Tamil voice" ||
          req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
          req.body.Speaker == "Hungarian Male – calm native narrator" ||
          req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
          req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
          req.body.Speaker ==
            "Makito – playful Tagalog/Filipino mascot voice" ||
          req.body.Speaker == "Malena – romantic tango-style narrator" ||
          req.body.Speaker == "Manav – husky & conversational narrator" ||
          req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
          req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
          req.body.Speaker == "Marcel – suave & stylish French voice" ||
          req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
          req.body.Speaker == "Marie – warm & articulate narrator" ||
          req.body.Speaker == "Mark – conversational AI voice" ||
          req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
          req.body.Speaker ==
            "Markus Kästler – documentary & podcast narrator" ||
          req.body.Speaker ==
            "Martin Dupont – charming & reflective French voice" ||
          req.body.Speaker ==
            "Martin Dupont – intimate & poetic French voice" ||
          req.body.Speaker ==
            "Martin Dupont – profound & reflective narrator" ||
          req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
          req.body.Speaker == "Martin Osborne – refined British narrator" ||
          req.body.Speaker ==
            "Martin Osborne – polished & authoritative voice" ||
          req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
          req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
          req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
          req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
          req.body.Speaker == "Matthew – casual & clear American voice" ||
          req.body.Speaker ==
            "Matthew Schmitz – reflective & exploratory narrator" ||
          req.body.Speaker ==
            "Matthew Schmitz – gritty & complex character voice" ||
          req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
          req.body.Speaker ==
            "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
          req.body.Speaker ==
            "Matthew Schmitz – warm & professional narrator" ||
          req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
          req.body.Speaker ==
            "Matthew Schmitz – wise & nostalgic storyteller" ||
          req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
          req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
          req.body.Speaker ==
            "Matthew Schmitz – whispering spirit of gentle calm" ||
          req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
          req.body.Speaker == "Mauricio – global English narrator" ||
          req.body.Speaker == "Mauricio – confident & engaging narrator" ||
          req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
          req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
          req.body.Speaker ==
            "Medraut – theatrical villain & sardonic sovereign" ||
          req.body.Speaker == "Meera – conversational Tamil narrator" ||
          req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
          req.body.Speaker ==
            "Mexitony – energetic & vibrant Mexican narrator" ||
          req.body.Speaker == "Mía Evans – polished & confident narrator" ||
          req.body.Speaker == "Mía García – informative & composed narrator" ||
          req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
          req.body.Speaker ==
            "Michael C. Vincent – cinematic & authoritative voice" ||
          req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
          req.body.Speaker == "Michael – grounded & confident narrator" ||
          req.body.Speaker ==
            "Mike L – Romanian narrator for VO, radio & audiobooks" ||
          req.body.Speaker == "Mila – elegant & refined narrator" ||
          req.body.Speaker == "Milena – warm & clear explainer voice" ||
          req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
          req.body.Speaker == "Milo – calm & meditative narrator" ||
          req.body.Speaker == "Miranda – confident & polished narrator" ||
          req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
          req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
          req.body.Speaker == "Miz – bold & character-driven narrator" ||
          req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
          req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
          req.body.Speaker == "Mona – graceful & articulate narrator" ||
          req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
          req.body.Speaker ==
            "Monika Sogam – suspense & horror storyteller (Hindi)" ||
          req.body.Speaker ==
            "Monika Sogam – versatile Hindi-English narrator" ||
          req.body.Speaker == "Monsieur – elegant French narrator" ||
          req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
          req.body.Speaker ==
            "Mortimer Folchart – professional audiobook narrator" ||
          req.body.Speaker == "Motivational Coach – bold leadership voice" ||
          req.body.Speaker ==
            "Muhammad Umm – grounded & heartfelt storyteller" ||
          req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
          req.body.Speaker == "Mylène – conversational French narrator" ||
          req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
          req.body.Speaker == "Nadia – clear & professional narrator" ||
          req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
          req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
          req.body.Speaker ==
            "Nassim – clear & global-ready corporate narrator" ||
          req.body.Speaker == "Natasha – gentle & meditative narrator" ||
          req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
          req.body.Speaker == "Nelz – calm & supportive voice guide" ||
          req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
          req.body.Speaker ==
            "Nathaniel C. – deep British voice of distinction" ||
          req.body.Speaker == "Nayva – expressive audiobook narrator" ||
          req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
          req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
          req.body.Speaker == "Neel – expressive multilingual narrator" ||
          req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
          req.body.Speaker ==
            "Nichalia – warm, articulate & compassionate voice" ||
          req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
          req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
          req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
          req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
          req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
          req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
          req.body.Speaker ==
            "Ninoska – friendly voice in Latin American Spanish" ||
          req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
          req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
          req.body.Speaker == "Nova – kind & caring companion voice" ||
          req.body.Speaker ==
            "Oliver Haddington – refined British voice of elegance" ||
          req.body.Speaker ==
            "Oliver – poised and clear conversational narrator" ||
          req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
          req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
          req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
          req.body.Speaker == "Otani – cinematic & articulate narrator" ||
          req.body.Speaker == "Otto – cheerful German neighbor voice" ||
          req.body.Speaker == "Otto – animated & playful German character" ||
          req.body.Speaker ==
            "Oxley – sinister and calculating villain voice" ||
          req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
          req.body.Speaker ==
            "Parker Springfield – professional broadcast narrator" ||
          req.body.Speaker == "Patrick – expressive Irish storyteller" ||
          req.body.Speaker == "Patrick – German voice with storyteller charm" ||
          req.body.Speaker ==
            "Patrick – clear & friendly international voice" ||
          req.body.Speaker ==
            "Pauline – engaging & friendly Australian narrator" ||
          req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
          req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
          req.body.Speaker == "Peter – confident & friendly product narrator" ||
          req.body.Speaker ==
            "Peter Hartlapp – polished German voice actor & host" ||
          req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
          req.body.Speaker == "Peter – clear & conversational narrator" ||
          req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
          req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
          req.body.Speaker == "Pochology – warm & conversational storyteller" ||
          req.body.Speaker == "Prakash – steady & relatable storyteller" ||
          req.body.Speaker ==
            "Pratima – easygoing & conversational Hindi voice" ||
          req.body.Speaker ==
            "Prinz Pricklig – sparkling, whispery magic voice" ||
          req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
          req.body.Speaker ==
            "Pro Narrator – expressive & masterful storyteller" ||
          req.body.Speaker ==
            "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
          req.body.Speaker ==
            "Putri Maharani – graceful & culturally warm narrator" ||
          req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
          req.body.Speaker ==
            "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
          req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
          req.body.Speaker == "Raju – human-like customer support voice" ||
          req.body.Speaker == "Raju – warm & relatable Indian voice" ||
          req.body.Speaker ==
            "Ramaa – energetic & conversational Tamil voice" ||
          req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
          req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
          req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
          req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
          req.body.Speaker ==
            "RedGlasses – upbeat & charismatic voiceover pro" ||
          req.body.Speaker ==
            "Regan – polished & neutral Mid-Atlantic narrator" ||
          req.body.Speaker ==
            "Regina Martin – elegant & professional narrator" ||
          req.body.Speaker ==
            "Reginald – chilling & aristocratic villain voice" ||
          req.body.Speaker ==
            "Retro Radio Man – vintage transatlantic narrator" ||
          req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
          req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
          req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
          req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
          req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
          req.body.Speaker ==
            "Robert – professional & focused business narrator" ||
          req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
          req.body.Speaker ==
            "Ron Mabuhay – heartful young storyteller voice" ||
          req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
          req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
          req.body.Speaker ==
            "Rudra – atmospheric & chilling horror narrator" ||
          req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
          req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
          req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
          req.body.Speaker == "Saanu – gentle & calming voice guide" ||
          req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
          req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
          req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
          req.body.Speaker ==
            "Sam – calm & helpful narrator for support and stories" ||
          req.body.Speaker == "Sam – polished & warm narration voice" ||
          req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
          req.body.Speaker ==
            "Samara X – smooth & stylish voice with mystery" ||
          req.body.Speaker == "Sami – elegant & modern Italian voice" ||
          req.body.Speaker ==
            "Sami – composed & credible Italian news anchor voice" ||
          req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
          req.body.Speaker ==
            "Sandra – bold & strategic marketing guru voice" ||
          req.body.Speaker ==
            "Sanna Hartfield – fun & fearless Swedish narrator" ||
          req.body.Speaker ==
            "Sanna Hartfield – warm & conversational Swedish voice" ||
          req.body.Speaker ==
            "Sanna Hartfield – poised & expressive Swedish narrator" ||
          req.body.Speaker ==
            "Santiago Méndez – warm & eloquent Spanish narrator" ||
          req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
          req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
          req.body.Speaker ==
            "Sawyer – composed & credible business narrator" ||
          req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
          req.body.Speaker ==
            "Screaming George – theatrical chaos & electric fury" ||
          req.body.Speaker ==
            "Serafina – playful & elegant storytelling voice" ||
          req.body.Speaker ==
            "Shakuntala – expressive Indian voice with heart" ||
          req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
          req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
          req.body.Speaker ==
            "Shayne – vibrant & friendly narrator with RJ charm" ||
          req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
          req.body.Speaker ==
            "Shelley – confident & articulate British narrator" ||
          req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
          req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
          req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
          req.body.Speaker ==
            "Sohbet Adamı – natural & relatable companion voice" ||
          req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
          req.body.Speaker ==
            "Sophia – upbeat & youthful Australian narrator" ||
          req.body.Speaker ==
            "Stefan Rank – mellow & expressive radio narrator" ||
          req.body.Speaker == "Stefanos – calm & youthful narrator" ||
          req.body.Speaker == "Steven – clear & confident business narrator" ||
          req.body.Speaker == "Stuart – high-energy motivational voice" ||
          req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
          req.body.Speaker == "Susi – articulate & friendly female narrator" ||
          req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
          req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
          req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
          req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
          req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
          req.body.Speaker ==
            "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
          req.body.Speaker ==
            "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
          req.body.Speaker == "Theo – thoughtful & warm narrator" ||
          req.body.Speaker ==
            "Theo Duclair – soulful & smooth Southern narrator" ||
          req.body.Speaker == "Theos – smooth & modern storyteller" ||
          req.body.Speaker == "Thomas – measured & informative explainer" ||
          req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
          req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
          req.body.Speaker ==
            "Tiffany Kim – gritty, articulate & cinematic voice" ||
          req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
          req.body.Speaker ==
            "Tiya Maria – vintage Filipino horror storyteller" ||
          req.body.Speaker ==
            "Tom Magic – theatrical & charming illusionist voice" ||
          req.body.Speaker ==
            "Tomasz Z – articulate & philosophical narrator" ||
          req.body.Speaker ==
            "Tomasz Zborek – composed & compassionate voice of reason" ||
          req.body.Speaker ==
            "Tony – warm & grounded Northern English narrator" ||
          req.body.Speaker ==
            "Torsten – smooth & raspy storyteller with flair" ||
          req.body.Speaker ==
            "Trang – gentle & heartfelt Vietnamese narrator" ||
          req.body.Speaker ==
            "Trung Caha – chill & stylish Vietnamese narrator" ||
          req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
          req.body.Speaker ==
            "Uncle Mizan – nostalgic & wise storytelling uncle" ||
          req.body.Speaker ==
            "Urdu Radio – elegant & classic Urdu radio voice" ||
          req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
          req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
          req.body.Speaker ==
            "Violetta – elegant & expressive European narrator" ||
          req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
          req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
          req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
          req.body.Speaker ==
            "Voce Minatore – gritty & heartfelt audiobook narrator" ||
          req.body.Speaker ==
            "W. Clint Oxley – rugged storyteller with Western spirit" ||
          req.body.Speaker ==
            "W. Darth Oxley – cinematic dark overlord voice" ||
          req.body.Speaker ==
            "W. L. Oxley – dignified voice with dramatic intensity" ||
          req.body.Speaker ==
            "W. Storytime Oxley – warm & classic tale spinner" ||
          req.body.Speaker ==
            "W. F. Strong – thoughtful & poetic Southern narrator" ||
          req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
          req.body.Speaker ==
            "Will – sleek & high-energy voiceover performer" ||
          req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
          req.body.Speaker ==
            "Will – intense & emotionally charged storyteller" ||
          req.body.Speaker ==
            "Will – smart & high-impact voice for social media" ||
          req.body.Speaker ==
            "William Shanks – elegant & thoughtful narration" ||
          req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
          req.body.Speaker ==
            "Yagiz – sleek & modern narrator with digital polish" ||
          req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
          req.body.Speaker ==
            "Yash M – globally warm & friendly digital guide" ||
          req.body.Speaker ==
            "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
          req.body.Speaker ==
            "Zadok – colorful & character-rich performance voice" ||
          req.body.Speaker ==
            "Zafer – wise & composed narration with authority" ||
          req.body.Speaker == "Zara – soft & nurturing companion voice" ||
          req.body.Speaker ==
            "Zephlyn – mystic and ethereal storytelling voice" ||
          req.body.Speaker == "Zeus – epic & powerful deity narrator"
        ) {
          const result = await generalModelCall(
            "public/python/TTS_modules/coquiApiSpeak.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "pt",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-pf_dora" ||
        req.body.Speaker == "K-pm_alex" ||
        req.body.Speaker == "K-pm_santa"
      ) {
        if (req.body.Flag == "fi-br") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "p",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Duarte" ||
        req.body.Speaker == "E-Raquel" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pt") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Italian") {
      if (
        // req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "it",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-if_sara" ||
        req.body.Speaker == "K-im_nicola"
      ) {
        if (req.body.Flag == "fi-it") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "i",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Isabella" ||
        req.body.Speaker == "E-Diego" ||
        req.body.Speaker == "E-Elsa" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-it") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Hindi") {
      if (
        // req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "hi",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-hf_alpha" ||
        req.body.Speaker == "K-hf_beta" ||
        req.body.Speaker == "K-hm_omega" ||
        req.body.Speaker == "K-hm_psi"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "h",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "Rohit" ||
        req.body.Speaker == "Divya" ||
        req.body.Speaker == "Aman" ||
        req.body.Speaker == "Rani"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/parler-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Madhur" ||
        req.body.Speaker == "E-Swara" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "German") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "de",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Amala" ||
        req.body.Speaker == "E-Conrad" ||
        req.body.Speaker == "E-Katja" ||
        req.body.Speaker == "E-Killian" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-de") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Polish") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "pl",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Marek" ||
        req.body.Speaker == "E-Zofia" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pl") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Turkish") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "tr",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Ahmet" ||
        req.body.Speaker == "E-Emel" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Russian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "ru",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Dmitry" ||
        req.body.Speaker == "E-Svetlana" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ru") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Dutch") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "nl",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Colette" ||
        req.body.Speaker == "E-Fenna" ||
        req.body.Speaker == "E-Maarten" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-nl") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Czech") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "cs",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Antonin" ||
        req.body.Speaker == "E-Vlasta" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-cz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Hungarian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "hu",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (
        req.body.Speaker == "E-Noemi" ||
        req.body.Speaker == "E-Tamas" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hu") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Korean") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/coquiApiSpeak.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          "ko",
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-InJoon" ||
        req.body.Speaker == "E-SunHi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (
      req.body.Language == "Arabic (Saudi Arabia)" ||
      req.body.Language == "Arabic (Bahrain)" ||
      req.body.Language == "Arabic (Algeria)" ||
      req.body.Language == "Arabic (Iraq)" ||
      req.body.Language == "Arabic (Jordan)" ||
      req.body.Language == "Arabic (Kuwait)" ||
      req.body.Language == "Arabic (Lebanon)" ||
      req.body.Language == "Arabic (Libya)" ||
      req.body.Language == "Arabic (Morocco)" ||
      req.body.Language == "Arabic (Oman)" ||
      req.body.Language == "Arabic (Qatar)" ||
      req.body.Language == "Arabic (Syria)" ||
      req.body.Language == "Arabic (Tunisia)" ||
      req.body.Language == "Arabic (UAE)" ||
      req.body.Language == "Arabic (Yemen)"
    ) {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Bogdan" ||
        req.body.Speaker == "Dan" ||
        req.body.Speaker == "Noah" ||
        req.body.Speaker == "Newman – Narrator" ||
        req.body.Speaker == "Aaditya" ||
        req.body.Speaker == "Aaira" ||
        req.body.Speaker == "Aakash Aryan" ||
        req.body.Speaker == "Aaron" ||
        req.body.Speaker == "Abel Lz" ||
        req.body.Speaker == "Abrar Sabbah" ||
        req.body.Speaker == "Adam Stone" ||
        req.body.Speaker == "Adeline" ||
        req.body.Speaker == "Gggie" ||
        req.body.Speaker == "Agustin" ||
        req.body.Speaker == "Aida" ||
        req.body.Speaker == "Aimee" ||
        req.body.Speaker == "Al" ||
        req.body.Speaker == "Albert" ||
        req.body.Speaker == "Alejandro" ||
        //req.body.Speaker == "Alex Wright" ||
        req.body.Speaker == "Alexander Kensington" ||
        req.body.Speaker == "Alexandra" ||
        req.body.Speaker == "Alexandre Boutin" ||
        req.body.Speaker == "Alexis Lancaster" ||
        req.body.Speaker == "Allison" ||
        req.body.Speaker == "Alphavox" ||
        req.body.Speaker == "Amelia" ||
        req.body.Speaker == "Amit Gupta" ||
        req.body.Speaker == "Amrut Deshmukh" ||
        req.body.Speaker == "Amsdell" ||
        req.body.Speaker == "Amy Japanese" ||
        req.body.Speaker == "Ana Croatian" ||
        req.body.Speaker == "Ana Rita" ||
        req.body.Speaker == "Ana English" ||
        req.body.Speaker == "Anas" ||
        req.body.Speaker == "André" ||
        req.body.Speaker == "Andreas German" ||
        req.body.Speaker == "Andrew Smooth" ||
        req.body.Speaker == "Andy Acting" ||
        req.body.Speaker == "Angela Podcast" ||
        req.body.Speaker == "Aika - Animated" ||
        req.body.Speaker == "Anjali - Soothing" ||
        req.body.Speaker == "Anna Kim" ||
        req.body.Speaker == "Annie K" ||
        req.body.Speaker == "Anton Dark" ||
        req.body.Speaker == "Anton - Narrator" ||
        req.body.Speaker == "Antonio - Acting" ||
        req.body.Speaker == "Anushri - Natural" ||
        req.body.Speaker == "Apollo - Documentary" ||
        req.body.Speaker == "Apple - Quirky" ||
        req.body.Speaker == "Arabella - Narrator" ||
        req.body.Speaker == "Archer - Conversational" ||
        req.body.Speaker == "Arianna Huffington" ||
        req.body.Speaker == "Arthur - Energetic" ||
        req.body.Speaker == "Arthur - Acting" ||
        req.body.Speaker == "Ashar - Storyteller" ||
        req.body.Speaker == "Ashish - Hindi Storyteller" ||
        req.body.Speaker == "Ashley - Travel Agency" ||
        req.body.Speaker == "French - Storyteller" ||
        req.body.Speaker == "Audrey - French" ||
        req.body.Speaker == "Austin - Dramatic Narration" ||
        req.body.Speaker == "Autumn Veil - Warm" ||
        req.body.Speaker == "Ava - German" ||
        req.body.Speaker == "Avendro - Turkish" ||
        req.body.Speaker == "Ayesha - Energetic Indian" ||
        req.body.Speaker == "Oxley - Hardscrabble" ||
        req.body.Speaker == "Giffen - Confident" ||
        req.body.Speaker == "Balazs - Commentor" ||
        req.body.Speaker == "Balkanika - Slavic Narrator" ||
        req.body.Speaker == "Bárbara - Spanish" ||
        req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
        req.body.Speaker == "Beata Pro - Polish" ||
        req.body.Speaker == "Bee Ard - Clear" ||
        req.body.Speaker == "Belle - Conversational" ||
        req.body.Speaker == "belma - dynamic" ||
        req.body.Speaker == "ben - German" ||
        req.body.Speaker == "Benjamin - Deep" ||
        req.body.Speaker == "Benji - Calm" ||
        req.body.Speaker == "Beth - Gentle" ||
        req.body.Speaker == "Bob - English" ||
        req.body.Speaker == "Booker - Story Man" ||
        req.body.Speaker == "Borges" ||
        req.body.Speaker == "Boston Cob - Wicked" ||
        req.body.Speaker == "Boyd - Narrator" ||
        req.body.Speaker == "Bunty – Reel" ||
        req.body.Speaker == "Busy Bea - Corporate" ||
        req.body.Speaker == "Cal - Deep" ||
        req.body.Speaker == "Otman - Turkish Audioguide" ||
        req.body.Speaker == "Camille Martin - French" ||
        req.body.Speaker == "Can - Conversational" ||
        req.body.Speaker == "carla - children's story narrator" ||
        req.body.Speaker == "Carla - Conversational" ||
        req.body.Speaker == "carla - vsl" ||
        req.body.Speaker == "carla - whispery asmr" ||
        //req.body.Speaker == "Carla – Playful" ||
        req.body.Speaker == "carmelo la rosa - italian" ||
        req.body.Speaker == "carter the mountain king" ||
        req.body.Speaker == "carter's edge" ||
        req.body.Speaker == "carter motivational" ||
        req.body.Speaker == "carter sutra" ||
        req.body.Speaker == "casey - clean, crisp female voice" ||
        req.body.Speaker == "cassidy" ||
        req.body.Speaker == "cat - droll and dry" ||
        req.body.Speaker == "cavit p. - energetic" ||
        req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
        req.body.Speaker ==
          "celia kwentista - storyteller of children's stories" ||
        req.body.Speaker ==
          "charlie - bright and open narratives and stories" ||
        req.body.Speaker == "charmion - soft and husky" ||
        req.body.Speaker == "chelsea" ||
        req.body.Speaker == "chill phil vf – calm meditative narrator" ||
        req.body.Speaker == "chris basetta - audio books" ||
        //req.body.Speaker == "Chris Basetta – Social Media" ||
        req.body.Speaker == "chris brift" ||
        req.body.Speaker == "christian alexander" ||
        req.body.Speaker == "christian plasa - entertainment & tv" ||
        //req.body.Speaker == "Christian Plasa – Warm Voice" ||
        req.body.Speaker == "christian" ||
        req.body.Speaker == "christoffer weiss" ||
        req.body.Speaker == "christopher - friendly guy next door" ||
        req.body.Speaker == "christopher - old american" ||
        req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
        req.body.Speaker == "clara - relaxing" ||
        req.body.Speaker == "claudia whispers-spanish" ||
        req.body.Speaker == "clemens hartmann 3 - the narrator" ||
        req.body.Speaker == "clyde - vintage male radio announcer" ||
        req.body.Speaker == "cocky male villain voice" ||
        req.body.Speaker == "cody - energetic upbeat educato" ||
        req.body.Speaker == "conversational carl" ||
        req.body.Speaker == "conversational kaimil" ||
        req.body.Speaker == "cornelius" ||
        req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
        req.body.Speaker == "cowboy" ||
        req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
        req.body.Speaker == "dakota h" ||
        req.body.Speaker ==
          "damian - suspense - thrill - horror - tense - scary" ||
        req.body.Speaker == "dan - warm conversational" ||
        req.body.Speaker == "Daniel - news" ||
        req.body.Speaker == "daniela - friendly host" ||
        req.body.Speaker == "danielle - canadian narrator" ||
        req.body.Speaker == "danish khan - expressive old voice" ||
        req.body.Speaker == "darwin - mature suspense voice" ||
        req.body.Speaker == "david - american narrator" ||
        req.body.Speaker == "david - british documentary" ||
        req.body.Speaker == "david - british storyteller" ||
        req.body.Speaker == "david - epic movie trailer" ||
        req.body.Speaker == "david - gruff cowboy" ||
        req.body.Speaker == "david castlemore - newsreader and educator" ||
        req.body.Speaker == "david eclipse" ||
        req.body.Speaker == "david" ||
        req.body.Speaker == "david's audiobook - story telling generic" ||
        req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
        req.body.Speaker == "deep lax" ||
        req.body.Speaker == "deep ray – deep voice of god" ||
        req.body.Speaker ==
          "delia – professional radio romanian female voice" ||
        req.body.Speaker == "demon monster" ||
        req.body.Speaker == "derin roman – epic, dark, powerful" ||
        req.body.Speaker == "devi – clear hindi pronunciation" ||
        req.body.Speaker == "diana – smooth audio books" ||
        req.body.Speaker == "dimi" ||
        req.body.Speaker == "dmitry" ||
        req.body.Speaker == "doacast" ||
        req.body.Speaker == "dodong macoy – the cebuano advertising" ||
        //req.body.Speaker == "Doga" ||
        req.body.Speaker == "donovan" ||
        req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
        req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
        req.body.Speaker == "drew – deep, soothing, guided meditation" ||
        req.body.Speaker == "dyego noticias" ||
        req.body.Speaker == "edward – british, dark, seductive, low" ||
        req.body.Speaker == "Edward Narrator" ||
        req.body.Speaker == "Efrayn - Spanish" ||
        req.body.Speaker == "Elena – stories and narrations" ||
        req.body.Speaker == "elias – social media, podcasts" ||
        req.body.Speaker == "Ember – energetic confident protagonist" ||
        req.body.Speaker == "Emilia – german narrator" ||
        req.body.Speaker == "Emilie Lacroix" ||
        req.body.Speaker == "Emily – whisper" ||
        req.body.Speaker == "Emma – adorable and upbeat" ||
        req.body.Speaker == "Emma Taylor" ||
        req.body.Speaker == "Emma - Dutch" ||
        req.body.Speaker == "English – French accent narration" ||
        req.body.Speaker == "Enrique Mondragón" ||
        req.body.Speaker == "Eric – pro narrator" ||
        req.body.Speaker == "Eryn – American Southern, casual & fun" ||
        req.body.Speaker == "Eryn – natural conversational" ||
        req.body.Speaker == "Faiq – Standard Hindi" ||
        req.body.Speaker == "Father Christmas – magical storyteller" ||
        req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
        req.body.Speaker == "Fefa Ini" ||
        req.body.Speaker == "Felicity – young and well-spoken" ||
        req.body.Speaker == "Felix – smooth German chaos" ||
        req.body.Speaker == "Fernando Martinez" ||
        req.body.Speaker == "Finnegan – exciting children’s stories" ||
        req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
        //req.body.Speaker == "Francesca’s Secret" ||
        req.body.Speaker == "Francesco – premium" ||
        req.body.Speaker == "Francesco - Italian" ||
        req.body.Speaker == "Frank – warm, intimate narrator" ||
        req.body.Speaker == "Frederick – calm & soothing meditation" ||
        req.body.Speaker == "Frederick Surrey" ||
        req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
        req.body.Speaker == "Gareth – clear & grounded narration" ||
        req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
        req.body.Speaker == "Géza B." ||
        req.body.Speaker == "Ghizlane" ||
        req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
        req.body.Speaker == "Gianp – narrative storytelling" ||
        req.body.Speaker == "Gianp – news & documentary" ||
        req.body.Speaker == "Gianp – social media & ads" ||
        req.body.Speaker == "Giovanni Rossi – giovane" ||
        req.body.Speaker == "God – divine narrator" ||
        req.body.Speaker == "Grandpa Georg – funny & gruff" ||
        req.body.Speaker == "Grandpa Spuds Oxley" ||
        req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
        req.body.Speaker == "Gregory – tech reviewer & social media" ||
        req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
        req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
        req.body.Speaker == "Guillaume – French narration & voiceover" ||
        req.body.Speaker == "Gulab – mature, narrative voice" ||
        req.body.Speaker == "Guru – rich, bass Hindi voice" ||
        req.body.Speaker == "Hale – great for commercials!" ||
        req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
        req.body.Speaker == "Halley – friendly & expressive" ||
        req.body.Speaker == "Hamid – professional & sincere" ||
        req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
        req.body.Speaker == "Hans Kraft – efficient & direct" ||
        req.body.Speaker == "Hans C. – articulate & confident" ||
        req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
        req.body.Speaker == "Haseeb – Canadian French" ||
        req.body.Speaker == "Haseeb – Canadian narration" ||
        req.body.Speaker == "Haven Sands – warm & soothing" ||
        req.body.Speaker == "Haytham – conversational tone" ||
        req.body.Speaker == "Haytham – professional narrative" ||
        req.body.Speaker == "Health News – narrator" ||
        req.body.Speaker == "Helena – kids' storyteller" ||
        req.body.Speaker == "Brad – clear documentary narrator" ||
        req.body.Speaker == "Brad – happy to help" ||
        req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
        req.body.Speaker == "Brad – your favorite boyfriend" ||
        req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
        req.body.Speaker == "Hinata – gentle & expressive" ||
        req.body.Speaker == "Hiro Satake – confident & composed" ||
        req.body.Speaker == "Hope – corporate training voice" ||
        req.body.Speaker == "Hope – natural conversations" ||
        req.body.Speaker == "Hope – smooth talker" ||
        req.body.Speaker == "Hope – soothing narrator" ||
        req.body.Speaker == "Hope – the podcaster" ||
        req.body.Speaker == "Hope – the storyteller" ||
        req.body.Speaker == "Hope – upbeat and clear" ||
        req.body.Speaker == "Hope – your conversational bestie" ||
        req.body.Speaker == "Huyen – warm & articulate" ||
        req.body.Speaker == "Hyuk – modern & composed" ||
        req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
        req.body.Speaker == "Ingmar – intimately mysterious" ||
        req.body.Speaker == "Irem – composed & modern" ||
        req.body.Speaker == "Iris – romantic tone" ||
        req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
        req.body.Speaker == "Isla – calm & articulate" ||
        req.body.Speaker == "Ivy – free spirit" ||
        req.body.Speaker == "Ivy – alluring tone" ||
        req.body.Speaker == "J. Bengt – audiobook narrator" ||
        req.body.Speaker == "J – classic audiobook narrator" ||
        req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
        req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
        req.body.Speaker == "Jaime Fregoso – professional announcer" ||
        req.body.Speaker == "Jaime – tu locutor online" ||
        req.body.Speaker == "Jamahal – smooth & soulful" ||
        req.body.Speaker == "James – husky & engaging" ||
        req.body.Speaker == "James – narrative & story" ||
        req.body.Speaker == "James – serious & grim" ||
        req.body.Speaker == "James – native Dutch voice" ||
        req.body.Speaker == "James Gao – confident & articulate" ||
        req.body.Speaker == "Jameson – guided meditation" ||
        req.body.Speaker == "Jan – kind & gentle" ||
        req.body.Speaker == "Jan – comforting tone" ||
        req.body.Speaker == "Jane – audiobook narrator" ||
        req.body.Speaker == "Jane Doe – soft tone" ||
        req.body.Speaker == "Jann – Flemish voice" ||
        req.body.Speaker == "Janvi – expressive Indian voice" ||
        req.body.Speaker == "Jawid Iqbal – professional tone" ||
        req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
        req.body.Speaker == "Jay – proper Mancunian" ||
        req.body.Speaker == "Jay – soft & introspective" ||
        req.body.Speaker == "Jayce – modern tone" ||
        req.body.Speaker == "Jaysoft – gentle tone" ||
        req.body.Speaker == "Jean Petit – youthful French energy" ||
        req.body.Speaker == "Jeevan – expressive Indian voice" ||
        req.body.Speaker == "Jeff – clear & professional" ||
        req.body.Speaker == "Jenna – warm & articulate" ||
        req.body.Speaker == "Jenny – upbeat corporate" ||
        req.body.Speaker == "Jerry – corporate narrator" ||
        req.body.Speaker == "Jerry – calm & soothing" ||
        req.body.Speaker == "Jerry – presenter & announcer" ||
        req.body.Speaker == "Jerry B. – storyteller & documentary" ||
        req.body.Speaker == "Jerry B. – evil & horror narrator" ||
        req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
        req.body.Speaker == "Jerry B. – energetic tags & promos" ||
        req.body.Speaker == "Jerry Beharry – conversational" ||
        req.body.Speaker == "Jerry – default professional" ||
        req.body.Speaker == "Jessica – character & animation" ||
        req.body.Speaker == "Jessy – bright & friendly" ||
        req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
        req.body.Speaker == "Jhenny – meditation & affirmations" ||
        req.body.Speaker == "Jhenny – calm, soft & sweet" ||
        req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
        req.body.Speaker == "Joel – poetic recital" ||
        req.body.Speaker == "Joey – upbeat news host" ||
        req.body.Speaker == "John Doe – deep & cinematic" ||
        req.body.Speaker == "John Doe – calm, clear, & steady" ||
        req.body.Speaker == "John Doe – gentle & compassionate" ||
        req.body.Speaker == "John Shaw – polite customer care" ||
        req.body.Speaker == "Johnny Boy – action movie voice" ||
        req.body.Speaker == "Johnny Kid – serious & youthful" ||
        req.body.Speaker == "Jonas – calm Swedish explainer" ||
        req.body.Speaker == "José Borda – deep & resonant" ||
        req.body.Speaker == "José Borda – expressive & emotional" ||
        req.body.Speaker == "Josh T. – clear & casual professional" ||
        req.body.Speaker == "Juan Carlos – narrative warmth" ||
        req.body.Speaker == "Juan Manuel – steady & sincere" ||
        req.body.Speaker == "Julian – classic British presence" ||
        req.body.Speaker == "Juniper – quirky & cheerful" ||
        req.body.Speaker == "Jurek – warm & melodic narrator" ||
        req.body.Speaker == "Jusuf – Balkan storyteller" ||
        req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
        req.body.Speaker == "Kade Murdock – modern & confident" ||
        req.body.Speaker == "Kai – calm, modern narrator" ||
        req.body.Speaker == "Kallixis – monstrous & deep" ||
        req.body.Speaker == "Kanika – relatable Hindi voice" ||
        req.body.Speaker == "Kanika – cozy late-night storyteller" ||
        req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
        req.body.Speaker == "Karl – calm, professional presence" ||
        req.body.Speaker == "Karl – poised & trustworthy narrator" ||
        req.body.Speaker == "Kassandra – Seer & Oracle" ||
        req.body.Speaker == "Katie – English customer support tone" ||
        req.body.Speaker == "Kayla – urban & casual tone" ||
        req.body.Speaker == "Kishan – authoritative narrator" ||
        req.body.Speaker == "Knox – dark, cinematic grit" ||
        req.body.Speaker == "Koko – teenage dramatist" ||
        req.body.Speaker == "Kaimil – casual & conversational" ||
        req.body.Speaker == "Krishna – energetic Hindi voice" ||
        req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
        req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
        req.body.Speaker == "Kuya Jerry – student storyteller" ||
        req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
        req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
        req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
        req.body.Speaker == "KW Smith – mellow bass narrator" ||
        req.body.Speaker == "Kylee – modern & upbeat narrator" ||
        req.body.Speaker == "Labhaoise – Irish narrator voice" ||
        req.body.Speaker == "Laksh – young & emotional" ||
        req.body.Speaker == "Lana – meditation & mindfulness guide" ||
        req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
        req.body.Speaker == "Lavender – nurturing educator voice" ||
        req.body.Speaker == "Lavish – bedtime storyteller" ||
        req.body.Speaker == "Lax – laid-back lifestyle voice" ||
        req.body.Speaker == "Lea – explainer & instructor voice" ||
        req.body.Speaker == "Lea – warm & clear explainer" ||
        req.body.Speaker == "Lee – Aussie narrator voice" ||
        req.body.Speaker == "Leo – energetic Hindi narrator" ||
        req.body.Speaker == "Leo – energetic Indian voice" ||
        req.body.Speaker == "Léo – Québec French narrator" ||
        req.body.Speaker == "Leo – Spanish kid character voice" ||
        req.body.Speaker == "Leon – fiction & fantasy narrator" ||
        req.body.Speaker == "Leoni – elegant narrative voice" ||
        req.body.Speaker == "Leonie – graceful & introspective" ||
        req.body.Speaker == "Liberty X – stylish AI voice" ||
        req.body.Speaker == "Lilith – demon queen & dark seductress" ||
        req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
        req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
        req.body.Speaker == "Lizy – young & sophisticated narrator" ||
        req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
        req.body.Speaker == "Locução – Brazilian promo voice" ||
        req.body.Speaker == "Louisa – professional & composed voice" ||
        req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
        req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
        req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
        req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
        req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
        req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
        req.body.Speaker == "Lumina – clear & natural narrator" ||
        req.body.Speaker == "Luna – mysterious & lyrical voice" ||
        req.body.Speaker == "Lutz – chuckling & giggly voice" ||
        req.body.Speaker == "Lyla – Victorian British voice" ||
        req.body.Speaker == "Maciek – friendly & modern narrator" ||
        req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
        req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
        req.body.Speaker ==
          "Mademoiselle French – conversational French voice" ||
        req.body.Speaker ==
          "Mademoiselle French – institutional French voice" ||
        req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
        req.body.Speaker == "Madsri – friendly Tamil voice" ||
        req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
        req.body.Speaker == "Hungarian Male – calm native narrator" ||
        req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
        req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
        req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
        req.body.Speaker == "Malena – romantic tango-style narrator" ||
        req.body.Speaker == "Manav – husky & conversational narrator" ||
        req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
        req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
        req.body.Speaker == "Marcel – suave & stylish French voice" ||
        req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
        req.body.Speaker == "Marie – warm & articulate narrator" ||
        req.body.Speaker == "Mark – conversational AI voice" ||
        req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
        req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
        req.body.Speaker ==
          "Martin Dupont – charming & reflective French voice" ||
        req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
        req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
        req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
        req.body.Speaker == "Martin Osborne – refined British narrator" ||
        req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
        req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
        req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
        req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
        req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
        req.body.Speaker == "Matthew – casual & clear American voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – reflective & exploratory narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – gritty & complex character voice" ||
        req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
        req.body.Speaker ==
          "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
        req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
        req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
        req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
        req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
        req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
        req.body.Speaker ==
          "Matthew Schmitz – whispering spirit of gentle calm" ||
        req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
        req.body.Speaker == "Mauricio – global English narrator" ||
        req.body.Speaker == "Mauricio – confident & engaging narrator" ||
        req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
        req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
        req.body.Speaker ==
          "Medraut – theatrical villain & sardonic sovereign" ||
        req.body.Speaker == "Meera – conversational Tamil narrator" ||
        req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
        req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
        req.body.Speaker == "Mía Evans – polished & confident narrator" ||
        req.body.Speaker == "Mía García – informative & composed narrator" ||
        req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
        req.body.Speaker ==
          "Michael C. Vincent – cinematic & authoritative voice" ||
        req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
        req.body.Speaker == "Michael – grounded & confident narrator" ||
        req.body.Speaker ==
          "Mike L – Romanian narrator for VO, radio & audiobooks" ||
        req.body.Speaker == "Mila – elegant & refined narrator" ||
        req.body.Speaker == "Milena – warm & clear explainer voice" ||
        req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
        req.body.Speaker == "Milo – calm & meditative narrator" ||
        req.body.Speaker == "Miranda – confident & polished narrator" ||
        req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
        req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
        req.body.Speaker == "Miz – bold & character-driven narrator" ||
        req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
        req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
        req.body.Speaker == "Mona – graceful & articulate narrator" ||
        req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
        req.body.Speaker ==
          "Monika Sogam – suspense & horror storyteller (Hindi)" ||
        req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
        req.body.Speaker == "Monsieur – elegant French narrator" ||
        req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
        req.body.Speaker ==
          "Mortimer Folchart – professional audiobook narrator" ||
        req.body.Speaker == "Motivational Coach – bold leadership voice" ||
        req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
        req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
        req.body.Speaker == "Mylène – conversational French narrator" ||
        req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
        req.body.Speaker == "Nadia – clear & professional narrator" ||
        req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
        req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
        req.body.Speaker ==
          "Nassim – clear & global-ready corporate narrator" ||
        req.body.Speaker == "Natasha – gentle & meditative narrator" ||
        req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
        req.body.Speaker == "Nelz – calm & supportive voice guide" ||
        req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
        req.body.Speaker ==
          "Nathaniel C. – deep British voice of distinction" ||
        req.body.Speaker == "Nayva – expressive audiobook narrator" ||
        req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
        req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
        req.body.Speaker == "Neel – expressive multilingual narrator" ||
        req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
        req.body.Speaker ==
          "Nichalia – warm, articulate & compassionate voice" ||
        req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
        req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
        req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
        req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
        req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
        req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
        req.body.Speaker ==
          "Ninoska – friendly voice in Latin American Spanish" ||
        req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
        req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
        req.body.Speaker == "Nova – kind & caring companion voice" ||
        req.body.Speaker ==
          "Oliver Haddington – refined British voice of elegance" ||
        req.body.Speaker ==
          "Oliver – poised and clear conversational narrator" ||
        req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
        req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
        req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
        req.body.Speaker == "Otani – cinematic & articulate narrator" ||
        req.body.Speaker == "Otto – cheerful German neighbor voice" ||
        req.body.Speaker == "Otto – animated & playful German character" ||
        req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
        req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
        req.body.Speaker ==
          "Parker Springfield – professional broadcast narrator" ||
        req.body.Speaker == "Patrick – expressive Irish storyteller" ||
        req.body.Speaker == "Patrick – German voice with storyteller charm" ||
        req.body.Speaker == "Patrick – clear & friendly international voice" ||
        req.body.Speaker ==
          "Pauline – engaging & friendly Australian narrator" ||
        req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
        req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
        req.body.Speaker == "Peter – confident & friendly product narrator" ||
        req.body.Speaker ==
          "Peter Hartlapp – polished German voice actor & host" ||
        req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
        req.body.Speaker == "Peter – clear & conversational narrator" ||
        req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
        req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
        req.body.Speaker == "Pochology – warm & conversational storyteller" ||
        req.body.Speaker == "Prakash – steady & relatable storyteller" ||
        req.body.Speaker ==
          "Pratima – easygoing & conversational Hindi voice" ||
        req.body.Speaker ==
          "Prinz Pricklig – sparkling, whispery magic voice" ||
        req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
        req.body.Speaker ==
          "Pro Narrator – expressive & masterful storyteller" ||
        req.body.Speaker ==
          "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
        req.body.Speaker ==
          "Putri Maharani – graceful & culturally warm narrator" ||
        req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
        req.body.Speaker ==
          "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
        req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
        req.body.Speaker == "Raju – human-like customer support voice" ||
        req.body.Speaker == "Raju – warm & relatable Indian voice" ||
        req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
        req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
        req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
        req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
        req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
        req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
        req.body.Speaker ==
          "Regan – polished & neutral Mid-Atlantic narrator" ||
        req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
        req.body.Speaker ==
          "Reginald – chilling & aristocratic villain voice" ||
        req.body.Speaker ==
          "Retro Radio Man – vintage transatlantic narrator" ||
        req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
        req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
        req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
        req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
        req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
        req.body.Speaker ==
          "Robert – professional & focused business narrator" ||
        req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
        req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
        req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
        req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
        req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
        req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
        req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
        req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
        req.body.Speaker == "Saanu – gentle & calming voice guide" ||
        req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
        req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
        req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
        req.body.Speaker ==
          "Sam – calm & helpful narrator for support and stories" ||
        req.body.Speaker == "Sam – polished & warm narration voice" ||
        req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
        req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
        req.body.Speaker == "Sami – elegant & modern Italian voice" ||
        req.body.Speaker ==
          "Sami – composed & credible Italian news anchor voice" ||
        req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
        req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – fun & fearless Swedish narrator" ||
        req.body.Speaker ==
          "Sanna Hartfield – warm & conversational Swedish voice" ||
        req.body.Speaker ==
          "Sanna Hartfield – poised & expressive Swedish narrator" ||
        req.body.Speaker ==
          "Santiago Méndez – warm & eloquent Spanish narrator" ||
        req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
        req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
        req.body.Speaker == "Sawyer – composed & credible business narrator" ||
        req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
        req.body.Speaker ==
          "Screaming George – theatrical chaos & electric fury" ||
        req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
        req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
        req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
        req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
        req.body.Speaker ==
          "Shayne – vibrant & friendly narrator with RJ charm" ||
        req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
        req.body.Speaker ==
          "Shelley – confident & articulate British narrator" ||
        req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
        req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
        req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
        req.body.Speaker ==
          "Sohbet Adamı – natural & relatable companion voice" ||
        req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
        req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
        req.body.Speaker ==
          "Stefan Rank – mellow & expressive radio narrator" ||
        req.body.Speaker == "Stefanos – calm & youthful narrator" ||
        req.body.Speaker == "Steven – clear & confident business narrator" ||
        req.body.Speaker == "Stuart – high-energy motivational voice" ||
        req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
        req.body.Speaker == "Susi – articulate & friendly female narrator" ||
        req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
        req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
        req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
        req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
        req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
        req.body.Speaker ==
          "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
        req.body.Speaker ==
          "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
        req.body.Speaker == "Theo – thoughtful & warm narrator" ||
        req.body.Speaker ==
          "Theo Duclair – soulful & smooth Southern narrator" ||
        req.body.Speaker == "Theos – smooth & modern storyteller" ||
        req.body.Speaker == "Thomas – measured & informative explainer" ||
        req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
        req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
        req.body.Speaker ==
          "Tiffany Kim – gritty, articulate & cinematic voice" ||
        req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
        req.body.Speaker ==
          "Tiya Maria – vintage Filipino horror storyteller" ||
        req.body.Speaker ==
          "Tom Magic – theatrical & charming illusionist voice" ||
        req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
        req.body.Speaker ==
          "Tomasz Zborek – composed & compassionate voice of reason" ||
        req.body.Speaker ==
          "Tony – warm & grounded Northern English narrator" ||
        req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
        req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
        req.body.Speaker ==
          "Trung Caha – chill & stylish Vietnamese narrator" ||
        req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
        req.body.Speaker ==
          "Uncle Mizan – nostalgic & wise storytelling uncle" ||
        req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
        req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
        req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
        req.body.Speaker ==
          "Violetta – elegant & expressive European narrator" ||
        req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
        req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
        req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
        req.body.Speaker ==
          "Voce Minatore – gritty & heartfelt audiobook narrator" ||
        req.body.Speaker ==
          "W. Clint Oxley – rugged storyteller with Western spirit" ||
        req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
        req.body.Speaker ==
          "W. L. Oxley – dignified voice with dramatic intensity" ||
        req.body.Speaker ==
          "W. Storytime Oxley – warm & classic tale spinner" ||
        req.body.Speaker ==
          "W. F. Strong – thoughtful & poetic Southern narrator" ||
        req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
        req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
        req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
        req.body.Speaker ==
          "Will – intense & emotionally charged storyteller" ||
        req.body.Speaker ==
          "Will – smart & high-impact voice for social media" ||
        req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
        req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
        req.body.Speaker ==
          "Yagiz – sleek & modern narrator with digital polish" ||
        req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
        req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
        req.body.Speaker ==
          "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
        req.body.Speaker ==
          "Zadok – colorful & character-rich performance voice" ||
        req.body.Speaker ==
          "Zafer – wise & composed narration with authority" ||
        req.body.Speaker == "Zara – soft & nurturing companion voice" ||
        req.body.Speaker ==
          "Zephlyn – mystic and ethereal storytelling voice" ||
        req.body.Speaker == "Zeus – epic & powerful deity narrator"
      ) {
        if (req.body.Flag == "fi-sa") {
          const result = await generalModelCall(
            "public/python/TTS_modules/coquiApiSpeak.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "ar",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (req.body.Speaker == "E-Hamed" || req.body.Speaker == "E-Zariyah") {
        if (req.body.Flag == "fi-sa") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Fatima" ||
        req.body.Speaker == "E-Hamdan" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ae") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Ali" ||
        req.body.Speaker == "E-Laila" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-bh") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Amina" ||
        req.body.Speaker == "E-Ismael" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-dz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Bassel" ||
        req.body.Speaker == "E-Rana" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-iq") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Sana" ||
        req.body.Speaker == "E-Taim" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-jo") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Fahed" ||
        req.body.Speaker == "E-Noura"
      ) {
        if (req.body.Flag == "fi-kw") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Layla" ||
        req.body.Speaker == "E-Rami" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-lb") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Iman" ||
        req.body.Speaker == "E-Omar" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ly") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Jamal" ||
        req.body.Speaker == "E-Mouna" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ma") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Abdullah" ||
        req.body.Speaker == "E-Aysha" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-om") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Amal" ||
        req.body.Speaker == "E-Moaz" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-qa") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Amany" ||
        req.body.Speaker == "E-Laith" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sy") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Hedi" ||
        req.body.Speaker == "E-Reem" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-tn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Maryam" ||
        req.body.Speaker == "E-Saleh" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ye") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Urdu (Pakistan)") {
      //if (
      //  req.body.Speaker == "default" ||
      //  req.body.Speaker == "Musk" ||
      //  req.body.Speaker == "Snoop" ||
      //  req.body.Speaker == "DiCaprio" ||
      //  req.body.Speaker == "Obama" ||
      //  req.body.Speaker == "Vin Diesel" ||
      //  req.body.Speaker == "Adam" ||
      //  req.body.Speaker == "Alice" ||
      //  req.body.Speaker == "Antoni" ||
      //  req.body.Speaker == "Arnold" ||
      //  req.body.Speaker == "Bill" ||
      //  req.body.Speaker == "Brian" ||
      //  req.body.Speaker == "Charlie" ||
      //  req.body.Speaker == "Charlotte" ||
      //  req.body.Speaker == "Chris" ||
      //  req.body.Speaker == "Clyde" ||
      //  req.body.Speaker == "Daniel" ||
      //  req.body.Speaker == "Dave" ||
      //  req.body.Speaker == "Domi" ||
      //  req.body.Speaker == "Dorothy" ||
      //  req.body.Speaker == "Drew" ||
      //  req.body.Speaker == "Elli" ||
      //  req.body.Speaker == "Emily" ||
      //  req.body.Speaker == "Ethan_whisper" ||
      //  req.body.Speaker == "Fin" ||
      //  req.body.Speaker == "Freya" ||
      //  req.body.Speaker == "George" ||
      //  req.body.Speaker == "Gigi" ||
      //  req.body.Speaker == "Giovanni" ||
      //  req.body.Speaker == "Glinda" ||
      //  req.body.Speaker == "Grace" ||
      //  req.body.Speaker == "Harry" ||
      //  req.body.Speaker == "James" ||
      //  req.body.Speaker == "Jeremy" ||
      //  req.body.Speaker == "Jessie" ||
      //  req.body.Speaker == "Joseph" ||
      //  req.body.Speaker == "Josh" ||
      //  req.body.Speaker == "Liam" ||
      //  req.body.Speaker == "Lily" ||
      //  req.body.Speaker == "Matthew" ||
      //  req.body.Speaker == "Michael" ||
      //  req.body.Speaker == "Mimi" ||
      //  req.body.Speaker == "Nicole_whisper" ||
      //  req.body.Speaker == "Patrick" ||
      //  req.body.Speaker == "Paul" ||
      //  req.body.Speaker == "Rachel" ||
      //  req.body.Speaker == "Sam" ||
      //  req.body.Speaker == "Sarah" ||
      //  req.body.Speaker == "Serena" ||
      //  req.body.Speaker == "Thomas" ||
      //  req.body.Speaker == "Bogdan" ||
      //  req.body.Speaker == "Dan" ||
      //  req.body.Speaker == "Noah" ||
      //  req.body.Speaker == "Newman – Narrator" ||
      //  req.body.Speaker == "Aaditya" ||
      //  req.body.Speaker == "Aaira" ||
      //  req.body.Speaker == "Aakash Aryan" ||
      //  req.body.Speaker == "Aaron" ||
      //  req.body.Speaker == "Abel Lz" ||
      //  req.body.Speaker == "Abrar Sabbah" ||
      //  req.body.Speaker == "Adam Stone" ||
      //  req.body.Speaker == "Adeline" ||
      //  req.body.Speaker == "Gggie" ||
      //  req.body.Speaker == "Agustin" ||
      //  req.body.Speaker == "Aida" ||
      //  req.body.Speaker == "Aimee" ||
      //  req.body.Speaker == "Al" ||
      //  req.body.Speaker == "Albert" ||
      //  req.body.Speaker == "Alejandro" ||
      //  //req.body.Speaker == "Alex Wright" ||
      //  req.body.Speaker == "Alexander Kensington" ||
      //  req.body.Speaker == "Alexandra" ||
      //  req.body.Speaker == "Alexandre Boutin" ||
      //  req.body.Speaker == "Alexis Lancaster" ||
      //  req.body.Speaker == "Allison" ||
      //  req.body.Speaker == "Alphavox" ||
      //  req.body.Speaker == "Amelia" ||
      //  req.body.Speaker == "Amit Gupta" ||
      //  req.body.Speaker == "Amrut Deshmukh" ||
      //  req.body.Speaker == "Amsdell" ||
      //  req.body.Speaker == "Amy Japanese" ||
      //  req.body.Speaker == "Ana Croatian" ||
      //  req.body.Speaker == "Ana Rita" ||
      //  req.body.Speaker == "Ana English" ||
      //  req.body.Speaker == "Anas" ||
      //  req.body.Speaker == "André" ||
      //  req.body.Speaker == "Andreas German" ||
      //  req.body.Speaker == "Andrew Smooth" ||
      //  req.body.Speaker == "Andy Acting" ||
      //  req.body.Speaker == "Angela Podcast" ||
      //  req.body.Speaker == "Aika - Animated" ||
      //  req.body.Speaker == "Anjali - Soothing" ||
      //  req.body.Speaker == "Anna Kim" ||
      //  req.body.Speaker == "Annie K" ||
      //  req.body.Speaker == "Anton Dark" ||
      //  req.body.Speaker == "Anton - Narrator" ||
      //  req.body.Speaker == "Antonio - Acting" ||
      //  req.body.Speaker == "Anushri - Natural" ||
      //  req.body.Speaker == "Apollo - Documentary" ||
      //  req.body.Speaker == "Apple - Quirky" ||
      //  req.body.Speaker == "Arabella - Narrator" ||
      //  req.body.Speaker == "Archer - Conversational" ||
      //  req.body.Speaker == "Arianna Huffington" ||
      //  req.body.Speaker == "Arthur - Energetic" ||
      //  req.body.Speaker == "Arthur - Acting" ||
      //  req.body.Speaker == "Ashar - Storyteller" ||
      //  req.body.Speaker == "Ashish - Hindi Storyteller" ||
      //  req.body.Speaker == "Ashley - Travel Agency" ||
      //  req.body.Speaker == "French - Storyteller" ||
      //  req.body.Speaker == "Audrey - French" ||
      //  req.body.Speaker == "Austin - Dramatic Narration" ||
      //  req.body.Speaker == "Autumn Veil - Warm" ||
      //  req.body.Speaker == "Ava - German" ||
      //  req.body.Speaker == "Avendro - Turkish" ||
      //  req.body.Speaker == "Ayesha - Energetic Indian" ||
      //  req.body.Speaker == "Oxley - Hardscrabble" ||
      //  req.body.Speaker == "Giffen - Confident" ||
      //  req.body.Speaker == "Balazs - Commentor" ||
      //  req.body.Speaker == "Balkanika - Slavic Narrator" ||
      //  req.body.Speaker == "Bárbara - Spanish" ||
      //  req.body.Speaker == "Bartholomeus Bösewicht - Grim and Gruesome" ||
      //  req.body.Speaker == "Beata Pro - Polish" ||
      //  req.body.Speaker == "Bee Ard - Clear" ||
      //  req.body.Speaker == "Belle - Conversational" ||
      //  req.body.Speaker == "belma - dynamic" ||
      //  req.body.Speaker == "ben - German" ||
      //  req.body.Speaker == "Benjamin - Deep" ||
      //  req.body.Speaker == "Benji - Calm" ||
      //  req.body.Speaker == "Beth - Gentle" ||
      //  req.body.Speaker == "Bob - English" ||
      //  req.body.Speaker == "Booker - Story Man" ||
      //  req.body.Speaker == "Borges" ||
      //  req.body.Speaker == "Boston Cob - Wicked" ||
      //  req.body.Speaker == "Boyd - Narrator" ||
      //  req.body.Speaker == "Bunty – Reel" ||
      //  req.body.Speaker == "Busy Bea - Corporate" ||
      //  req.body.Speaker == "Cal - Deep" ||
      //  req.body.Speaker == "Otman - Turkish Audioguide" ||
      //  req.body.Speaker == "Camille Martin - French" ||
      //  req.body.Speaker == "Can - Conversational" ||
      //  req.body.Speaker == "carla - children's story narrator" ||
      //  req.body.Speaker == "Carla - Conversational" ||
      //  req.body.Speaker == "carla - vsl" ||
      //  req.body.Speaker == "carla - whispery asmr" ||
      //  //req.body.Speaker == "Carla – Playful" ||
      //  req.body.Speaker == "carmelo la rosa - italian" ||
      //  req.body.Speaker == "carter the mountain king" ||
      //  req.body.Speaker == "carter's edge" ||
      //  req.body.Speaker == "carter motivational" ||
      //  req.body.Speaker == "carter sutra" ||
      //  req.body.Speaker == "casey - clean, crisp female voice" ||
      //  req.body.Speaker == "cassidy" ||
      //  req.body.Speaker == "cat - droll and dry" ||
      //  req.body.Speaker == "cavit p. - energetic" ||
      //  req.body.Speaker == "cavit pancar - epic, powerful, historical" ||
      //  req.body.Speaker ==
      //    "celia kwentista - storyteller of children's stories" ||
      //  req.body.Speaker ==
      //    "charlie - bright and open narratives and stories" ||
      //  req.body.Speaker == "charmion - soft and husky" ||
      //  req.body.Speaker == "chelsea" ||
      //  req.body.Speaker == "chill phil vf – calm meditative narrator" ||
      //  req.body.Speaker == "chris basetta - audio books" ||
      //  //req.body.Speaker == "Chris Basetta – Social Media" ||
      //  req.body.Speaker == "chris brift" ||
      //  req.body.Speaker == "christian alexander" ||
      //  req.body.Speaker == "christian plasa - entertainment & tv" ||
      //  //req.body.Speaker == "Christian Plasa – Warm Voice" ||
      //  req.body.Speaker == "christian" ||
      //  req.body.Speaker == "christoffer weiss" ||
      //  req.body.Speaker == "christopher - friendly guy next door" ||
      //  req.body.Speaker == "christopher - old american" ||
      //  req.body.Speaker == "cicek - joyful, dynamic storyteller" ||
      //  req.body.Speaker == "clara - relaxing" ||
      //  req.body.Speaker == "claudia whispers-spanish" ||
      //  req.body.Speaker == "clemens hartmann 3 - the narrator" ||
      //  req.body.Speaker == "clyde - vintage male radio announcer" ||
      //  req.body.Speaker == "cocky male villain voice" ||
      //  req.body.Speaker == "cody - energetic upbeat educato" ||
      //  req.body.Speaker == "conversational carl" ||
      //  req.body.Speaker == "conversational kaimil" ||
      //  req.body.Speaker == "cornelius" ||
      //  req.body.Speaker == "cowboy bob vf – aged american storyteller" ||
      //  req.body.Speaker == "cowboy" ||
      //  req.body.Speaker == "curt - midwestern man - cosmic storyteller" ||
      //  req.body.Speaker == "dakota h" ||
      //  req.body.Speaker ==
      //    "damian - suspense - thrill - horror - tense - scary" ||
      //  req.body.Speaker == "dan - warm conversational" ||
      //  req.body.Speaker == "Daniel - news" ||
      //  req.body.Speaker == "daniela - friendly host" ||
      //  req.body.Speaker == "danielle - canadian narrator" ||
      //  req.body.Speaker == "danish khan - expressive old voice" ||
      //  req.body.Speaker == "darwin - mature suspense voice" ||
      //  req.body.Speaker == "david - american narrator" ||
      //  req.body.Speaker == "david - british documentary" ||
      //  req.body.Speaker == "david - british storyteller" ||
      //  req.body.Speaker == "david - epic movie trailer" ||
      //  req.body.Speaker == "david - gruff cowboy" ||
      //  req.body.Speaker == "david castlemore - newsreader and educator" ||
      //  req.body.Speaker == "david eclipse" ||
      //  req.body.Speaker == "david" ||
      //  req.body.Speaker == "david's audiobook - story telling generic" ||
      //  req.body.Speaker == "declan sage - wise, deliberate, captivating" ||
      //  req.body.Speaker == "deep lax" ||
      //  req.body.Speaker == "deep ray – deep voice of god" ||
      //  req.body.Speaker ==
      //    "delia – professional radio romanian female voice" ||
      //  req.body.Speaker == "demon monster" ||
      //  req.body.Speaker == "derin roman – epic, dark, powerful" ||
      //  req.body.Speaker == "devi – clear hindi pronunciation" ||
      //  req.body.Speaker == "diana – smooth audio books" ||
      //  req.body.Speaker == "dimi" ||
      //  req.body.Speaker == "dmitry" ||
      //  req.body.Speaker == "doacast" ||
      //  req.body.Speaker == "dodong macoy – the cebuano advertising" ||
      //  //req.body.Speaker == "Doga" ||
      //  req.body.Speaker == "donovan" ||
      //  req.body.Speaker == "doreen pelz – reporter with passion for radio" ||
      //  req.body.Speaker == "dr. von fusion vf – quirky mad scientist" ||
      //  req.body.Speaker == "drew – deep, soothing, guided meditation" ||
      //  req.body.Speaker == "dyego noticias" ||
      //  req.body.Speaker == "edward – british, dark, seductive, low" ||
      //  req.body.Speaker == "Edward Narrator" ||
      //  req.body.Speaker == "Efrayn - Spanish" ||
      //  req.body.Speaker == "Elena – stories and narrations" ||
      //  req.body.Speaker == "elias – social media, podcasts" ||
      //  req.body.Speaker == "Ember – energetic confident protagonist" ||
      //  req.body.Speaker == "Emilia – german narrator" ||
      //  req.body.Speaker == "Emilie Lacroix" ||
      //  req.body.Speaker == "Emily – whisper" ||
      //  req.body.Speaker == "Emma – adorable and upbeat" ||
      //  req.body.Speaker == "Emma Taylor" ||
      //  req.body.Speaker == "Emma - Dutch" ||
      //  req.body.Speaker == "English – French accent narration" ||
      //  req.body.Speaker == "Enrique Mondragón" ||
      //  req.body.Speaker == "Eric – pro narrator" ||
      //  req.body.Speaker == "Eryn – American Southern, casual & fun" ||
      //  req.body.Speaker == "Eryn – natural conversational" ||
      //  req.body.Speaker == "Faiq – Standard Hindi" ||
      //  req.body.Speaker == "Father Christmas – magical storyteller" ||
      //  req.body.Speaker == "Feelam Mac – feeling Amerikano English narrator" ||
      //  req.body.Speaker == "Fefa Ini" ||
      //  req.body.Speaker == "Felicity – young and well-spoken" ||
      //  req.body.Speaker == "Felix – smooth German chaos" ||
      //  req.body.Speaker == "Fernando Martinez" ||
      //  req.body.Speaker == "Finnegan – exciting children’s stories" ||
      //  req.body.Speaker == "Flicker – cheerful fairy & sparkly sweetness" ||
      //  //req.body.Speaker == "Francesca’s Secret" ||
      //  req.body.Speaker == "Francesco – premium" ||
      //  req.body.Speaker == "Francesco - Italian" ||
      //  req.body.Speaker == "Frank – warm, intimate narrator" ||
      //  req.body.Speaker == "Frederick – calm & soothing meditation" ||
      //  req.body.Speaker == "Frederick Surrey" ||
      //  req.body.Speaker == "Unreal Tone 2003 – gaming voice" ||
      //  req.body.Speaker == "Gareth – clear & grounded narration" ||
      //  req.body.Speaker == "Gaurav P. – relatable Hindi voice" ||
      //  req.body.Speaker == "Géza B." ||
      //  req.body.Speaker == "Ghizlane" ||
      //  req.body.Speaker == "Gianp – clear & upbeat (edu)" ||
      //  req.body.Speaker == "Gianp – narrative storytelling" ||
      //  req.body.Speaker == "Gianp – news & documentary" ||
      //  req.body.Speaker == "Gianp – social media & ads" ||
      //  req.body.Speaker == "Giovanni Rossi – giovane" ||
      //  req.body.Speaker == "God – divine narrator" ||
      //  req.body.Speaker == "Grandpa Georg – funny & gruff" ||
      //  req.body.Speaker == "Grandpa Spuds Oxley" ||
      //  req.body.Speaker == "Granny Lawitch – witchy and raspy" ||
      //  req.body.Speaker == "Gregory – tech reviewer & social media" ||
      //  req.body.Speaker == "Grimblewood Thornwhisker – snarky gnome" ||
      //  req.body.Speaker == "Guadeloupe Merryweather – pirate voice" ||
      //  req.body.Speaker == "Guillaume – French narration & voiceover" ||
      //  req.body.Speaker == "Gulab – mature, narrative voice" ||
      //  req.body.Speaker == "Guru – rich, bass Hindi voice" ||
      //  req.body.Speaker == "Hale – great for commercials!" ||
      //  req.body.Speaker == "Halimawmaw – voice of horror (boses ng lagim)" ||
      //  req.body.Speaker == "Halley – friendly & expressive" ||
      //  req.body.Speaker == "Hamid – professional & sincere" ||
      //  req.body.Speaker == "Hanka (beta) – serene & futuristic" ||
      //  req.body.Speaker == "Hans Kraft – efficient & direct" ||
      //  req.body.Speaker == "Hans C. – articulate & confident" ||
      //  req.body.Speaker == "Harrison Gale – The Velvet Voice" ||
      //  req.body.Speaker == "Haseeb – Canadian French" ||
      //  req.body.Speaker == "Haseeb – Canadian narration" ||
      //  req.body.Speaker == "Haven Sands – warm & soothing" ||
      //  req.body.Speaker == "Haytham – conversational tone" ||
      //  req.body.Speaker == "Haytham – professional narrative" ||
      //  req.body.Speaker == "Health News – narrator" ||
      //  req.body.Speaker == "Helena – kids' storyteller" ||
      //  req.body.Speaker == "Brad – clear documentary narrator" ||
      //  req.body.Speaker == "Brad – happy to help" ||
      //  req.body.Speaker == "Brad – radio/TV/podcast/stadium" ||
      //  req.body.Speaker == "Brad – your favorite boyfriend" ||
      //  req.body.Speaker == "Himanshu Kumar – clear and grounded" ||
      //  req.body.Speaker == "Hinata – gentle & expressive" ||
      //  req.body.Speaker == "Hiro Satake – confident & composed" ||
      //  req.body.Speaker == "Hope – corporate training voice" ||
      //  req.body.Speaker == "Hope – natural conversations" ||
      //  req.body.Speaker == "Hope – smooth talker" ||
      //  req.body.Speaker == "Hope – soothing narrator" ||
      //  req.body.Speaker == "Hope – the podcaster" ||
      //  req.body.Speaker == "Hope – the storyteller" ||
      //  req.body.Speaker == "Hope – upbeat and clear" ||
      //  req.body.Speaker == "Hope – your conversational bestie" ||
      //  req.body.Speaker == "Huyen – warm & articulate" ||
      //  req.body.Speaker == "Hyuk – modern & composed" ||
      //  req.body.Speaker == "Ian Cartwell – suspense & thriller" ||
      //  req.body.Speaker == "Ingmar – intimately mysterious" ||
      //  req.body.Speaker == "Irem – composed & modern" ||
      //  req.body.Speaker == "Iris – romantic tone" ||
      //  req.body.Speaker == "Ishibashi – strong Japanese male voice" ||
      //  req.body.Speaker == "Isla – calm & articulate" ||
      //  req.body.Speaker == "Ivy – free spirit" ||
      //  req.body.Speaker == "Ivy – alluring tone" ||
      //  req.body.Speaker == "J. Bengt – audiobook narrator" ||
      //  req.body.Speaker == "J – classic audiobook narrator" ||
      //  req.body.Speaker == "Jack Bass – calm & gritty storyteller" ||
      //  req.body.Speaker == "Jackie Shaw – energetic & friendly" ||
      //  req.body.Speaker == "Jaime Fregoso – professional announcer" ||
      //  req.body.Speaker == "Jaime – tu locutor online" ||
      //  req.body.Speaker == "Jamahal – smooth & soulful" ||
      //  req.body.Speaker == "James – husky & engaging" ||
      //  req.body.Speaker == "James – narrative & story" ||
      //  req.body.Speaker == "James – serious & grim" ||
      //  req.body.Speaker == "James – native Dutch voice" ||
      //  req.body.Speaker == "James Gao – confident & articulate" ||
      //  req.body.Speaker == "Jameson – guided meditation" ||
      //  req.body.Speaker == "Jan – kind & gentle" ||
      //  req.body.Speaker == "Jan – comforting tone" ||
      //  req.body.Speaker == "Jane – audiobook narrator" ||
      //  req.body.Speaker == "Jane Doe – soft tone" ||
      //  req.body.Speaker == "Jann – Flemish voice" ||
      //  req.body.Speaker == "Janvi – expressive Indian voice" ||
      //  req.body.Speaker == "Jawid Iqbal – professional tone" ||
      //  req.body.Speaker == "Jax Meridian – cinematic & edgy" ||
      //  req.body.Speaker == "Jay – proper Mancunian" ||
      //  req.body.Speaker == "Jay – soft & introspective" ||
      //  req.body.Speaker == "Jayce – modern tone" ||
      //  req.body.Speaker == "Jaysoft – gentle tone" ||
      //  req.body.Speaker == "Jean Petit – youthful French energy" ||
      //  req.body.Speaker == "Jeevan – expressive Indian voice" ||
      //  req.body.Speaker == "Jeff – clear & professional" ||
      //  req.body.Speaker == "Jenna – warm & articulate" ||
      //  req.body.Speaker == "Jenny – upbeat corporate" ||
      //  req.body.Speaker == "Jerry – corporate narrator" ||
      //  req.body.Speaker == "Jerry – calm & soothing" ||
      //  req.body.Speaker == "Jerry – presenter & announcer" ||
      //  req.body.Speaker == "Jerry B. – storyteller & documentary" ||
      //  req.body.Speaker == "Jerry B. – evil & horror narrator" ||
      //  req.body.Speaker == "Jerry B. – hyper-real & conversational" ||
      //  req.body.Speaker == "Jerry B. – energetic tags & promos" ||
      //  req.body.Speaker == "Jerry Beharry – conversational" ||
      //  req.body.Speaker == "Jerry – default professional" ||
      //  req.body.Speaker == "Jessica – character & animation" ||
      //  req.body.Speaker == "Jessy – bright & friendly" ||
      //  req.body.Speaker == "Jhenny – warm, smooth, & fluent" ||
      //  req.body.Speaker == "Jhenny – meditation & affirmations" ||
      //  req.body.Speaker == "Jhenny – calm, soft & sweet" ||
      //  req.body.Speaker == "Joe Inglewood – bold & urban cool" ||
      //  req.body.Speaker == "Joel – poetic recital" ||
      //  req.body.Speaker == "Joey – upbeat news host" ||
      //  req.body.Speaker == "John Doe – deep & cinematic" ||
      //  req.body.Speaker == "John Doe – calm, clear, & steady" ||
      //  req.body.Speaker == "John Doe – gentle & compassionate" ||
      //  req.body.Speaker == "John Shaw – polite customer care" ||
      //  req.body.Speaker == "Johnny Boy – action movie voice" ||
      //  req.body.Speaker == "Johnny Kid – serious & youthful" ||
      //  req.body.Speaker == "Jonas – calm Swedish explainer" ||
      //  req.body.Speaker == "José Borda – deep & resonant" ||
      //  req.body.Speaker == "José Borda – expressive & emotional" ||
      //  req.body.Speaker == "Josh T. – clear & casual professional" ||
      //  req.body.Speaker == "Juan Carlos – narrative warmth" ||
      //  req.body.Speaker == "Juan Manuel – steady & sincere" ||
      //  req.body.Speaker == "Julian – classic British presence" ||
      //  req.body.Speaker == "Juniper – quirky & cheerful" ||
      //  req.body.Speaker == "Jurek – warm & melodic narrator" ||
      //  req.body.Speaker == "Jusuf – Balkan storyteller" ||
      //  req.body.Speaker == "Kabayan – Filipino newscaster tone" ||
      //  req.body.Speaker == "Kade Murdock – modern & confident" ||
      //  req.body.Speaker == "Kai – calm, modern narrator" ||
      //  req.body.Speaker == "Kallixis – monstrous & deep" ||
      //  req.body.Speaker == "Kanika – relatable Hindi voice" ||
      //  req.body.Speaker == "Kanika – cozy late-night storyteller" ||
      //  req.body.Speaker == "Karan – bold & charismatic Hindi voice" ||
      //  req.body.Speaker == "Karl – calm, professional presence" ||
      //  req.body.Speaker == "Karl – poised & trustworthy narrator" ||
      //  req.body.Speaker == "Kassandra – Seer & Oracle" ||
      //  req.body.Speaker == "Katie – English customer support tone" ||
      //  req.body.Speaker == "Kayla – urban & casual tone" ||
      //  req.body.Speaker == "Kishan – authoritative narrator" ||
      //  req.body.Speaker == "Knox – dark, cinematic grit" ||
      //  req.body.Speaker == "Koko – teenage dramatist" ||
      //  req.body.Speaker == "Kaimil – casual & conversational" ||
      //  req.body.Speaker == "Krishna – energetic Hindi voice" ||
      //  req.body.Speaker == "Kuya Chris – encouraging voice coach" ||
      //  req.body.Speaker == "Kuya Jerry – your Trivia DJ" ||
      //  req.body.Speaker == "Kuya Jerry – student storyteller" ||
      //  req.body.Speaker == "Kuya Manny – thoughtful narrator" ||
      //  req.body.Speaker == "Kuya Pedro – voice of healing & meditation" ||
      //  req.body.Speaker == "Kuya VoiceOver – Tagalog documentary tone" ||
      //  req.body.Speaker == "KW Smith – mellow bass narrator" ||
      //  req.body.Speaker == "Kylee – modern & upbeat narrator" ||
      //  req.body.Speaker == "Labhaoise – Irish narrator voice" ||
      //  req.body.Speaker == "Laksh – young & emotional" ||
      //  req.body.Speaker == "Lana – meditation & mindfulness guide" ||
      //  req.body.Speaker == "Larisa – dramatic & theatrical actress" ||
      //  req.body.Speaker == "Lavender – nurturing educator voice" ||
      //  req.body.Speaker == "Lavish – bedtime storyteller" ||
      //  req.body.Speaker == "Lax – laid-back lifestyle voice" ||
      //  req.body.Speaker == "Lea – explainer & instructor voice" ||
      //  req.body.Speaker == "Lea – warm & clear explainer" ||
      //  req.body.Speaker == "Lee – Aussie narrator voice" ||
      //  req.body.Speaker == "Leo – energetic Hindi narrator" ||
      //  req.body.Speaker == "Leo – energetic Indian voice" ||
      //  req.body.Speaker == "Léo – Québec French narrator" ||
      //  req.body.Speaker == "Leo – Spanish kid character voice" ||
      //  req.body.Speaker == "Leon – fiction & fantasy narrator" ||
      //  req.body.Speaker == "Leoni – elegant narrative voice" ||
      //  req.body.Speaker == "Leonie – graceful & introspective" ||
      //  req.body.Speaker == "Liberty X – stylish AI voice" ||
      //  req.body.Speaker == "Lilith – demon queen & dark seductress" ||
      //  req.body.Speaker == "Linda Fiore – elegant & lyrical voice" ||
      //  req.body.Speaker == "Lively Amy – cheerful & animated voice" ||
      //  req.body.Speaker == "Lizy – young & sophisticated narrator" ||
      //  req.body.Speaker == "Llorando Espero – dramatic Spanish narrator" ||
      //  req.body.Speaker == "Locução – Brazilian promo voice" ||
      //  req.body.Speaker == "Louisa – professional & composed voice" ||
      //  req.body.Speaker == "Luca Brasi – gentle, brooding tone" ||
      //  req.body.Speaker == "Luca Brasi – intimate & reflective tone" ||
      //  req.body.Speaker == "Luca Brasi – deep & resonant presence" ||
      //  req.body.Speaker == "Lucan Rook – energetic & heroic voice" ||
      //  req.body.Speaker == "Lucy Fennek – calm audiobook narrator" ||
      //  req.body.Speaker == "Lucy Fennek – fiction audiobook narrator" ||
      //  req.body.Speaker == "Lumina – clear & natural narrator" ||
      //  req.body.Speaker == "Luna – mysterious & lyrical voice" ||
      //  req.body.Speaker == "Lutz – chuckling & giggly voice" ||
      //  req.body.Speaker == "Lyla – Victorian British voice" ||
      //  req.body.Speaker == "Maciek – friendly & modern narrator" ||
      //  req.body.Speaker == "Mademoiselle French – cultured French narrator" ||
      //  req.body.Speaker == "Mademoiselle French – audiotel system voice" ||
      //  req.body.Speaker ==
      //    "Mademoiselle French – conversational French voice" ||
      //  req.body.Speaker ==
      //    "Mademoiselle French – institutional French voice" ||
      //  req.body.Speaker == "Mademoiselle French – e-learning narrator" ||
      //  req.body.Speaker == "Madsri – friendly Tamil voice" ||
      //  req.body.Speaker == "Magdalena – warm & trustworthy Polish voice" ||
      //  req.body.Speaker == "Hungarian Male – calm native narrator" ||
      //  req.body.Speaker == "Mahidevran – bold & articulate narrator" ||
      //  req.body.Speaker == "Maicolangel – expressive & lively narrator" ||
      //  req.body.Speaker == "Makito – playful Tagalog/Filipino mascot voice" ||
      //  req.body.Speaker == "Malena – romantic tango-style narrator" ||
      //  req.body.Speaker == "Manav – husky & conversational narrator" ||
      //  req.body.Speaker == "Marc Aurèle – Stoic & meditative narrator" ||
      //  req.body.Speaker == "Marc Weber – nonfiction audiobook narrator" ||
      //  req.body.Speaker == "Marcel – suave & stylish French voice" ||
      //  req.body.Speaker == "Marcotrox – Italian narrator & storyteller" ||
      //  req.body.Speaker == "Marie – warm & articulate narrator" ||
      //  req.body.Speaker == "Mark – conversational AI voice" ||
      //  req.body.Speaker == "Mark – relaxed & natural conversation voice" ||
      //  req.body.Speaker == "Markus Kästler – documentary & podcast narrator" ||
      //  req.body.Speaker ==
      //    "Martin Dupont – charming & reflective French voice" ||
      //  req.body.Speaker == "Martin Dupont – intimate & poetic French voice" ||
      //  req.body.Speaker == "Martin Dupont – profound & reflective narrator" ||
      //  req.body.Speaker == "Martin Li – calm & thoughtful narrator" ||
      //  req.body.Speaker == "Martin Osborne – refined British narrator" ||
      //  req.body.Speaker == "Martin Osborne – polished & authoritative voice" ||
      //  req.body.Speaker == "Martin Osborne – elegant & executive voice" ||
      //  req.body.Speaker == "Martin Osborne – confident & warm narrator" ||
      //  req.body.Speaker == "Martin Osborne – inspiring & clear narrator" ||
      //  req.body.Speaker == "Mathew – versatile tutorial & audiobook voice" ||
      //  req.body.Speaker == "Matthew – casual & clear American voice" ||
      //  req.body.Speaker ==
      //    "Matthew Schmitz – reflective & exploratory narrator" ||
      //  req.body.Speaker ==
      //    "Matthew Schmitz – gritty & complex character voice" ||
      //  req.body.Speaker == "Matthew Schmitz – relaxed & friendly narrator" ||
      //  req.body.Speaker ==
      //    "Matthew Schmitz – theatrical villain & aristocratic tyrant" ||
      //  req.body.Speaker == "Matthew Schmitz – warm & professional narrator" ||
      //  req.body.Speaker == "Matthew Schmitz – late-night mystic narrator" ||
      //  req.body.Speaker == "Matthew Schmitz – wise & nostalgic storyteller" ||
      //  req.body.Speaker == "Matthew Schmitz – old timer mountain man" ||
      //  req.body.Speaker == "Matthew Schmitz – infernal & wicked voice" ||
      //  req.body.Speaker ==
      //    "Matthew Schmitz – whispering spirit of gentle calm" ||
      //  req.body.Speaker == "Matthew Schmitz – measured & sincere narrator" ||
      //  req.body.Speaker == "Mauricio – global English narrator" ||
      //  req.body.Speaker == "Mauricio – confident & engaging narrator" ||
      //  req.body.Speaker == "Maya – young & upbeat Australian narrator" ||
      //  req.body.Speaker == "Maya J – friendly & cheerful narrator" ||
      //  req.body.Speaker ==
      //    "Medraut – theatrical villain & sardonic sovereign" ||
      //  req.body.Speaker == "Meera – conversational Tamil narrator" ||
      //  req.body.Speaker == "Meher – mysterious & refined audiobook voice" ||
      //  req.body.Speaker == "Mexitony – energetic & vibrant Mexican narrator" ||
      //  req.body.Speaker == "Mía Evans – polished & confident narrator" ||
      //  req.body.Speaker == "Mía García – informative & composed narrator" ||
      //  req.body.Speaker == "Mía – cinematic sci-fi-inspired narrator" ||
      //  req.body.Speaker ==
      //    "Michael C. Vincent – cinematic & authoritative voice" ||
      //  req.body.Speaker == "Michael Mouse – high-energy comic voice" ||
      //  req.body.Speaker == "Michael – grounded & confident narrator" ||
      //  req.body.Speaker ==
      //    "Mike L – Romanian narrator for VO, radio & audiobooks" ||
      //  req.body.Speaker == "Mila – elegant & refined narrator" ||
      //  req.body.Speaker == "Milena – warm & clear explainer voice" ||
      //  req.body.Speaker == "Milly Maple – playful & magical storyteller" ||
      //  req.body.Speaker == "Milo – calm & meditative narrator" ||
      //  req.body.Speaker == "Miranda – confident & polished narrator" ||
      //  req.body.Speaker == "Miss Radio – confident & upbeat host voice" ||
      //  req.body.Speaker == "Mister Radio – smooth & magnetic host voice" ||
      //  req.body.Speaker == "Miz – bold & character-driven narrator" ||
      //  req.body.Speaker == "Mo Wiseman – smooth & wise narrator" ||
      //  req.body.Speaker == "Mohammed – grounded & introspective narrator" ||
      //  req.body.Speaker == "Mona – graceful & articulate narrator" ||
      //  req.body.Speaker == "Monika Sogam – customer care voice (Hindi)" ||
      //  req.body.Speaker ==
      //    "Monika Sogam – suspense & horror storyteller (Hindi)" ||
      //  req.body.Speaker == "Monika Sogam – versatile Hindi-English narrator" ||
      //  req.body.Speaker == "Monsieur – elegant French narrator" ||
      //  req.body.Speaker == "Mordred – theatrical villain voice (German)" ||
      //  req.body.Speaker ==
      //    "Mortimer Folchart – professional audiobook narrator" ||
      //  req.body.Speaker == "Motivational Coach – bold leadership voice" ||
      //  req.body.Speaker == "Muhammad Umm – grounded & heartfelt storyteller" ||
      //  req.body.Speaker == "Muskaan – bubbly & casual Hindi narrator" ||
      //  req.body.Speaker == "Mylène – conversational French narrator" ||
      //  req.body.Speaker == "Myrddin – mystical narrator & mentor" ||
      //  req.body.Speaker == "Nadia – clear & professional narrator" ||
      //  req.body.Speaker == "Nana Leoning – authentic Ilocana storyteller" ||
      //  req.body.Speaker == "Narrator A – cinematic & authoritative VO pro" ||
      //  req.body.Speaker ==
      //    "Nassim – clear & global-ready corporate narrator" ||
      //  req.body.Speaker == "Natasha – gentle & meditative narrator" ||
      //  req.body.Speaker == "Natasha – gentle & neutral voice narrator" ||
      //  req.body.Speaker == "Nelz – calm & supportive voice guide" ||
      //  req.body.Speaker == "Nathaniel C. – customer care agent voice" ||
      //  req.body.Speaker ==
      //    "Nathaniel C. – deep British voice of distinction" ||
      //  req.body.Speaker == "Nayva – expressive audiobook narrator" ||
      //  req.body.Speaker == "Nayva – poised and heartfelt narrator" ||
      //  req.body.Speaker == "Ned – energetic nutrition & fitness expert" ||
      //  req.body.Speaker == "Neel – expressive multilingual narrator" ||
      //  req.body.Speaker == "Nichalia Schwartz – gentle & sweet voice" ||
      //  req.body.Speaker ==
      //    "Nichalia – warm, articulate & compassionate voice" ||
      //  req.body.Speaker == "Nicola Lorusso – refined Italian narrator" ||
      //  req.body.Speaker == "Nicolas – calm & clear educational narrator" ||
      //  req.body.Speaker == "Nicolas Petit – polished & relatable narrator" ||
      //  req.body.Speaker == "Nikita – vibrant & youthful Hindi narrator" ||
      //  req.body.Speaker == "Nila – elegant & fluent Tamil narrator" ||
      //  req.body.Speaker == "Nila – warm & expressive Tamil narrator" ||
      //  req.body.Speaker ==
      //    "Ninoska – friendly voice in Latin American Spanish" ||
      //  req.body.Speaker == "Noel Natal – uplifting Latin narrator" ||
      //  req.body.Speaker == "Norah – warm, expressive Latina narrator" ||
      //  req.body.Speaker == "Nova – kind & caring companion voice" ||
      //  req.body.Speaker ==
      //    "Oliver Haddington – refined British voice of elegance" ||
      //  req.body.Speaker ==
      //    "Oliver – poised and clear conversational narrator" ||
      //  req.body.Speaker == "Ondřej – resonant Czech voice narrator" ||
      //  req.body.Speaker == "Onildo F. Rocha – soulful Brazilian narrator" ||
      //  req.body.Speaker == "Oracle X – voice of fate and prophecy" ||
      //  req.body.Speaker == "Otani – cinematic & articulate narrator" ||
      //  req.body.Speaker == "Otto – cheerful German neighbor voice" ||
      //  req.body.Speaker == "Otto – animated & playful German character" ||
      //  req.body.Speaker == "Oxley – sinister and calculating villain voice" ||
      //  req.body.Speaker == "Pandu – your cheerful & innocent companion" ||
      //  req.body.Speaker ==
      //    "Parker Springfield – professional broadcast narrator" ||
      //  req.body.Speaker == "Patrick – expressive Irish storyteller" ||
      //  req.body.Speaker == "Patrick – German voice with storyteller charm" ||
      //  req.body.Speaker == "Patrick – clear & friendly international voice" ||
      //  req.body.Speaker ==
      //    "Pauline – engaging & friendly Australian narrator" ||
      //  req.body.Speaker == "Paweł – clear & trustworthy Polish narrator" ||
      //  req.body.Speaker == "Peter – upbeat & friendly young adult voice" ||
      //  req.body.Speaker == "Peter – confident & friendly product narrator" ||
      //  req.body.Speaker ==
      //    "Peter Hartlapp – polished German voice actor & host" ||
      //  req.body.Speaker == "Peter Owen – calm & articulate factual voice" ||
      //  req.body.Speaker == "Peter – clear & conversational narrator" ||
      //  req.body.Speaker == "Piper – energetic & clear lifestyle narrator" ||
      //  req.body.Speaker == "Pocholo Gonzales – high-impact promo voice" ||
      //  req.body.Speaker == "Pochology – warm & conversational storyteller" ||
      //  req.body.Speaker == "Prakash – steady & relatable storyteller" ||
      //  req.body.Speaker ==
      //    "Pratima – easygoing & conversational Hindi voice" ||
      //  req.body.Speaker ==
      //    "Prinz Pricklig – sparkling, whispery magic voice" ||
      //  req.body.Speaker == "Priyanka Sogam – soothing late-night narrator" ||
      //  req.body.Speaker ==
      //    "Pro Narrator – expressive & masterful storyteller" ||
      //  req.body.Speaker ==
      //    "Prof. Mandrake – sardonic & scholarly razor-tongue" ||
      //  req.body.Speaker ==
      //    "Putri Maharani – graceful & culturally warm narrator" ||
      //  req.body.Speaker == "Radio & Ad Voice – powerful broadcast energy" ||
      //  req.body.Speaker ==
      //    "Rahul Bharadwaj – fiery, motivational high-energy voice" ||
      //  req.body.Speaker == "Rajesh – articulate British Indian narrator" ||
      //  req.body.Speaker == "Raju – human-like customer support voice" ||
      //  req.body.Speaker == "Raju – warm & relatable Indian voice" ||
      //  req.body.Speaker == "Ramaa – energetic & conversational Tamil voice" ||
      //  req.body.Speaker == "Ramaa – confident & dynamic Tamil narrator" ||
      //  req.body.Speaker == "Ranbir – calm & conversational guide voice" ||
      //  req.body.Speaker == "Ranbir – warm & welcoming narrator" ||
      //  req.body.Speaker == "Ranga – deep & commanding Hindi voice" ||
      //  req.body.Speaker == "RedGlasses – upbeat & charismatic voiceover pro" ||
      //  req.body.Speaker ==
      //    "Regan – polished & neutral Mid-Atlantic narrator" ||
      //  req.body.Speaker == "Regina Martin – elegant & professional narrator" ||
      //  req.body.Speaker ==
      //    "Reginald – chilling & aristocratic villain voice" ||
      //  req.body.Speaker ==
      //    "Retro Radio Man – vintage transatlantic narrator" ||
      //  req.body.Speaker == "Reva – warm & familiar Hindi companion" ||
      //  req.body.Speaker == "Rick – rugged & cinematic everyman narrator" ||
      //  req.body.Speaker == "Rita – bright & youthful Brazilian voice" ||
      //  req.body.Speaker == "Riya Rao – casual & expressive Hindi voice" ||
      //  req.body.Speaker == "Rob – tough & weathered cinematic voice" ||
      //  req.body.Speaker ==
      //    "Robert – professional & focused business narrator" ||
      //  req.body.Speaker == "Robert Rob – confident & grounded narrator" ||
      //  req.body.Speaker == "Ron Mabuhay – heartful young storyteller voice" ||
      //  req.body.Speaker == "Roohi – serene & soulful meditation voice" ||
      //  req.body.Speaker == "Rory – warm & engaging Irish storyteller" ||
      //  req.body.Speaker == "Rudra – atmospheric & chilling horror narrator" ||
      //  req.body.Speaker == "Ruhaan – clear & composed Hindi narrator" ||
      //  req.body.Speaker == "Ruhaan – clear & balanced narrator" ||
      //  req.body.Speaker == "Ryan Kurk – vibrant & cinematic host voice" ||
      //  req.body.Speaker == "Saanu – gentle & calming voice guide" ||
      //  req.body.Speaker == "Sabine – fun & energetic explainer voice" ||
      //  req.body.Speaker == "Sagar – resonant & patriotic voice of India" ||
      //  req.body.Speaker == "Saira – upbeat & casual digital buddy voice" ||
      //  req.body.Speaker ==
      //    "Sam – calm & helpful narrator for support and stories" ||
      //  req.body.Speaker == "Sam – polished & warm narration voice" ||
      //  req.body.Speaker == "Samanta – expressive & warm Italian narrator" ||
      //  req.body.Speaker == "Samara X – smooth & stylish voice with mystery" ||
      //  req.body.Speaker == "Sami – elegant & modern Italian voice" ||
      //  req.body.Speaker ==
      //    "Sami – composed & credible Italian news anchor voice" ||
      //  req.body.Speaker == "Sana – gentle & heartfelt narration voice" ||
      //  req.body.Speaker == "Sandra – bold & strategic marketing guru voice" ||
      //  req.body.Speaker ==
      //    "Sanna Hartfield – fun & fearless Swedish narrator" ||
      //  req.body.Speaker ==
      //    "Sanna Hartfield – warm & conversational Swedish voice" ||
      //  req.body.Speaker ==
      //    "Sanna Hartfield – poised & expressive Swedish narrator" ||
      //  req.body.Speaker ==
      //    "Santiago Méndez – warm & eloquent Spanish narrator" ||
      //  req.body.Speaker == "Sara Martin – warm & trustworthy narrator" ||
      //  req.body.Speaker == "Sarah – crisp & clear professional narrator" ||
      //  req.body.Speaker == "Sawyer – composed & credible business narrator" ||
      //  req.body.Speaker == "Scheila – warm & conversational Latin narrato" ||
      //  req.body.Speaker ==
      //    "Screaming George – theatrical chaos & electric fury" ||
      //  req.body.Speaker == "Serafina – playful & elegant storytelling voice" ||
      //  req.body.Speaker == "Shakuntala – expressive Indian voice with heart" ||
      //  req.body.Speaker == "Shaun – poised & articulate British voiceover" ||
      //  req.body.Speaker == "Shaun – relaxed & relatable British voiceover" ||
      //  req.body.Speaker ==
      //    "Shayne – vibrant & friendly narrator with RJ charm" ||
      //  req.body.Speaker == "Shelby – clear & upbeat digital explainer" ||
      //  req.body.Speaker ==
      //    "Shelley – confident & articulate British narrator" ||
      //  req.body.Speaker == "Shrey – bold & thoughtful deep-toned narrator" ||
      //  req.body.Speaker == "Shrey – rich & expressive Hindi narrator" ||
      //  req.body.Speaker == "Skarsgård – deep, cinematic Nordic voice" ||
      //  req.body.Speaker ==
      //    "Sohbet Adamı – natural & relatable companion voice" ||
      //  req.body.Speaker == "Soothing Narrator – calm & meditative voice" ||
      //  req.body.Speaker == "Sophia – upbeat & youthful Australian narrator" ||
      //  req.body.Speaker ==
      //    "Stefan Rank – mellow & expressive radio narrator" ||
      //  req.body.Speaker == "Stefanos – calm & youthful narrator" ||
      //  req.body.Speaker == "Steven – clear & confident business narrator" ||
      //  req.body.Speaker == "Stuart – high-energy motivational voice" ||
      //  req.body.Speaker == "Suhaan – chill & witty Delhi guy voice" ||
      //  req.body.Speaker == "Susi – articulate & friendly female narrator" ||
      //  req.body.Speaker == "Tara – expressive & relatable Hindi narrator" ||
      //  req.body.Speaker == "Tarini – cheerful & expressive Hindi narrator" ||
      //  req.body.Speaker == "Tarun – warm & sincere Hindi-English narrator" ||
      //  req.body.Speaker == "Taylan – warm & thoughtful Turkish narrator" ||
      //  req.body.Speaker == "Taylan PKR – calm & insightful Turkish voice" ||
      //  req.body.Speaker ==
      //    "Pinky Rebucas – versatile & expressive Tagalog dubbing star" ||
      //  req.body.Speaker ==
      //    "The Voicemaster – iconic Filipino & Tagalog voiceover artist" ||
      //  req.body.Speaker == "Theo – thoughtful & warm narrator" ||
      //  req.body.Speaker ==
      //    "Theo Duclair – soulful & smooth Southern narrator" ||
      //  req.body.Speaker == "Theos – smooth & modern storyteller" ||
      //  req.body.Speaker == "Thomas – measured & informative explainer" ||
      //  req.body.Speaker == "Thomas Louis – articulate & composed narrator" ||
      //  req.body.Speaker == "Thorthugo – epic & cinematic voice of legend" ||
      //  req.body.Speaker ==
      //    "Tiffany Kim – gritty, articulate & cinematic voice" ||
      //  req.body.Speaker == "Timmy – cheerful & animated kids’ voice" ||
      //  req.body.Speaker ==
      //    "Tiya Maria – vintage Filipino horror storyteller" ||
      //  req.body.Speaker ==
      //    "Tom Magic – theatrical & charming illusionist voice" ||
      //  req.body.Speaker == "Tomasz Z – articulate & philosophical narrator" ||
      //  req.body.Speaker ==
      //    "Tomasz Zborek – composed & compassionate voice of reason" ||
      //  req.body.Speaker ==
      //    "Tony – warm & grounded Northern English narrator" ||
      //  req.body.Speaker == "Torsten – smooth & raspy storyteller with flair" ||
      //  req.body.Speaker == "Trang – gentle & heartfelt Vietnamese narrator" ||
      //  req.body.Speaker ==
      //    "Trung Caha – chill & stylish Vietnamese narrator" ||
      //  req.body.Speaker == "Tyler Kurk – witty & real millennial voice" ||
      //  req.body.Speaker ==
      //    "Uncle Mizan – nostalgic & wise storytelling uncle" ||
      //  req.body.Speaker == "Urdu Radio – elegant & classic Urdu radio voice" ||
      //  req.body.Speaker == "Veda Sky – naturally warm & grounded voice" ||
      //  req.body.Speaker == "Vijay – deep & reflective voice of wisdom" ||
      //  req.body.Speaker ==
      //    "Violetta – elegant & expressive European narrator" ||
      //  req.body.Speaker == "Vira – calm, articulate & versatile narrator" ||
      //  req.body.Speaker == "Viraj – smooth & gentle narrative voice" ||
      //  req.body.Speaker == "Vivie – upbeat & animated digital companion" ||
      //  req.body.Speaker ==
      //    "Voce Minatore – gritty & heartfelt audiobook narrator" ||
      //  req.body.Speaker ==
      //    "W. Clint Oxley – rugged storyteller with Western spirit" ||
      //  req.body.Speaker == "W. Darth Oxley – cinematic dark overlord voice" ||
      //  req.body.Speaker ==
      //    "W. L. Oxley – dignified voice with dramatic intensity" ||
      //  req.body.Speaker ==
      //    "W. Storytime Oxley – warm & classic tale spinner" ||
      //  req.body.Speaker ==
      //    "W. F. Strong – thoughtful & poetic Southern narrator" ||
      //  req.body.Speaker == "Will – bold & cinematic storytelling narrator" ||
      //  req.body.Speaker == "Will – sleek & high-energy voiceover performer" ||
      //  req.body.Speaker == "Will – tense & suspenseful thriller narrator" ||
      //  req.body.Speaker ==
      //    "Will – intense & emotionally charged storyteller" ||
      //  req.body.Speaker ==
      //    "Will – smart & high-impact voice for social media" ||
      //  req.body.Speaker == "William Shanks – elegant & thoughtful narration" ||
      //  req.body.Speaker == "Wyatt – wise & rustic cowboy storyteller" ||
      //  req.body.Speaker ==
      //    "Yagiz – sleek & modern narrator with digital polish" ||
      //  req.body.Speaker == "Yash M – warm & trustworthy Hindi voice" ||
      //  req.body.Speaker == "Yash M – globally warm & friendly digital guide" ||
      //  req.body.Speaker ==
      //    "Yasmin Alves – vibrant & expressive Brazilian narrator" ||
      //  req.body.Speaker ==
      //    "Zadok – colorful & character-rich performance voice" ||
      //  req.body.Speaker ==
      //    "Zafer – wise & composed narration with authority" ||
      //  req.body.Speaker == "Zara – soft & nurturing companion voice" ||
      //  req.body.Speaker ==
      //    "Zephlyn – mystic and ethereal storytelling voice" ||
      //  req.body.Speaker == "Zeus – epic & powerful deity narrator"
      //) {
      //  const result = await generalModelCall(
      //    "public/python/TTS_modules/coqui-urdu-xtts.py",
      //    req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
      //    "ur",
      //    referenceSpeaker
      //  );
      //  res.status(201).send("Process finished successfully!");
      //}
      if (
        req.body.Speaker == "Rohit" ||
        req.body.Speaker == "Divya" ||
        req.body.Speaker == "Aman" ||
        req.body.Speaker == "Rani"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Asad" ||
        req.body.Speaker == "E-Uzma" ||
        //req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Assamese (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Amit" ||
        req.body.Speaker == "Sita" ||
        req.body.Speaker == "Poonam" ||
        req.body.Speaker == "Rakesh"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Bengali (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Arjun" ||
        req.body.Speaker == "Aditi" ||
        req.body.Speaker == "Tapan" ||
        req.body.Speaker == "Rashmi" ||
        req.body.Speaker == "Arnav" ||
        req.body.Speaker == "Riya"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Tanishaa" ||
        req.body.Speaker == "E-Bashkar" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Bodo (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Bikram" ||
        req.body.Speaker == "Maya" ||
        req.body.Speaker == "Kalpana"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Chhattisgarhi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Bhanu" ||
        req.body.Speaker == "Champa"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Dogri (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Karan") {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Gujarati (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Yash" ||
        req.body.Speaker == "Neha"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (req.body.Speaker == "E-Dhwani" || req.body.Speaker == "E-Niranjan") {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Kannada (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Suresh" ||
        req.body.Speaker == "Anu" ||
        req.body.Speaker == "Chetan" ||
        req.body.Speaker == "Vidya"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Gagan" ||
        req.body.Speaker == "E-Sapna" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Kashmiri (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Anjali" ||
        req.body.Speaker == "Harish" ||
        req.body.Speaker == "Sanjay" ||
        req.body.Speaker == "Divya"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Malayalam (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Anjali" ||
        req.body.Speaker == "Anju" ||
        req.body.Speaker == "Harish"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (req.body.Speaker == "E-Sobhana" || req.body.Speaker == "E-Midhun") {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Manipuri (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Laishram" ||
        req.body.Speaker == "Ranjit"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Marathi") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Sanjay" ||
        req.body.Speaker == "Sunita" ||
        req.body.Speaker == "Nikhil" ||
        req.body.Speaker == "Radha" ||
        req.body.Speaker == "Varun" ||
        req.body.Speaker == "Isha"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Nepali (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Amrita") {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Odia") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Manas" ||
        req.body.Speaker == "Debjani"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Punjabi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Divjot" ||
        req.body.Speaker == "Gurpreet"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Sanskrit (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Aryan") {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Sindhi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Amit" ||
        req.body.Speaker == "Sita" ||
        req.body.Speaker == "Arjun" ||
        req.body.Speaker == "Aditi"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    } else if (req.body.Language == "Tamil") {
      if (req.body.Speaker == "Kavitha" || req.body.Speaker == "Jaya") {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Pallavi" ||
        req.body.Speaker == "E-Valluvar" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Anbu" ||
        req.body.Speaker == "E-Venba" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-sg") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Kumar" ||
        req.body.Speaker == "E-Saranya" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-lk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Kani" ||
        req.body.Speaker == "E-Surya" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-my") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Telugu (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Prakash" ||
        req.body.Speaker == "Lalitha" ||
        req.body.Speaker == "Kiran"
      ) {
        const result = await generalModelCall(
          "public/python/TTS_modules/parler-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
      if (
        req.body.Speaker == "E-Mohan" ||
        req.body.Speaker == "E-Shruti" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Afrikaans") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Adri" ||
        req.body.Speaker == "E-Willem" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-za") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Amharic") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Prakash" ||
        req.body.Speaker == "Lalitha" ||
        req.body.Speaker == "Kiran" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-et") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Albanian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Anila" ||
        req.body.Speaker == "E-Ilir" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-al") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Bengali (Bangladesh)") {
      if (
        req.body.Speaker == "E-Nabanita" ||
        req.body.Speaker == "E-Pradeep" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bd") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Azerbaijani") {
      if (
        req.body.Speaker == "E-Babek" ||
        req.body.Speaker == "E-Banu" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-az") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Bosnian") {
      if (
        req.body.Speaker == "E-Goran" ||
        req.body.Speaker == "E-Vesna" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ba") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Bulgarian") {
      if (
        req.body.Speaker == "E-Borislav" ||
        req.body.Speaker == "E-Kalina" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bg") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Burmese (Myanmar)") {
      if (
        req.body.Speaker == "E-Thiha" ||
        req.body.Speaker == "E-Nilar" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-mm") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Catalan") {
      if (
        req.body.Speaker == "E-Enric" ||
        req.body.Speaker == "E-Joana" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-es-ct") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Zulu") {
      if (
        req.body.Speaker == "E-Thando" ||
        req.body.Speaker == "E-Themba" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-za") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Welsh") {
      if (
        req.body.Speaker == "E-Aled" ||
        req.body.Speaker == "E-Nia" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-gb-wls") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Danish") {
      if (
        req.body.Speaker == "E-Christel" ||
        req.body.Speaker == "E-Jeppe" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-dk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "German (Austria)") {
      if (
        req.body.Speaker == "E-Ingrid" ||
        req.body.Speaker == "E-Jonas" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-at") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "German (Switzerland)") {
      if (
        req.body.Speaker == "E-Leni" ||
        req.body.Speaker == "E-Jan" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ch") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Greek") {
      if (
        req.body.Speaker == "E-Athina" ||
        req.body.Speaker == "E-Nestoras" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-gr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Dutch (Belgium)") {
      if (
        req.body.Speaker == "E-Arnaud" ||
        req.body.Speaker == "E-Dena" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-be") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "French (Canada)") {
      if (
        req.body.Speaker == "E-Antoine" ||
        req.body.Speaker == "E-Jean" ||
        req.body.Speaker == "E-Sylvie" ||
        req.body.Speaker == "E-Thierry" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ca") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "French (Switzerland)") {
      if (
        req.body.Speaker == "E-Ariane" ||
        req.body.Speaker == "E-Fabrice" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ch") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "French (Belgium)") {
      if (
        req.body.Speaker == "E-Gerard" ||
        req.body.Speaker == "E-Charline" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-be") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Croatian") {
      if (
        req.body.Speaker == "E-Gabrijela" ||
        req.body.Speaker == "E-Srecko" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Argentina)") {
      if (
        req.body.Speaker == "E-Elena" ||
        req.body.Speaker == "E-Tomas" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ar") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Bolivia)") {
      if (
        req.body.Speaker == "E-Marcelo" ||
        req.body.Speaker == "E-Sofia" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bo") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Chile)") {
      if (
        req.body.Speaker == "E-Catalina" ||
        req.body.Speaker == "E-Lorenzo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cl") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Colombia)") {
      if (
        req.body.Speaker == "E-Gonzalo" ||
        req.body.Speaker == "E-Salome" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-co") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Costa Rica)") {
      if (
        req.body.Speaker == "E-Juan" ||
        req.body.Speaker == "E-Maria" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Chile)") {
      if (
        req.body.Speaker == "E-Catalina" ||
        req.body.Speaker == "E-Lorenzo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cl") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Colombia)") {
      if (
        req.body.Speaker == "E-Gonzalo" ||
        req.body.Speaker == "E-Salome" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-co") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Costa Rica)") {
      if (
        req.body.Speaker == "E-Juan" ||
        req.body.Speaker == "E-Maria" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Cuba)") {
      if (
        req.body.Speaker == "E-Belkys" ||
        req.body.Speaker == "E-Manuel" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cu") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Dominican Republic)") {
      if (
        req.body.Speaker == "E-Emilio" ||
        req.body.Speaker == "E-Ramona" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-do") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Ecuador)") {
      if (
        req.body.Speaker == "E-Andrea" ||
        req.body.Speaker == "E-Luis" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ec") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Equatorial Guinea)") {
      if (
        req.body.Speaker == "E-Javier" ||
        req.body.Speaker == "E-Teresa" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-gq") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Guatemala)") {
      if (
        req.body.Speaker == "E-Andres" ||
        req.body.Speaker == "E-Marta" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-gt") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Honduras)") {
      if (
        req.body.Speaker == "E-Carlos" ||
        req.body.Speaker == "E-Karla" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-hn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Mexico)") {
      if (
        req.body.Speaker == "E-Dalia" ||
        req.body.Speaker == "E-Jorge" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mx") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Nicaragua)") {
      if (
        req.body.Speaker == "E-Federico" ||
        req.body.Speaker == "E-Yolanda" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ni") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Panama)") {
      if (
        req.body.Speaker == "E-Margarita" ||
        req.body.Speaker == "E-Roberto" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pa") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Peru)") {
      if (
        req.body.Speaker == "E-Alex" ||
        req.body.Speaker == "E-Camila" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pe") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Puerto Rico)") {
      if (
        req.body.Speaker == "E-Karina" ||
        req.body.Speaker == "E-Victor" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pr") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Paraguay)") {
      if (
        req.body.Speaker == "E-Mario" ||
        req.body.Speaker == "E-Tania" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-py") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (El Salvador)") {
      if (
        req.body.Speaker == "E-Lorena" ||
        req.body.Speaker == "E-Rodrigo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sv") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (US)") {
      if (
        req.body.Speaker == "E-Alonso" ||
        req.body.Speaker == "E-Paloma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-us") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Uruguay)") {
      if (
        req.body.Speaker == "E-Mateo" ||
        req.body.Speaker == "E-Valentina" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-uy") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Spanish (Venezuela)") {
      if (
        req.body.Speaker == "E-Paola" ||
        req.body.Speaker == "E-Sebastian" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ve") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Estonian") {
      if (
        req.body.Speaker == "E-Anu" ||
        req.body.Speaker == "E-Kert" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ee") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Persian") {
      if (
        req.body.Speaker == "E-Dilara" ||
        req.body.Speaker == "E-Farid" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ir") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Finnish") {
      if (
        req.body.Speaker == "E-Harri" ||
        req.body.Speaker == "E-Noora" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-fi") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Filipino") {
      if (
        req.body.Speaker == "E-Angelo" ||
        req.body.Speaker == "E-Blessica" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ph") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Galician (Spain)") {
      if (
        req.body.Speaker == "E-Roi" ||
        req.body.Speaker == "E-Sabela" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-es") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Hebrew (US)") {
      if (
        req.body.Speaker == "E-Avri" ||
        req.body.Speaker == "E-Hila" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-us") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Indonesian") {
      if (
        req.body.Speaker == "E-Ardi" ||
        req.body.Speaker == "E-Gadis" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-id") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Icelandic") {
      if (
        req.body.Speaker == "E-Gudrun" ||
        req.body.Speaker == "E-Gunnar" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-is") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Javanese") {
      if (
        req.body.Speaker == "E-Dimas" ||
        req.body.Speaker == "E-Siti" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-id") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Vietnamese") {
      if (
        req.body.Speaker == "E-HoaiMy" ||
        req.body.Speaker == "E-NamMinh" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-vn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Georgian") {
      if (
        req.body.Speaker == "E-Aigul" ||
        req.body.Speaker == "E-Daulet" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ge") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Kazakh (Kazakhstan)") {
      if (
        req.body.Speaker == "E-Aigul" ||
        req.body.Speaker == "E-Daulet" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Khmer (Cambodia)") {
      if (
        req.body.Speaker == "E-Piseth" ||
        req.body.Speaker == "E-Sreymom" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kh") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }

    //else if (req.body.Language == "Swahili (Kenya)") {
    if (
      req.body.Speaker == "E-Rafiki" ||
      req.body.Speaker == "E-Zuri" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ke") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}

    //else if (req.body.Language == "Thai (Thailand)") {
    if (
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Niwat" ||
      req.body.Speaker == "E-Premwadee" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-th") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}
    //else if (req.body.Language == "Ukrainian") {
    if (
      req.body.Speaker == "E-Ostap" ||
      req.body.Speaker == "E-Polina" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ua") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}
    else if (req.body.Language == "Urdu (India)") {
      if (
        req.body.Speaker == "E-Gul" ||
        req.body.Speaker == "E-Salman" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }

    //else if (req.body.Language == "Uzbek") {
    if (
      req.body.Speaker == "E-Madina" ||
      req.body.Speaker == "E-Sardor" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-uz") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}
    else if (req.body.Language == "Irish") {
      if (
        req.body.Speaker == "E-Colm" ||
        req.body.Speaker == "E-Orla" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ie") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    } else if (req.body.Language == "Swahili (Tanzania)") {
      if (
        req.body.Speaker == "E-Daudi" ||
        req.body.Speaker == "E-Rehema" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tz") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    //else if (req.body.Language == "Romanian") {
    if (
      req.body.Speaker == "E-Alina" ||
      req.body.Speaker == "E-Emil" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ro") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}
    //else if (req.body.Language == "Pashto (Afghanistan)") {
    if (
      req.body.Speaker == "E-GulNawaz" ||
      req.body.Speaker == "E-Latifa" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-af") {
        const result = await generalModelCall(
          "public/python/TTS_modules/edge-tts.py",
          req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          req.body.speedRate,
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }
    }
    //}
    //else
    if (req.body.Language == "Portuguese (Brazil)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-pf_dora" ||
        req.body.Speaker == "K-pm_alex" ||
        req.body.Speaker == "K-pm_santa"
      ) {
        if (req.body.Flag == "fi-br") {
          const result = await generalModelCall(
            "public/python/TTS_modules/kokoro-TTS.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            "p",
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }

      if (
        req.body.Speaker == "E-Antonio" ||
        req.body.Speaker == "E-Francisca" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-br") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Sinhala (Sri Lanka)") {
      if (
        req.body.Speaker == "E-Sameera" ||
        req.body.Speaker == "E-Thilini" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-lk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Somali") {
      if (
        req.body.Speaker == "E-Muuse" ||
        req.body.Speaker == "E-Ubax" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-so") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Slovak") {
      if (
        req.body.Speaker == "E-Lukas" ||
        req.body.Speaker == "E-Viktoria" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Slovenian") {
      if (
        req.body.Speaker == "E-Lukas" ||
        req.body.Speaker == "E-Viktoria" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-si") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Serbian") {
      if (
        req.body.Speaker == "E-Nicholas" ||
        req.body.Speaker == "E-Sophie" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-rs") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Swedish") {
      if (
        req.body.Speaker == "E-Sofie" ||
        req.body.Speaker == "E-Mattias" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-se") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Lao") {
      if (
        req.body.Speaker == "E-Keomany" ||
        req.body.Speaker == "E-Chanthavong" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-la") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Macedonian") {
      if (
        req.body.Speaker == "E-Marija" ||
        req.body.Speaker == "E-Aleksandar" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mk") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Mongolian") {
      if (
        req.body.Speaker == "E-Yesui" ||
        req.body.Speaker == "E-Bataa" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mn") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
    if (req.body.Language == "Norwegian") {
      if (
        req.body.Speaker == "E-Pernille" ||
        req.body.Speaker == "E-Finn" ||
        req.body.Speaker == "E-Iselin" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-no") {
          const result = await generalModelCall(
            "public/python/TTS_modules/edge-tts.py",
            req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
            req.body.speedRate,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
    }
  }
});
