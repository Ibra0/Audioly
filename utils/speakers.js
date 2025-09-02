function getSpeaker(req) {
  const speakerMap = {
    Musk: "public/audio/checkpoints/publicFig_checkpoint/demo_Mask.mp3",
    Snoop: "public/audio/checkpoints/publicFig_checkpoint/snoop.wav",
    Obama: "public/audio/checkpoints/publicFig_checkpoint/Obama.wav",
    DiCaprio: "public/audio/checkpoints/publicFig_checkpoint/DiCaprio.wav",
    "Vin Diesel": "public/audio/checkpoints/publicFig_checkpoint/VinDiesel.wav",
    Haytham: "public/audio/checkpoints/publicFig_checkpoint/haytham.mp3",
    default: "af_heart",
    "K-af_heart": "af_heart",
    "K-af_alloy": "af_alloy",
    "K-af_aoede": "af_aoede",
    "K-af_bella": "af_bella",
    "K-af_jessica": "af_jessica",
    "K-af_kore": "af_kore",
    "K-af_nicole": "af_nicole",
    "K-af_nova": "af_nova",
    "K-af_river": "af_river",
    "K-af_sarah": "af_sarah",
    "K-af_sky": "af_sky",
    "K-am_adam": "am_adam",
    "K-am_echo": "am_echo",
    "K-am_eric": "am_eric",
    "K-am_fenrir": "am_fenrir",
    "K-am_liam": "am_liam",
    "K-am_michael": "am_michael",
    "K-am_onyx": "am_onyx",
    "K-am_puck": "am_puck",
    "K-am_santa": "am_santa",
    "K-bf_alice": "bf_alice",
    "K-bf_emma": "bf_emma",
    "K-bf_isabella": "bf_isabella",
    "K-bf_lily": "bf_lily",
    "K-bm_daniel": "bm_daniel",
    "K-bm_fable": "bm_fable",
    "K-bm_george": "bm_george",
    "K-bm_lewis": "bm_lewis",
    "K-jf_alpha": "jf_alpha",
    "K-jf_gongitsune": "jf_gongitsune",
    "K-jf_nezumi": "jf_nezumi",
    "K-jf_tebukuro": "jf_tebukuro",
    "K-jm_kumo": "jm_kumo",
    "K-zf_xiaobei": "zf_xiaobei",
    "K-zf_xiaoni": "zf_xiaoni",
    "K-zf_xiaoxiao": "zf_xiaoxiao",
    "K-zf_xiaoyi": "zf_xiaoyi",
    "K-zm_yunjian": "zm_yunjian",
    "K-zm_yunxi": "zm_yunxi",
    "K-zm_yunxia": "zm_yunxia",
    "K-zm_yunyang": "zm_yunyang",
    "K-ef_dora": "ef_dora",
    "K-em_alex": "em_alex",
    "K-hf_alpha": "hf_alpha",
    "K-hf_beta": "hf_beta",
    "K-hm_omega": "hm_omega",
    "K-hm_psi": "hm_psi",
    "K-if_sara": "if_sara",
    "K-im_nicola": "im_nicola",
    "K-pf_dora": "pf_dora",
    "K-pm_alex": "pm_alex",
    "K-ff_siwis": "ff_siwis",
    Adam: "public/audio/checkpoints/checkpoint_wavs/Adam_audio_00000019.wav",
    Alice: "public/audio/checkpoints/checkpoint_wavs/Alice_audio_00000012.wav",
    Antoni:
      "public/audio/checkpoints/checkpoint_wavs/Antoni_audio_00000018.wav",
    Arnold:
      "public/audio/checkpoints/checkpoint_wavs/Arnold_audio_00000020.wav",
    Bill: "public/audio/checkpoints/checkpoint_wavs/Bill_audio_00000014.wav",
    Brian: "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav",

    Charlie:
      "public/audio/checkpoints/checkpoint_wavs/Charlie_audio_00000015.wav",
    Charlotte:
      "public/audio/checkpoints/checkpoint_wavs/Charlotte_audio_00000020.wav",
    Chris: "public/audio/checkpoints/checkpoint_wavs/Chris_audio_00000019.wav",
    Clyde: "public/audio/checkpoints/checkpoint_wavs/Clyde_audio_00000016.wav",
    Daniel:
      "public/audio/checkpoints/checkpoint_wavs/Daniel_audio_00000019.wav",
    Dave: "public/audio/checkpoints/checkpoint_wavs/Dave_audio_00000015.wav",
    Domi: "public/audio/checkpoints/checkpoint_wavs/Domi_audio_00000037.wav",
    Dorothy:
      "public/audio/checkpoints/checkpoint_wavs/Dorothy_audio_00000015.wav",
    Drew: "public/audio/checkpoints/checkpoint_wavs/Drew_audio_00000015.wav",
    Elli: "public/audio/checkpoints/checkpoint_wavs/Elli_audio_00000014.wav",
    Emily: "public/audio/checkpoints/checkpoint_wavs/Emily_audio_00000014.wav",
    Ethan:
      "public/audio/checkpoints/checkpoint_wavs/Ethan_audio_00000015.wav",
    Fin: "public/audio/checkpoints/checkpoint_wavs/Fin_audio_00000020.wav",
    Freya: "public/audio/checkpoints/checkpoint_wavs/Freya_audio_00000016.wav",
    George:
      "public/audio/checkpoints/checkpoint_wavs/George_audio_00000032.wav",
    Gigi: "public/audio/checkpoints/checkpoint_wavs/Gigi_audio_00000015.wav",
    Giovanni:
      "public/audio/checkpoints/checkpoint_wavs/Giovanni_audio_00000010.wav",
    Glinda:
      "public/audio/checkpoints/checkpoint_wavs/Glinda_audio_00000024.wav",
    Grace: "public/audio/checkpoints/checkpoint_wavs/Grace_audio_00000014.wav",
    Harry: "public/audio/checkpoints/checkpoint_wavs/Harry_audio_00000011.wav",
    James: "public/audio/checkpoints/checkpoint_wavs/James_audio_00000019.wav",
    Jeremy:
      "public/audio/checkpoints/checkpoint_wavs/Jeremy_audio_00000016.wav",
    Jessie:
      "public/audio/checkpoints/checkpoint_wavs/Jessie_audio_00000016.wav",
    Joseph:
      "public/audio/checkpoints/checkpoint_wavs/Joseph_audio_00000020.wav",
    Josh: "public/audio/checkpoints/checkpoint_wavs/Josh_audio_00000015.wav",
    Liam: "public/audio/checkpoints/checkpoint_wavs/Liam_audio_00000013.wav",
    Lily: "public/audio/checkpoints/checkpoint_wavs/Lily_audio_00000018.wav",
    Matthew:
      "public/audio/checkpoints/checkpoint_wavs/Matthew_audio_00000015.wav",
    Michael:
      "public/audio/checkpoints/checkpoint_wavs/Michael_audio_00000015.wav",
    Mimi: "public/audio/checkpoints/checkpoint_wavs/Mimi_audio_00000018.wav",
    Nicole:
      "public/audio/checkpoints/checkpoint_wavs/Nicole_whisper_audio_00000016.wav",
    Patrick:
      "public/audio/checkpoints/checkpoint_wavs/Patrick_audio_00000018.wav",
    Paul: "public/audio/checkpoints/checkpoint_wavs/Paul_audio_00000018.wav",
    Rachel:
      "public/audio/checkpoints/checkpoint_wavs/Rachel_audio_00000011.wav",
    Sam: "public/audio/checkpoints/checkpoint_wavs/Sam_audio_00000015.wav",
    Sarah: "public/audio/checkpoints/checkpoint_wavs/Sarah_audio_00000016.wav",
    Serena:
      "public/audio/checkpoints/checkpoint_wavs/Serena_audio_00000015.wav",
    Thomas:
      "public/audio/checkpoints/checkpoint_wavs/Thomas_audio_00000015.wav",
    Bogdan:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ bogdan - advertising.mp3",
    Dan: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ dan - warm & engaging british male .mp3",
    Noah: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ Noah, warm & professional - podcast, audiobooks, e-learning, upbeat.mp3",
    "Newman – Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_narrator_a top vo pro.mp3",
    Aaditya:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aaditya k -  calm conversational voice.mp3",
    Aaira:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aaira - calm & conversational voice (2).mp3",
    "Aakash Aryan":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aakash aryan - conversational english voice.mp3",
    Aaron:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aaron - condent and conversational.mp3",
    "Abel Lz":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_abel lz.mp3",
    "Abrar Sabbah":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_abrar sabbah.mp3",
    "Adam Stone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_adam - brooding, dark, tough american.mp3",
    Adeline:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_adeline.mp3",
    Gggie:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aggie.mp3",
    Agustin:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_agustin - conversational & relaxed.mp3",
    Aida: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aida -  italian promotional content .mp3",
    Aimee:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_aimee - asmr and meditation.mp3",
    Al: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_al.mp3",
    Albert:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_albert - funny cartoon character.mp3",
    Alejandro:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alejandro ballesteros.mp3",

    "Alexander Kensington":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alexander kensington - studio quality.mp3",
    Alexandra:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alexandra - conversational and real.mp3",
    "Alexandre Boutin":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alexandre boutin - french canadian.mp3",
    "Alexis Lancaster":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alexis lancaster - studio quality smooth & authentic british voice.mp3",
    Allison:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_allison - millennial.mp3",
    Alphavox:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_alphavox _ executive leadership voice.mp3",
    Amelia:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_amelia.mp3",
    "Amit Gupta":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_amit gupta.mp3",
    "Amrut Deshmukh":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_amrut deshmukh - booklet guy.mp3",
    Amsdell:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_amsdell - audiobook .mp3",
    "Amy Japanese":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_amy.mp3",
    "Ana Croatian":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ana  -  warm and expressive.mp3",
    "Ana Rita":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ana-rita.mp3",
    "Ana English":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ana.mp3",
    Anas: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anas.mp3",
    André:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_andré.mp3",
    "Andreas German":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_andreas - deep german voice.mp3",
    "Andrew Smooth":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_andrew - smooth audio books.mp3",
    "Andy Acting":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_andy.mp3",
    "Angela Podcast":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_angela.mp3",
    "Aika - Animated":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anika - animated and friendly.mp3",

    "Anjali - Soothing":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anjali - soothing hindi voice.mp3",
    "Anna Kim":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anna kim.mp3",
    "Annie K":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_annie k.mp3",
    "Anton Dark":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anton_ dark magic - thriller - true crime.mp3",
    "Anton - Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anton.mp3",
    "Antonio - Acting":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_antonio _samura_ orentini.mp3",

    "Anushri - Natural":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_anushri - natural young indian voice.mp3",
    "Apollo - Documentary":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_apollo - documentary & tv voice.mp3",
    "Apple - Quirky":
      "audio/checkpoints/elevenlabs wav checkpoint/voice_preview_apple - quirky & relatable.mp3",
    "Arabella - Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_arabella.mp3",
    "Archer - Conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_archer - conversational.mp3",
    "Arianna Huffington":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_arianna hufngton.mp3",

    "Arthur - Energetic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_arthur - energetic american male narrator.mp3",
    "Arthur - Acting":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_arthur.mp3",

    "Ashar - Storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ashar - husky & intense storyteller.mp3",
    "Ashish - Hindi Storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ashish - hindi storyteller.mp3",

    "Ashley - Travel Agency":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ashley travels- american english tourist speaking spanish .mp3",
    "French - Storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_audiobooks_french_storyteller_lady.mp3",

    "Audrey - French":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_audrey.mp3",
    "Austin - Dramatic Narration":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_austin - dramatic narration.mp3",

    "Autumn Veil - Warm":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_autumn veil -  warm & reflective.mp3",
    "Ava - German":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ava - youthful and expressive german female voice.mp3",

    "Avendro - Turkish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_avendro - the multilingual emotional male ai agent.mp3",
    "Ayesha - Energetic Indian":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ayesha - energetic indian voice.mp3",

    "Oxley - Hardscrabble":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_b. hardscrabble oxley.mp3",
    "Giffen - Confident":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_b.giffen.mp3",

    "Balazs - Commentor":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_balazs.mp3",
    "Balkanika - Slavic Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_balkanika - expressive universal slavic narrator.mp3",

    "Bárbara - Spanish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_bárbara jet set .mp3",
    "Bartholomeus Bösewicht - Grim and Gruesome":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_bartholomeus bösewicht - grim and gruesome.mp3",

    "Beata Pro - Polish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_beata pro - polish.mp3",

    "Bee Ard - Clear":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_bee ard - clear, dynamic voice.mp3",
    "Belle - Conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_belle b -  conversational chatbot voice.mp3",

    "belma - dynamic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_belma - dynamic, playful, clear narrator.mp3",
    "ben - German":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ben.mp3",

    "Benjamin - Deep":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_benjamin - deep, warm, calming.mp3",

    "Benji - Calm":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_benji.mp3",
    "Beth - Gentle":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_beth - gentle and nurturing.mp3",

    "Bob - English":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_bob.mp3",
    "Booker - Story Man":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_booker - story man.mp3",

    Borges:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_borges.mp3",
    "Boston Cob - Wicked":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_boston bob - wicked - pissah.mp3",

    "Boyd - Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_boyd .mp3",

    "Bunty – Reel":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_bunty – reel perfect voice.mp3",

    "Busy Bea - Corporate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_busy bea - corporate .mp3",

    "Cal - Deep":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cal - deep and calming.mp3",
    "Otman - Turkish Audioguide":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_calm turkish audioguide.mp3",

    "Camille Martin - French":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_camille martin.mp3",

    "Can - Conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_can.mp3",

    "carla - children's story narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carla - children's story narrator.mp3",
    "Carla - Conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carla - for conversational.mp3",

    "carla - vsl":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carla - vsl.mp3",
    "carla - whispery asmr":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carla - whispery asmr.mp3",

    "carmelo la rosa - italian":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carmelo la rosa - italian pro talent, e-learning, news, webinar, istitutional..mp3",
    "carter the mountain king":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carter the mountain king.mp3",

    "carter's edge":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_carter's edge.mp3",

    "carter motivational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cartermotivational.mp3",

    "carter sutra":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cartersutra.mp3",

    "casey - clean, crisp female voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_casey - clean, crisp female voice.mp3",
    cassidy:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cassidy.mp3",
    "cat - droll and dry":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cat - droll and dry.mp3",

    "cavit p. - energetic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cavit p. - energetic, dynamic, fast-paced - perfect for social media.mp3",
    "cavit pancar - epic, powerful, historical":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cavit pancar - epic, powerful, historical.mp3",

    "celia kwentista - storyteller of children's stories":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_celia kwentista_ storyteller of children's stories.mp3",
    "charlie - bright and open narratives and stories":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_charlie - bright and open narratives and stories.mp3",

    "charmion - soft and husky":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_charmion - soft and husky.mp3",
    chelsea:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_chelsea.mp3",
    "chill phil vf – calm meditative narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_chill phil vf – calm meditative narrator.mp3",
    "chris basetta - audio books":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_chris basetta - audio books.mp3",

    "chris brift":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_chris brift.mp3",
    "christian alexander":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christian alexander.mp3",
    "christian plasa - entertainment & tv":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christian plasa - entertainment & tv.mp3",

    christian:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christian.mp3",
    "christoffer weiss":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christoffer weiss.mp3",

    "christopher - friendly guy next door":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christopher - friendly guy next door.mp3",
    "christopher - old american":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_christopher.mp3",

    "cicek - joyful, dynamic storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cicek - joyful, dynamic storyteller.mp3",

    "clara - relaxing":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_clara - relaxing.mp3",
    "claudia whispers-spanish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_claudia whispers-spanish.mp3",

    "clemens hartmann 3 - the narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_clemens hartmann 3 - the narrator.mp3",
    "clyde - vintage male radio announcer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_clyde - vintage male radio announcer.mp3",

    "cocky male villain voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cocky male villain voice.mp3",
    "cody - energetic upbeat educato":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cody - energetic upbeat educator.mp3",

    "conversational carl":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_conversational carl.mp3",

    "conversational kaimil":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_conversational kaimil.mp3",

    cornelius:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cornelius.mp3",
    "cowboy bob vf – aged american storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cowboy bob vf – aged american storyteller.mp3",
    cowboy:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_cowboy.mp3",

    "curt - midwestern man - cosmic storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_curt - midwestern man - cosmic storyteller.mp3",
    "dakota h":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dakota h.mp3",

    "damian - suspense - thrill - horror - tense - scary":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_damian - suspense - thrill - horror - tense - scary.mp3",

    "dan - warm conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dan - warm, mid-range conversational tone, corporate demos.mp3",

    "Daniel - news":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_daniel.mp3",
    "daniela - friendly host":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_daniela - friendly host.mp3",
    "danielle - canadian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_danielle - canadian narrator.mp3",

    "danish khan - expressive old voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_danish khan - expressive old voice.mp3",
    "darwin - mature suspense voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_darwin - mature suspense voice.mp3",

    "david - american narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david - american narrator.mp3",
    "david - british documentary":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david - british documentary.mp3",

    "david - british storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david - british storyteller.mp3",

    "david - epic movie trailer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david - epic movie trailer .mp3",

    "david - gruff cowboy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david - gruff cowboy.mp3",

    "david castlemore - newsreader and educator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david castlemore - newsreader and educator.mp3",

    "david eclipse":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david eclipse.mp3",

    david:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david.mp3",

    "david's audiobook - story telling generic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_david's audiobook - story telling generic.mp3",
    "declan sage - wise, deliberate, captivating":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_declan sage - wise, deliberate, captivating.mp3",

    "deep lax":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_deep lax.mp3",

    "deep ray – deep voice of god":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_deep ray - deep voice of god .mp3",

    "delia – professional radio romanian female voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_delia - professional radio romanian female voice.mp3",

    "demon monster":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_demon monster.mp3",

    "derin roman – epic, dark, powerful":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_derin roman - epic, dark, powerful.mp3",
    "devi – clear hindi pronunciation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_devi - clear hindi pronunciation.mp3",
    "Ddiana – smooth audio books":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_diana - smooth audio books.mp3",
    dimi: "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dimi.mp3",
    dmitry:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dmitry.mp3",
    doacast:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_doacast .mp3",
    "dodong macoy – the cebuano advertising":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dodong macoy_ the cebuano-bisayang place in advertising.mp3",

    donovan:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_donovan.mp3",
    "doreen pelz – reporter with passion for radio":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_doreen pelz - editor and reporter with passion for various radio stations and media outlets.mp3",
    "dr. von fusion vf – quirky mad scientist":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dr. von fusion vf – quirky mad scientist.mp3",

    "drew – deep, soothing, guided meditation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_drew - deep, soothing, guided meditation.mp3",
    "dyego noticias":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_dyego noticias.mp3",
    "edward – british, dark, seductive, low":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_edward - british, dark, seductive, low.mp3",
    "Edward Narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_edward.mp3",
    "Efrayn - Spanish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_efrayn.mp3",

    "Elena – stories and narrations":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_elena - stories and narrations.mp3",
    "elias – social media, podcasts":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_elias - social media, podcasts, conversations & discussions.mp3",

    "Ember – energetic confident protagonist":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ember - energetic condent protagonist.mp3",
    "Emilia – german narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emilia - german narrator.mp3",

    "Emilie Lacroix":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emilie lacroix.mp3",

    "Emily – whisper":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emily - whisper.mp3",
    "Emma – adorable and upbeat":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emma - adorable and upbeat.mp3",
    "Emma Taylor":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emma taylor.mp3",

    "Emma - Dutch":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_emma.mp3",
    "English – French accent narration":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_english with french accent narration.mp3",

    "Enrique Mondragón":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_enrique mondragón.mp3",

    "Eric – pro narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_eric pro narrator.mp3",

    "Eryn – American Southern, casual & fun":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_eryn - american southern female casual conversational fun.mp3",

    "Eryn – natural conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_eryn - natural conversational.mp3",

    "Faiq – Standard Hindi":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_faiq - standard hindi.mp3",
    "Father Christmas – magical storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_father christmas - magical storyteller, older british english male.mp3",

    "Feelam Mac – feeling Amerikano English narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_feelam mac_ feeling amerikano english narrator.mp3",
    "Fefa Ini":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_fefa ini.mp3",

    "Felicity – young and well-spoken":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_felicity - young and well-spoken.mp3",
    "Felix – smooth German chaos":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_felix - smooth german chaos.mp3",
    "Fernando Martinez":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_fernando martinez.mp3",
    "Finnegan – exciting children’s stories":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nnegan fairytale - exciting children's stories.mp3",

    "Flicker – cheerful fairy & sparkly sweetness":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_flicker - cheerful fairy & sparkly sweetness.mp3",

    "Francesco – premium":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_francesco - premium.mp3",
    "Francesco - Italian":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_francesco.mp3",

    "Frank – warm, intimate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_frank - warm, intimate narrator.mp3",
    "Frederick – calm & soothing meditation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_frederick - calm and soothing meditation.mp3",

    "Frederick Surrey":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_frederick surrey.mp3",
    "Unreal Tone 2003 – gaming voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gaming – unreal tonemanagement 2003.mp3",
    "Gareth – clear & grounded narration":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gareth.mp3",

    "Gaurav P. – relatable Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gaurav p. - relatable hindi voice.mp3",
    "Géza B.":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_géza b..mp3",
    Ghizlane:
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ghizlane.mp3",
    "Gianp – clear & upbeat (edu)":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gianp - edu - clear & upbeat.mp3",

    "Gianp – narrative storytelling":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gianp - narrative storytelling.mp3",
    "Gianp – news & documentary":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gianp - news info and documentary.mp3",

    "Gianp – social media & ads":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gianp - social media & ads.mp3",

    "Giovanni Rossi – giovane":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_giovanni rossi - giovane.mp3",

    "God – divine narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_god.mp3",

    "Grandpa Georg – funny & gruff":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_grandpa georg - funny and gruff.mp3",

    "Grandpa Spuds Oxley":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_grandpa spuds oxley.mp3",

    "Granny Lawitch – witchy and raspy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_granny lawitch.mp3",

    "Gregory – tech reviewer & social media":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gregory – tech reviewer social media.mp3",

    "Grimblewood Thornwhisker – snarky gnome":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_grimblewood thornwhisker - snarky gnome & magical maintainer.mp3",

    "Guadeloupe Merryweather – pirate voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_guadeloupe merryweather - a piratas's voice!.mp3",

    "Guillaume – French narration & voiceover":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_guillaume - french voice - narration and voiceover.mp3",

    "Gulab – mature, narrative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_gulab - mature, narrative voice.mp3",

    "Guru – rich, bass Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_guru - rich, bass hindi voice.mp3",

    "Hale – great for commercials!":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hale - great for commercials!.mp3",

    "Halimawmaw – voice of horror (boses ng lagim)":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_halimawmaw_ voice of horror boses ng lagim.mp3",

    "Halley – friendly & expressive":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_halley.mp3",

    "Hamid – professional & sincere":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hamid.mp3",

    "Hanka (beta) – serene & futuristic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hanka (beta).mp3",

    "Hans Kraft – efficient & direct":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hans kraft.mp3",
    "Hans C. – articulate & confident":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hansc.mp3",
    "Harrison Gale – The Velvet Voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_harrison gale – the velvet voice_ deep, resonant, powerful, smooth, rich, storytelling, narrator.mp3",
    "Haseeb – Canadian French":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_haseeb - canadian french.mp3",
    "Haseeb – Canadian narration":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_haseeb - canadian narration.mp3",

    "Haven Sands – warm & soothing":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_haven sands.mp3",

    "Haytham – conversational tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_haytham - conversation.mp3",
    "Haytham – professional narrative":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_haytham.mp3",

    "Health News – narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_health news narrator.mp3",

    "Helena – kids' storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_helena - kids' storyteller.mp3",

    "Brad – clear documentary narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hey its brad - clear narrator for documentary.mp3",

    "Brad – happy to help":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hey its brad - happy to help.mp3",

    "Brad – radio/TV/podcast/stadium":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hey its brad - radio tv podcast stadium.mp3",

    "Brad – your favorite boyfriend":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hey its brad - your favorite boyfriend.mp3",

    "Himanshu Kumar – clear and grounded":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_himanshu kumar.mp3",

    "Hinata – gentle & expressive":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hinata.mp3",

    "Hiro Satake – confident & composed":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hiro satake.mp3",

    "Hope – corporate training voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - corporate training.mp3",

    "Hope – natural conversations":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - natural conversations.mp3",

    "Hope – smooth talker":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - smooth talker.mp3",

    "Hope – soothing narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - soothing narrator.mp3",

    "Hope – the podcaster":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - the podcaster.mp3",

    "Hope – the storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - the storyteller.mp3",
    "Hope – upbeat and clear":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - upbeat and clear.mp3",

    "Hope – your conversational bestie":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hope - your conversational bestie.mp3",

    "Huyen – warm & articulate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_huyen.mp3",

    "Hyuk – modern & composed":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_hyuk .mp3",

    "Ian Cartwell – suspense & thriller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ian cartwell - suspense, mystery and thriller.mp3",

    "Ingmar – intimately mysterious":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ingmar - intimately mysterious.mp3",
    "Irem – composed & modern":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_irem.mp3",

    "Iris – romantic tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_iris romantic.mp3",

    "Ishibashi – strong Japanese male voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ishibashi - strong japanese male voice.mp3",

    "Isla – calm & articulate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_isla.mp3",

    "Ivy – free spirit":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ivy - free spirit.mp3",

    "Ivy – alluring tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ivy's allure.mp3",

    "J. Bengt – audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_j bengt - audiobook narrator.mp3",
    "J – classic audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_j. - audiobook.mp3",
    "Jack Bass – calm & gritty storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jack bass - the calm and gritty storyteller .mp3",
    "Jackie Shaw – energetic & friendly":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jackie shaw  - energetic & friendly.mp3",

    "Jaime Fregoso – professional announcer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jaime fregoso - professional annoucer.mp3",
    "Jaime – tu locutor online":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jaime tu locutor online.mp3",

    "Jamahal – smooth & soulful":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jamahal.mp3",
    "James – husky & engaging":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_james - husky & engaging.mp3",

    "James – narrative & story":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_james - narrative & story.mp3",
    "James – serious & grim":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_james - serious & grim.mp3",

    "James – native Dutch voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_james - your native, deep dutch voice.mp3",
    "James Gao – confident & articulate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_james gao.mp3",
    "Jameson – guided meditation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jameson - guided meditation & narration.mp3",

    "Jan – kind & gentle":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jan - kind & gentle.mp3",
    "Jan – comforting tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jan.mp3",
    "Jane – audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jane - professional audiobook reader.mp3",
    "Jane Doe – soft tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jane doe.mp3",

    "Jann – Flemish voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jann - flemish voice.mp3",
    "Janvi – expressive Indian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_janvi - expressive indian voice .mp3",

    "Jawid Iqbal – professional tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jawid iqbal anwar pro.mp3",

    "Jax Meridian – cinematic & edgy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jax meridian.mp3",

    "Jay – proper Mancunian":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jay - proper mancunian.mp3",
    "Jay – soft & introspective":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jay - soft & introspective.mp3",

    "Jayce – modern tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jayce.mp3",

    "Jaysoft – gentle tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jaysoft.mp3",

    "Jean Petit – youthful French energy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jean petit - jeune.mp3",

    "Jeevan – expressive Indian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jeevan - expressive indian voice.mp3",
    "Jeff – clear & professional":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jeff.mp3",

    "Jenna – warm & articulate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jenna - warm and articulate.mp3",
    "Jenny – upbeat corporate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jenny - upbeat corporate.mp3",
    "Jerry – corporate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry - corporate narration, e-learning, explainers.mp3",
    "Jerry – calm & soothing":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry - meditation, calm, relaxed, soothing.mp3",

    "Jerry – presenter & announcer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry - presenter, announcer, event.mp3",
    "Jerry B. – storyteller & documentary":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry b. - documentary, storyteller, audiobook.mp3",
    "Jerry B. – evil & horror narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry b. - evil, villain, horror, thriller.mp3",
    "Jerry B. – hyper-real & conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry b. - hyper-real & conversational.mp3",

    "Jerry B. – energetic tags & promos":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry b. - upeat, energetic, tags, promos.mp3",
    "Jerry Beharry – conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry beharry - conversational.mp3",

    "Jerry – default professional":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jerry.mp3",
    "Jessica – character & animation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jessica anne bogart - character and animation.mp3",

    "Jessy – bright & friendly":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jessy.mp3",
    "Jhenny – warm, smooth, & fluent":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jhenny - warm, fluid and smooth.mp3",
    "Jhenny – meditation & affirmations":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jhenny 3 - meditation & afrmations.mp3",

    "Jhenny – calm, soft & sweet":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jhenny antiques - calm, soft and sweet.mp3",
    "Joe Inglewood – bold & urban cool":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_joe inglewood.mp3",

    "Joel – poetic recital":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_joel - citador de poesia.mp3",
    "Joey – upbeat news host":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_joey - upbeat popular news host.mp3",

    "John Doe – deep & cinematic":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_john doe - deep.mp3",
    "John Doe – calm, clear, & steady":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_john doe.mp3",

    "John Doe – gentle & compassionate":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_john doe gentle.mp3",
    "John Shaw – polite customer care":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_john shaw - polite customer care voice.mp3",
    "Johnny Boy – action movie voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_johnny boy - action movie narrator.mp3",
    "Johnny Kid – serious & youthful":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_johnny kid  - serious.mp3",
    "Jonas – calm Swedish explainer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jonas, calm & informative swedish voice.mp3",

    "José Borda – deep & resonant":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_josé borda - deep.mp3",
    "José Borda – expressive & emotional":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_josé borda - expressive.mp3",
    "Josh T. – clear & casual professional":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_josh t..mp3",
    "Juan Carlos – narrative warmth":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_juan carlos.mp3",
    "Juan Manuel – steady & sincere":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_juan manuel.mp3",
    "Julian – classic British presence":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_julian - deep rich mature british voice.mp3",

    "Juniper – quirky & cheerful":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_juniper.mp3",
    "Jurek – warm & melodic narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jurek - warm, melodic, naturally male.mp3",
    "Jusuf – Balkan storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_jusuf - the balkan storyteller & balkanski opis .mp3",
    "Kabayan – Filipino newscaster tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kabayan_ tagapagbalita, newscaster.mp3",
    "Kade Murdock – modern & confident":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kade murdock hq.mp3",
    "Kai – calm, modern narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kai.mp3",

    "Kallixis – monstrous & deep":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kallixis - monster & deep .mp3",
    "Kanika – relatable Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kanika - relatable hindi voice.mp3",
    "Kanika – cozy late-night storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kanika – cozy late night storyteller.mp3",
    "Karan – bold & charismatic Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_karan.mp3",

    "Karl – calm, professional presence":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_karl s - professional, calm voice.mp3",
    "Karl – poised & trustworthy narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_karl.mp3",

    "Kassandra – Seer & Oracle":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kassandra weiss - alte seherin & orakel.mp3",

    "Katie – English customer support tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_katie x - call center english female.mp3",
    "Kayla – urban & casual tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kayla - urban and casual.mp3",
    "Kishan – authoritative narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kishan - authoritative & mature narrator.mp3",

    "Knox – dark, cinematic grit":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_knox dark 2.mp3",
    "Koko – teenage dramatist":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_koko marteen_ the teenager dramatist and audiodrama actor.mp3",

    "Kaimil – casual & conversational":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_konwersacyjny kaimil.mp3",
    "Krishna – energetic Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_krishna - energetic hindi voice.mp3",

    "Kuya Chris – encouraging voice coach":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya chris cruz – the voice coach.mp3",
    "Kuya Jerry – your Trivia DJ":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya jerry_ ang inyong trivia dj.mp3",

    "Kuya Jerry – student storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya jerry_ narrator and youth student storyteller.mp3",
    "Kuya Manny – thoughtful narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya manny.mp3",
    "Kuya Pedro – voice of healing & meditation":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya pedro meditasyon_  the voice in healing and meditation.mp3",

    "Kuya VoiceOver – Tagalog documentary tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kuya voiceover_  best documentary narrator in tagalog.mp3",

    "KW Smith – mellow bass narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kw smith - mellow unscripted bass driven male.mp3",

    "Kylee – modern & upbeat narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_kylee_m.mp3",
    "Labhaoise – Irish narrator voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_labhaoise.mp3",
    "Laksh – young & emotional":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_laksh - young, soft & emotional.mp3",

    "Lana – meditation & mindfulness guide":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lana weiss - meditation.mp3",
    "Larisa – dramatic & theatrical actress":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_larisa actrisa.mp3",

    "Lavender – nurturing educator voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lavenderlessons.mp3",

    "Lavish – bedtime storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lavish - bedtime story narrator.mp3",

    "Lax – laid-back lifestyle voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lax.mp3",

    "Lea – explainer & instructor voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lea brandt – explainer.mp3",

    "Lea – warm & clear explainer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lea.mp3",

    "Lee – Aussie narrator voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lee  middle-aged australian male.mp3",

    "Leo – energetic Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leo - energetic hindi voice .mp3",

    "Leo – energetic Indian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leo - energetic indian voice.mp3",

    "Léo – Québec French narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_léo - quebec french.mp3",

    "Leo – Spanish kid character voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leo kid spanish- character.mp3",

    "Leon – fiction & fantasy narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leon stern - ction & fantasy .mp3",

    "Leoni – elegant narrative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leoni vergara .mp3",

    "Leonie – graceful & introspective":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_leonie.mp3",

    "Liberty X – stylish AI voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_liberty x.mp3",
    "Lilith – demon queen & dark seductress":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lilith - demon queen & dark seductress.mp3",

    "Linda Fiore – elegant & lyrical voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_linda ore.mp3",
    "Lively Amy – cheerful & animated voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lively amy.mp3",
    "Lizy – young & sophisticated narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lizy - young & sophisticated.mp3",
    "Llorando Espero – dramatic Spanish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_llorando espero- middle aged spanish woman for drama.mp3",
    "Locução – Brazilian promo voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_locução para propaganda.mp3",

    "Louisa – professional & composed voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_louisa .mp3",
    "Luca Brasi – gentle, brooding tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_luca brasi gentile.mp3",
    "Luca Brasi – intimate & reflective tone":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_luca brasi intimo.mp3",
    "Luca Brasi – deep & resonant presence":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_luca brasi profondo.mp3",

    "Lucan Rook – energetic & heroic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lucan rook  - energetic male.mp3",
    "Lucy Fennek – calm audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lucy fennek - audiobook & calm narration.mp3",
    "Lucy Fennek – fiction audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lucy fennek - audiobook & ction narration.mp3",
    "Lumina – clear & natural narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lumina - clara & natural.mp3",
    "Luna – mysterious & lyrical voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_luna.mp3",

    "Lutz – chuckling & giggly voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lutz laugh - chuckling and giggly.mp3",
    "Lyla – Victorian British voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_lyla - victorian british female character (2).mp3",
    "Maciek – friendly & modern narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_maciek.mp3",
    "Mademoiselle French – cultured French narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mademoiselle french - for audioguide.mp3",
    "Mademoiselle French – audiotel system voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mademoiselle french - for audiotel.mp3",

    "Mademoiselle French – conversational French voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mademoiselle french - for conversational.mp3",
    "Mademoiselle French – institutional French voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mademoiselle french - for institutional video.mp3",
    "Mademoiselle French – e-learning narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mademoiselle french – for e-learning.mp3",

    "Madsri – friendly Tamil voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_madsri - friendly tamil voice.mp3",
    "Magdalena – warm & trustworthy Polish voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_magdalena _ pl .mp3",
    "Hungarian Male – calm native narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_magyar fér - hungarian male.mp3",

    "Mahidevran – bold & articulate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mahidevran - playful, clear, powerful narrator.mp3",
    "Maicolangel – expressive & lively narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_maicolangel.mp3",

    "Makito – playful Tagalog/Filipino mascot voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_makito_ the maskot best playful pro tagalog and lipino character voice for commercials and stories.mp3",
    "Malena – romantic tango-style narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_malena tango.mp3",
    "Manav – husky & conversational narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_manav -  husky, conversational voice.mp3",

    "Marc Aurèle – Stoic & meditative narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_marc aurèle - philosophy, meditation, audiobook.mp3",

    "Marc Weber – nonfiction audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_marc weber - non-ction books .mp3",
    "Marcel – suave & stylish French voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_marcel - french touch.mp3",

    "Marcotrox – Italian narrator & storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_marcotrox - italian pro voice actor - storytelling, audiobooks, narration..mp3",

    "Marie – warm & articulate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_marie.mp3",
    "Mark – conversational AI voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mark - convoai.mp3",
    "Mark – relaxed & natural conversation voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mark - natural conversations.mp3",

    "Markus Kästler – documentary & podcast narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_markus kästler - documentary & radio reportage & podcast.mp3",

    "Martin Dupont – charming & reflective French voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin dupont aimable.mp3",

    "Martin Dupont – intimate & poetic French voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin dupont intime.mp3",
    "Martin Dupont – profound & reflective narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin dupont profond.mp3",
    "Martin Li – calm & thoughtful narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin li.mp3",

    "Martin Osborne – refined British narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin osborne - 2.mp3",
    "Martin Osborne – polished & authoritative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin osborne - 6.mp3",

    "Martin Osborne – elegant & executive voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin osborne - 7 .mp3",
    "Martin Osborne – confident & warm narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin osborne 4.mp3",

    "Martin Osborne – inspiring & clear narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_martin osborne 5.mp3",

    "Mathew – versatile tutorial & audiobook voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mathew - audiobook-story-children's-faceless-instructional-tutorial-whiteboard-docu.mp3",
    "Matthew – casual & clear American voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew - casual american man.mp3",

    "Matthew Schmitz – reflective & exploratory narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz  - relaxed conversational exploration.mp3",
    "Matthew Schmitz – gritty & complex character voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - anti-hero, villain, rogue, tough guy.mp3",

    "Matthew Schmitz – relaxed & friendly narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - chill friend conversation, relaxed casual.mp3",
    "Matthew Schmitz – theatrical villain & aristocratic tyrant":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - elitist, arrogant, conniving tyrant.mp3",

    "Matthew Schmitz – warm & professional narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - friendly warm professional resonance.mp3",
    "Matthew Schmitz – late-night mystic narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - late night mystic.mp3",
    "Matthew Schmitz – wise & nostalgic storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - old storyteller.mp3",
    "Matthew Schmitz – old timer mountain man":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - old timer mountain man.mp3",
    "Matthew Schmitz – infernal & wicked voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - the demon, unholy, wicked, and evil.mp3",

    "Matthew Schmitz – whispering spirit of gentle calm":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz - the whispering spirit of the gentle calm.mp3",
    "Matthew Schmitz – measured & sincere narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_matthew schmitz .mp3",

    "Mauricio – global English narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mauricio - english narrator.mp3",

    "Mauricio – confident & engaging narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mauricio.mp3",
    "Maya – young & upbeat Australian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_maya - young australian female.mp3",

    "Maya J – friendly & cheerful narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_maya j - friendly and cheerful voice.mp3",

    "Medraut – theatrical villain & sardonic sovereign":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_medraut - theatrical villain & sardonic sovereign.mp3",

    "Meera – conversational Tamil narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_meera - conversational tamil voice.mp3",
    "Meher – mysterious & refined audiobook voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_meher - mystery audiobook voice.mp3",

    "Mexitony – energetic & vibrant Mexican narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mexitony from mexico.mp3",
    "Mía Evans – polished & confident narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mía evans.mp3",

    "Mía García – informative & composed narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mia garcía- business, narrations and informative.mp3",

    "Mía – cinematic sci-fi-inspired narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mia starset.mp3",
    "Michael C. Vincent – cinematic & authoritative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_michael c. vincent.mp3",

    "Michael Mouse – high-energy comic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_michael mouse - high energy comic character.mp3",
    "Michael – grounded & confident narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_michael.mp3",

    "Mike L – Romanian narrator for VO, radio & audiobooks":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mike l - romanian professional vo, audiobooks narrator, radio vo.mp3",
    "Mila – elegant & refined narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mila.mp3",

    "Milena – warm & clear explainer voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_milena.mp3",
    "Milly Maple – playful & magical storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_milly maple .mp3",

    "Milo – calm & meditative narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_milo - calm, soothing, meditative.mp3",

    "Miranda – confident & polished narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_miranda.mp3",

    "Miss Radio – confident & upbeat host voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_miss radio.mp3",

    "Mister Radio – smooth & magnetic host voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mister radio.mp3",

    "Miz – bold & character-driven narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_miz.mp3",

    "Mo Wiseman – smooth & wise narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mo wiseman.mp3",

    "Mohammed – grounded & introspective narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mohammed.mp3",

    "Mona – graceful & articulate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mona.mp3",

    "Monika Sogam – customer care voice (Hindi)":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_monika sogam - professional customer care agent.mp3",

    "Monika Sogam – suspense & horror storyteller (Hindi)":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_monika sogam - suspense and horror storyteller.mp3",

    "Monika Sogam – versatile Hindi-English narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_monika sogam.mp3",

    "Monsieur – elegant French narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_monsieur - french.mp3",
    "Mordred – theatrical villain voice (German)":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mordred - evil villain bösewicht.mp3",

    "Mortimer Folchart – professional audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mortimer folchart - professional audiobook narrator.mp3",
    "Motivational Coach – bold leadership voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_motivational coach - leader.mp3",

    "Muhammad Umm – grounded & heartfelt storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_muhammad umm.mp3",

    "Muskaan – bubbly & casual Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_muskaan - casual hindi voice.mp3",

    "Mylène – conversational French narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_mylène french - for conversational.mp3",

    "Myrddin – mystical narrator & mentor":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_myrddin - magical narrator & wise mentor.mp3",

    "Nadia – clear & professional narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nadia.mp3",
    "Nana Leoning – authentic Ilocana storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nana leoning_ the authentic ilocana voice narrator, storyteller and conversational.mp3",

    "Narrator A – cinematic & authoritative VO pro":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_narrator_a top vo pro.mp3",

    "Nassim – clear & global-ready corporate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nassim - corporate narration.mp3",

    "Natasha – gentle & meditative narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_natasha - gentle meditation .mp3",

    "Natasha – gentle & neutral voice narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_natasha.mp3",

    "Nelz – calm & supportive voice guide":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_natasha-calm.mp3",

    "Nathaniel C. – customer care agent voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nathaniel c. - customer care agent.mp3",

    "Nathaniel C. – deep British voice of distinction":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nathaniel c. - deep rich mature british voice.mp3",
    "Nayva – expressive audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nayva -  audiobook narrator.mp3",
    "Nayva – poised and heartfelt narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nayva.mp3",

    "Ned – energetic nutrition & fitness expert":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ned - nutrition and tness expert.mp3",
    "Neel – expressive multilingual narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_neel - expressive narrator.mp3",

    "Nichalia Schwartz – gentle & sweet voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nichalia schwartz - gentle, kind, sweet genam.mp3",

    "Nichalia – warm, articulate & compassionate voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nichalia schwartz.mp3",
    "Nicola Lorusso – refined Italian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nicola lorusso - italian pro - storytelling, audiobooks, narration..mp3",

    "Nicolas – calm & clear educational narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nicolas - narration.mp3",
    "Nicolas Petit – polished & relatable narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nicolas petit.mp3",

    "Nikita – vibrant & youthful Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nikita - youthful hindi voice.mp3",

    "Nila – elegant & fluent Tamil narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nila - smooth tamil narrator.mp3",

    "Nila – warm & expressive Tamil narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nila - warm & expressive tamil voice.mp3",

    "Ninoska – friendly voice in Latin American Spanish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ninoska - friendly latin american spanish.mp3",

    "Noel Natal – uplifting Latin narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_noel natal.mp3",

    "Norah – warm, expressive Latina narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_norah – warm latina voice .mp3",

    "Nova – kind & caring companion voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_nova westbrook - counselor and friend (2).mp3",

    "Oliver Haddington – refined British voice of elegance":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_oliver haddington.mp3",

    "Oliver – poised and clear conversational narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_oliver.mp3",

    "Ondřej – resonant Czech voice narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ondřej – vypravěč.mp3",

    "Onildo F. Rocha – soulful Brazilian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_onildo f. rocha.mp3",

    "Oracle X – voice of fate and prophecy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_oracle x.mp3",

    "Otani – cinematic & articulate narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_otani.mp3",

    "Otto – cheerful German neighbor voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_otto – excited german neighbor.mp3",

    "Otto – animated & playful German character":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_otto.mp3",

    "Oxley – sinister and calculating villain voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_oxley - evil character.mp3",

    "Pandu – your cheerful & innocent companion":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pandu - your innocent friend.mp3",

    "Parker Springfield – professional broadcast narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_parker springeld - professional broadcaster.mp3",

    "Patrick – expressive Irish storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_patrick - engaging irish storyteller .mp3",
    "Patrick – German voice with storyteller charm":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_patrick - german speaker.mp3",

    "Patrick – clear & friendly international voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_patrick international.mp3",

    "Pauline – engaging & friendly Australian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pauline - australian female.mp3",
    "Paweł – clear & trustworthy Polish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pawel pro - polish.mp3",
    "Peter – upbeat & friendly young adult voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_peter - engaging, friendly young adult male voice.mp3",

    "Peter – confident & friendly product narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_peter - the best choice.mp3",

    "Peter Hartlapp – polished German voice actor & host":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_peter hartlapp - voiceactor (werbesprecher und moderator).mp3",

    "Peter Owen – calm & articulate factual voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_peter owen - non-ction audiobooks and factual vo.mp3",

    "Peter – clear & conversational narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_peter.mp3",

    "Piper – energetic & clear lifestyle narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_piper.mp3",

    "Pocholo Gonzales – high-impact promo voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pocholo gonzales.mp3",

    "Pochology – warm & conversational storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pochology - conversational sympathetic storyteller.mp3",

    "Prakash – steady & relatable storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_prakash.mp3",

    "Pratima – easygoing & conversational Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pratima - casual hindi conversational voice.mp3",

    "Prinz Pricklig – sparkling, whispery magic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_prinz pricklig - whispering sparkling and crisp .mp3",

    "Priyanka Sogam – soothing late-night narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_priyanka sogam - late night radio (neutral accent).mp3",

    "Pro Narrator – expressive & masterful storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_pro narrator - convincing story teller.mp3",

    "Prof. Mandrake – sardonic & scholarly razor-tongue":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_professor nathaniel mandrake -  sardonic academic & bitter wit.mp3",

    "Putri Maharani – graceful & culturally warm narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_putri maharani.mp3",

    "Radio & Ad Voice – powerful broadcast energy":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_radio & ad .mp3",

    "Rahul Bharadwaj – fiery, motivational high-energy voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rahul bharadwaj - highly energetic voice.mp3",

    "Rajesh – articulate British Indian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rajesh - british indian.mp3",
    "Raju – human-like customer support voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_raju - human-like customer care voice.mp3",
    "Raju – warm & relatable Indian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_raju - relatable indian voice.mp3",

    "Ramaa – energetic & conversational Tamil voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ramaa – energetic conversational tamil.mp3",

    "Ramaa – confident & dynamic Tamil narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ramaa – energetic tamil narrator.mp3",

    "Ranbir – calm & conversational guide voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ranbir m - calm, conversational voice.mp3",

    "Ranbir – warm & welcoming narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ranbir m - warm & friendly.mp3",

    "Ranga – deep & commanding Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ranga - authoritative and deep hindi voice.mp3",

    "RedGlasses – upbeat & charismatic voiceover pro":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_redglassesvoiceovers.mp3",

    "Regan – polished & neutral Mid-Atlantic narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_regan - neutral mid-atlantic.mp3",

    "Regina Martin – elegant & professional narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_regina martin.mp3",

    "Reginald – chilling & aristocratic villain voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_reginald - intense villain.mp3",
    "Retro Radio Man – vintage transatlantic narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_retro radio man vf – classic transatlantic narrator.mp3",

    "Reva – warm & familiar Hindi companion":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_reva - familiar hindi voice.mp3",

    "Rick – rugged & cinematic everyman narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rick.mp3",

    "Rita – bright & youthful Brazilian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rita - young brazilian female.mp3",

    "Riya Rao – casual & expressive Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_riya rao - hindi conversational voice.mp3",

    "Rob – tough & weathered cinematic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rob - tough & calloused.mp3",
    "Robert – professional & focused business narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_robert - business book narrator.mp3",

    "Robert Rob – confident & grounded narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_robert rob.mp3",

    "Ron Mabuhay – heartful young storyteller voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ron mabuhay_ the 28 years old teller of good stories.mp3",

    "Roohi – serene & soulful meditation voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_roohi - guided meditation & narration.mp3",

    "Rory – warm & engaging Irish storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rory - irish male.mp3",

    "Rudra – atmospheric & chilling horror narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_rudra - suspense and horror storyteller.mp3",
    "Ruhaan – clear & composed Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ruhaan - clean hindi narration voice.mp3",
    "Ruhaan – clear & balanced narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ruhaan - clean narration voice.mp3",

    "Ryan Kurk – vibrant & cinematic host voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_ryan kurk.mp3",

    "Saanu – gentle & calming voice guide":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_saanu - soft and calm.mp3",

    "Sabine – fun & energetic explainer voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sabine - fun and dynamic narrator.mp3",

    "Sagar – resonant & patriotic voice of India":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sagar - voice of india.mp3",

    "Saira – upbeat & casual digital buddy voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_saira - young casual voice.mp3",

    "Sam – calm & helpful narrator for support and stories":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sam - support agent & audiobooks.mp3",

    "Sam – polished & warm narration voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sam.mp3",

    "Samanta – expressive & warm Italian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_samanta  - warm italian voice.mp3",

    "Samara X – smooth & stylish voice with mystery":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_samara x.mp3",

    "Sami – elegant & modern Italian voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sami - italian female .mp3",

    "Sami – composed & credible Italian news anchor voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sami - italian news anchorwoman.mp3",

    "Sana – gentle & heartfelt narration voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sana.mp3",

    "Sandra – bold & strategic marketing guru voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sandra - marketing guru.mp3",

    "Sanna Hartfield – fun & fearless Swedish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sanna harteld - sassy swedish .mp3",

    "Sanna Hartfield – warm & conversational Swedish voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sanna harteld - swedish conversational.mp3",
    "Sanna Hartfield – poised & expressive Swedish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sanna harteld - swedish narration.mp3",
    "Santiago Méndez – warm & eloquent Spanish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_santiago méndez bravo.mp3",

    "Sara Martin – warm & trustworthy narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sara martin - 2.mp3",

    "Sarah – crisp & clear professional narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sarah.mp3",

    "Sawyer – composed & credible business narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sawyer - business book narrator.mp3",

    "Scheila – warm & conversational Latin narrato":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_scheilasmty.mp3",

    "Screaming George – theatrical chaos & electric fury":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_screaming george.mp3",
    "Serafina – playful & elegant storytelling voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_serana - flirty.mp3",

    "Shakuntala – expressive Indian voice with heart":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shakuntala - expressive indian voice.mp3",

    "Shaun – poised & articulate British voiceover":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shaun - british male voiceover.mp3",

    "Shaun – relaxed & relatable British voiceover":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shaun - conversational male narrator.mp3",

    "Shayne – vibrant & friendly narrator with RJ charm":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shayne - narrator, rj voice.mp3",
    "Shelby – clear & upbeat digital explainer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shelby.mp3",

    "Shelley – confident & articulate British narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shelley - clear and condent british female.mp3",

    "Shrey – bold & thoughtful deep-toned narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shrey - deep & engaging .mp3",
    "Shrey – rich & expressive Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_shrey - deep hindi voice.mp3",
    "Skarsgård – deep, cinematic Nordic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_skarsgard - low resonating voice.mp3",

    "Sohbet Adamı – natural & relatable companion voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sohbet adami - natural chat friend.mp3",

    "Soothing Narrator – calm & meditative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_soothing narrator.mp3",

    "Sophia – upbeat & youthful Australian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_sophia - young australian female.mp3",

    "Stefan Rank – mellow & expressive radio narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_stefan rank der erzähler (radio-moderator).mp3",

    "Stefanos – calm & youthful narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_stefanos - a calm youthful voice, most suitable for narration..mp3",

    "Steven – clear & confident business narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_steven - business book narrator.mp3",

    "Stuart – high-energy motivational voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_stuart - energetic and enthusiastic.mp3",

    "Suhaan – chill & witty Delhi guy voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_suhaan - delhi guy.mp3",

    "Susi – articulate & friendly female narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_susi.mp3",

    "Tara – expressive & relatable Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tara - expressive conversational hindi voice (2).mp3",

    "Tarini – cheerful & expressive Hindi narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tarini - expressive & cheerful hindi narrator.mp3",

    "Tarun – warm & sincere Hindi-English narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tarun d - rich, warm and friendly.mp3",

    "Taylan – warm & thoughtful Turkish narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_taylan.mp3",

    "Taylan PKR – calm & insightful Turkish voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_taylanpkr.mp3",

    "Pinky Rebucas – versatile & expressive Tagalog dubbing star":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_the dubbing princess - pinky rebucas_ smooth, great, and versatile tagaboses.mp3",

    "The Voicemaster – iconic Filipino & Tagalog voiceover artist":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_the voicemaster_ premier lipino & tagalog voiceover talent for advertising and radio.mp3",

    "Theo – thoughtful & warm narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_theo - smart, warm, open.mp3",

    "Theo Duclair – soulful & smooth Southern narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_theo duclair - smooth southern storyteller .mp3",

    "Theos – smooth & modern storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_theos.mp3",

    "Thomas – measured & informative explainer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_thomas - measured, clear, informative .mp3",

    "Thomas Louis – articulate & composed narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_thomas louis.mp3",

    "Thorthugo – epic & cinematic voice of legend":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_thorthugo .mp3",

    "Tiffany Kim – gritty, articulate & cinematic voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tiffany kim - gritty yet articulate.mp3",

    "Timmy – cheerful & animated kids’ voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_timmy .mp3",

    "Tiya Maria – vintage Filipino horror storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tiya maria makuwento_ a 45-year-old storyteller of horror.mp3",

    "Tom Magic – theatrical & charming illusionist voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tom magic.mp3",

    "Tomasz Z – articulate & philosophical narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tomasz z - the thinker.mp3",

    "Tomasz Zborek – composed & compassionate voice of reason":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tomasz zborek.mp3",

    "Tony – warm & grounded Northern English narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tony - middle aged, male, northern english native accent.mp3",

    "Torsten – smooth & raspy storyteller with flair":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_torsten - raspy charmer.mp3",

    "Trang – gentle & heartfelt Vietnamese narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_trang.mp3",

    "Trung Caha – chill & stylish Vietnamese narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_trung caha.mp3",

    "Tyler Kurk – witty & real millennial voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_tyler kurk.mp3",

    "Uncle Mizan – nostalgic & wise storytelling uncle":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_uncle mizan.mp3",

    "Urdu Radio – elegant & classic Urdu radio voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_urdu radio.mp3",

    "Veda Sky – naturally warm & grounded voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_veda sky - natural.mp3",

    "Vijay – deep & reflective voice of wisdom":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_vijay - profound and deep.mp3",

    "Violetta – elegant & expressive European narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_violetta.mp3",

    "Vira – calm, articulate & versatile narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_vira.mp3",

    "Viraj – smooth & gentle narrative voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_viraj - smooth and gentle narrator.mp3",

    "Vivie – upbeat & animated digital companion":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_vivie 2 upbeat.mp3",

    "Voce Minatore – gritty & heartfelt audiobook narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_voce minatore audiolibro.mp3",

    "W. Clint Oxley – rugged storyteller with Western spirit":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_w. clint oxley.mp3",

    "W. Darth Oxley – cinematic dark overlord voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_w. darth oxley.mp3",

    "W. L. Oxley – dignified voice with dramatic intensity":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_w. l. oxley.mp3",

    "W. Storytime Oxley – warm & classic tale spinner":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_w. storytime oxley.mp3",

    "W. F. Strong – thoughtful & poetic Southern narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_wf strong.mp3",

    "Will – bold & cinematic storytelling narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_will - dramatic storyteller .mp3",

    "Will – sleek & high-energy voiceover performer":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_will - dynamic voiceover.mp3",

    "Will – tense & suspenseful thriller narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_will - grave suspense.mp3",

    "Will – intense & emotionally charged storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_will - intensity in storytelling.mp3",

    "Will – smart & high-impact voice for social media":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_will - social media.mp3",

    "William Shanks – elegant & thoughtful narration":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_william shanks.mp3",

    "Wyatt – wise & rustic cowboy storyteller":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_wyatt- wise rustic cowboy.mp3",

    "Yagiz – sleek & modern narrator with digital polish":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_yagiz.mp3",

    "Yash M – warm & trustworthy Hindi voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_yash m - warm & friendly hindi voice.mp3",

    "Yash M – globally warm & friendly digital guide":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_yash m - warm & friendly.mp3",

    "Yasmin Alves – vibrant & expressive Brazilian narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_yasmin alves.mp3",

    "Zadok – colorful & character-rich performance voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_zadok - good for character.mp3",

    "Zafer – wise & composed narration with authority":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_zafer .mp3",

    "Zara – soft & nurturing companion voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_zara - sweet & gentle companion.mp3",

    "Zephlyn – mystic and ethereal storytelling voice":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_zephlyn.mp3",

    "Zeus – epic & powerful deity narrator":
      "public/audio/checkpoints/elevenlabs wav checkpoint/voice_preview_zeus epic.mp3",
    Thoma: "Thoma",
    Mary: "Mary",
    Swapna: "Swapna",
    Dinesh: "Dinesh",
    Meera: "Meera",
    Jatin: "Jatin",
    Aakash: "Aakash",
    Sneha: "Sneha",
    Kabir: "Kabir",
    Tisha: "Tisha",
    Chingkhei: "Chingkhei",
    Thoiba: "Thoiba",
    Priya: "Priya",
    Tarun: "Tarun",
    Gauri: "Gauri",
    Nisha: "Nisha",
    Raghav: "Raghav",
    Kavya: "Kavya",
    Ravi: "Ravi",
    Vikas: "Vikas",
    Amit: "Amit",
    Sita: "Sita",
    Poonam: "Poonam",
    Rakesh: "Rakesh",
    Arjun: "Arjun",
    Aditi: "Aditi",
    Tapan: "Tapan",
    Rashmi: "Rashmi",
    Arnav: "Arnav",
    Riya: "Riya",
    Bikram: "Bikram",
    Maya: "Maya",
    Kalpana: "Kalpana",
    Bhanu: "Bhanu",
    Champa: "Champa",
    Karan: "Karan",
    Yash: "Yash",
    Neha: "Neha",
    Rohit: "Rohit",
    Divya: "Divya",
    Aman: "Aman",
    Rani: "Rani",
    Suresh: "Suresh",
    Anu: "Anu",
    Chetan: "Chetan",
    Vidya: "Vidya",
    Anjali: "Anjali",
    Anju: "Anju",
    Harish: "Harish",
    Laishram: "Laishram",
    Ranjit: "Ranjit",
    Sanjay: "Sanjay",
    Sunita: "Sunita",
    Nikhil: "Nikhil",
    Radha: "Radha",
    Varun: "Varun",
    Isha: "Isha",
    Amrita: "Amrita",
    Manas: "Manas",
    Debjani: "Debjani",
    Divjot: "Divjot",
    Gurpreet: "Gurpreet",
    Aryan: "Aryan",
    Kavitha: "Kavitha",
    Jaya: "Jaya",
    Prakash: "Prakash",
    Lalitha: "Lalitha",
    Kiran: "Kiran",

    "E-Andrew": "en-US-AndrewMultilingualNeural",
    "E-Florian": "de-DE-FlorianMultilingualNeural",
    "E-Seraphina": "de-DE-SeraphinaMultilingualNeural",
    "E-Neerja": "en-IN-NeerjaExpressiveNeural",
    "E-Remy": "fr-FR-RemyMultilingualNeural",
    "E-Vivienne": "fr-FR-VivienneMultilingualNeural",
    "E-Giuseppe": "it-IT-GiuseppeMultilingualNeural",
    "E-Hyunsu": "ko-KR-HyunsuMultilingualNeural",
    "E-Thalita": "pt-BR-ThalitaMultilingualNeural",
    "E-Brian": "en-US-BrianMultilingualNeural",
    "E-Ava": "en-US-AvaMultilingualNeural",
    "E-Emma": "en-US-EmmaMultilingualNeural",
    "E-Aria": "en-US-AriaNeural",
    "E-Eric": "en-US-EricNeural",
    "E-Christopher": "en-US-ChristopherNeural",
    "E-Guy": "en-US-GuyNeural",
    "E-Jenny": "en-US-JennyNeural",
    "E-Michelle": "en-US-MichelleNeural",
    "E-Roger": "en-US-RogerNeural",
    "E-Steffan": "en-US-SteffanNeural",
    "E-Ana": "en-US-AnaNeural",
    "E-Libby": "en-GB-LibbyNeural",
    "E-Maisie": "en-GB-MaisieNeural",
    "E-Ryan": "en-GB-RyanNeural",
    "E-Sonia": "en-GB-SoniaNeural",
    "E-Thomas": "en-GB-ThomasNeural",
    "E-Natasha": "en-AU-NatashaNeural",
    "E-William": "en-AU-WilliamNeural",
    "E-Clara": "en-CA-ClaraNeural",
    "E-Liam": "en-CA-LiamNeural",
    "E-Sam": "en-HK-SamNeural",
    "E-Yan": "en-HK-YanNeural",
    "E-Connor": "en-IE-ConnorNeural",
    "E-Emily": "en-IE-EmilyNeural",
    "E-Prabhat": "en-IN-PrabhatNeural",
    "E-Asilia": "en-KE-AsiliaNeural",
    "E-Chilemba": "en-KE-ChilembaNeural",
    "E-Abeo": "en-NG-AbeoNeural",
    "E-Ezinne": "en-NG-EzinneNeural",
    "E-Mitchell": "en-NZ-MitchellNeural",
    "E-Molly": "en-NZ-MollyNeural",
    "E-James": "en-PH-JamesNeural",
    "E-Rosa": "en-PH-RosaNeural",
    "E-Luna": "en-SG-LunaNeural",
    "E-Wayne": "en-SG-WayneNeural",
    "E-Elimu": "en-TZ-ElimuNeural",
    "E-Imani": "en-TZ-ImaniNeural",
    "E-Leah": "en-ZA-LeahNeural",
    "E-Luke": "en-ZA-LukeNeural",
    "E-Salma": "ar-EG-SalmaNeural",
    "E-Shakir": "ar-EG-ShakirNeural",
    "E-Hamed": "ar-SA-HamedNeural",
    "E-Zariyah": "ar-SA-ZariyahNeural",
    "E-Fatima": "ar-AE-FatimaNeural",
    "E-Hamdan": "ar-AE-HamdanNeural",
    "E-Ali": "ar-BH-AliNeural",
    "E-Laila": "ar-BH-LailaNeural",
    "E-Amina": "ar-DZ-AminaNeural",
    "E-Ismael": "ar-DZ-IsmaelNeural",
    "E-Bassel": "ar-IQ-BasselNeural",
    "E-Rana": "ar-IQ-RanaNeural",
    "E-Sana": "ar-JO-SanaNeural",
    "E-Taim": "ar-JO-TaimNeural",
    "E-Fahed": "ar-KW-FahedNeural",
    "E-Noura": "ar-KW-NouraNeural",
    "E-Layla": "ar-LB-LaylaNeural",
    "E-Rami": "ar-LB-RamiNeural",
    "E-Iman": "ar-LY-ImanNeural",
    "E-Omar": "ar-LY-OmarNeural",
    "E-Jamal": "ar-MA-JamalNeural",
    "E-Mouna": "ar-MA-MounaNeural",
    "E-Abdullah": "ar-OM-AbdullahNeural",
    "E-Aysha": "ar-OM-AyshaNeural",
    "E-Amal": "ar-QA-AmalNeural",
    "E-Moaz": "ar-QA-MoazNeural",
    "E-Amany": "ar-SY-AmanyNeural",
    "E-Laith": "ar-SY-LaithNeural",
    "E-Hedi": "ar-TN-HediNeural",
    "E-Reem": "ar-TN-ReemNeural",
    "E-Maryam": "ar-YE-MaryamNeural",
    "E-Saleh": "ar-YE-SalehNeural",
    "E-Adri": "af-ZA-AdriNeural",
    "E-Willem": "af-ZA-WillemNeural",
    "E-Ameha": "am-ET-AmehaNeural",
    "E-Mekdes": "am-ET-MekdesNeural",
    "E-Anila": "sq-AL-AnilaNeural",
    "E-Ilir": "sq-AL-IlirNeural",
    "E-Babek": "az-AZ-BabekNeural",
    "E-Banu": "az-AZ-BanuNeural",
    "E-Borislav": "bg-BG-BorislavNeural",
    "E-Kalina": "bg-BG-KalinaNeural",
    "E-Nabanita": "bn-BD-NabanitaNeural",
    "E-Pradeep": "bn-BD-PradeepNeural",
    "E-Bashkar": "bn-IN-BashkarNeural",
    "E-Tanishaa": "bn-IN-TanishaaNeural",
    "E-Goran": "bs-BA-GoranNeural",
    "E-Vesna": "bs-BA-VesnaNeural",
    "E-Enric": "ca-ES-EnricNeural",
    "E-Joana": "ca-ES-JoanaNeural",
    "E-Antonin": "cs-CZ-AntoninNeural",
    "E-Vlasta": "cs-CZ-VlastaNeural",
    "E-Aled": "cy-GB-AledNeural",
    "E-Nia": "cy-GB-NiaNeural",
    "E-Christel": "da-DK-ChristelNeural",
    "E-Jeppe": "da-DK-JeppeNeural",
    "E-Ingrid": "de-AT-IngridNeural",
    "E-Jonas": "de-AT-JonasNeural",
    "E-Jan": "de-CH-JanNeural",
    "E-Leni": "de-CH-LeniNeural",
    "E-Amala": "de-DE-AmalaNeural",
    "E-Conrad": "de-DE-ConradNeural",
    "E-Katja": "de-DE-KatjaNeural",
    "E-Killian": "de-DE-KillianNeural",
    "E-Athina": "el-GR-AthinaNeural",
    "E-Nestoras": "el-GR-NestorasNeural",
    "E-Nilar": "my-MM-NilarNeural",
    "E-Thiha": "my-MM-ThihaNeural",
    "E-Xiaoxiao": "zh-CN-XiaoxiaoNeural",
    "E-Xiaoyi": "zh-CN-XiaoyiNeural",
    "E-Yunjian": "zh-CN-YunjianNeural",
    "E-Yunxi": "zh-CN-YunxiNeural",
    "E-Yunxia": "zh-CN-YunxiaNeural",
    "E-Yunyang": "zh-CN-YunyangNeural",
    "E-liaoning-Xiaobei": "zh-CN-liaoning-XiaobeiNeural",
    "E-shaanxi-Xiaoni": "zh-CN-shaanxi-XiaoniNeural",
    "E-HiuGaai": "zh-HK-HiuGaaiNeural",
    "E-HiuMaan": "zh-HK-HiuMaanNeural",
    "E-WanLung": "zh-HK-WanLungNeural",
    "E-HsiaoChen": "zh-TW-HsiaoChenNeural",
    "E-HsiaoYu": "zh-TW-HsiaoYuNeural",
    "E-YunJhe": "zh-TW-YunJheNeural",
    "E-Thando": "zu-ZA-ThandoNeural",
    "E-Themba": "zu-ZA-ThembaNeural",
    "E-Antonin": "cs-CZ-AntoninNeural",
    "E-Vlasta": "cs-CZ-VlastaNeural",
    "E-Arnaud": "nl-BE-ArnaudNeural",
    "E-Dena": "nl-BE-DenaNeural",
    "E-Colette": "nl-NL-ColetteNeural",
    "E-Fenna": "nl-NL-FennaNeural",
    "E-Maarten": "nl-NL-MaartenNeural",
    "E-Antoine": "fr-CA-AntoineNeural",
    "E-Jean": "fr-CA-JeanNeural",
    "E-Sylvie": "fr-CA-SylvieNeural",
    "E-Thierry": "fr-CA-ThierryNeural",
    "E-Ariane": "fr-CH-ArianeNeural",
    "E-Fabrice": "fr-CH-FabriceNeural",
    "E-Charline": "fr-BE-CharlineNeural",
    "E-Gerard": "fr-BE-GerardNeural",
    "E-Denise": "fr-FR-DeniseNeural",
    "E-Eloise": "fr-FR-EloiseNeural",
    "E-Henri": "fr-FR-HenriNeural",
    "E-Gabrijela": "hr-HR-GabrijelaNeural",
    "E-Srecko": "hr-HR-SreckoNeural",
    "E-Elena": "es-AR-ElenaNeural",
    "E-Tomas": "es-AR-TomasNeural",
    "E-Marcelo": "es-BO-MarceloNeural",
    "E-Sofia": "es-BO-SofiaNeural",
    "E-Catalina": "es-CL-CatalinaNeural",
    "E-Lorenzo": "es-CL-LorenzoNeural",
    "E-Gonzalo": "es-CO-GonzaloNeural",
    "E-Salome": "es-CO-SalomeNeural",
    "E-Juan": "es-CR-JuanNeural",
    "E-Maria": "es-CR-MariaNeural",
    "E-Belkys": "es-CU-BelkysNeural",
    "E-Manuel": "es-CU-ManuelNeural",
    "E-Emilio": "es-DO-EmilioNeural",
    "E-Ramona": "es-DO-RamonaNeural",
    "E-Andrea": "es-EC-AndreaNeural",
    "E-Luis": "es-EC-LuisNeural",
    "E-Alvaro": "es-ES-AlvaroNeural",
    "E-Elvira": "es-ES-ElviraNeural",
    "E-Ximena": "es-ES-XimenaNeural",
    "E-Javier": "es-GQ-JavierNeural",
    "E-Teresa": "es-GQ-TeresaNeural",
    "E-Andres": "es-GT-AndresNeural",
    "E-Marta": "es-GT-MartaNeural",
    "E-Carlos": "es-HN-CarlosNeural",
    "E-Karla": "es-HN-KarlaNeural",
    "E-Dalia": "es-MX-DaliaNeural",
    "E-Jorge": "es-MX-JorgeNeural",
    "E-Federico": "es-NI-FedericoNeural",
    "E-Yolanda": "es-NI-YolandaNeural",
    "E-Margarita": "es-PA-MargaritaNeural",
    "E-Roberto": "es-PA-RobertoNeural",
    "E-Alex": "es-PE-AlexNeural",
    "E-Camila": "es-PE-CamilaNeural",
    "E-Karina": "es-PR-KarinaNeural",
    "E-Victor": "es-PR-VictorNeural",
    "E-Mario": "es-PY-MarioNeural",
    "E-Tania": "es-PY-TaniaNeural",
    "E-Lorena": "es-SV-LorenaNeural",
    "E-Rodrigo": "es-SV-RodrigoNeural",
    "E-Alonso": "es-US-AlonsoNeural",
    "E-Paloma": "es-US-PalomaNeural",
    "E-Mateo": "es-UY-MateoNeural",
    "E-Valentina": "es-UY-ValentinaNeural",
    "E-Paola": "es-VE-PaolaNeural",
    "E-Sebastian": "es-VE-SebastianNeural",
    "E-Isabella": "it-IT-IsabellaNeural",
    "E-Diego": "it-IT-DiegoNeural",
    "E-Elsa": "it-IT-ElsaNeural",

    "E-Anu": "et-EE-AnuNeural",
    "E-Kert": "et-EE-KertNeural",
    "E-Dilara": "fa-IR-DilaraNeural",
    "E-Farid": "fa-IR-FaridNeural",
    "E-Harri": "fi-FI-HarriNeural",
    "E-Noora": "fi-FI-NooraNeural",
    "E-Angelo": "fil-PH-AngeloNeural",
    "E-Blessica": "fil-PH-BlessicaNeural",
    "E-Colm": "ga-IE-ColmNeural",
    "E-Orla": "ga-IE-OrlaNeural",
    "E-Roi": "gl-ES-RoiNeural",
    "E-Sabela": "gl-ES-SabelaNeural",
    "E-Dhwani": "gu-IN-DhwaniNeural",
    "E-Niranjan": "gu-IN-NiranjanNeural",
    "E-Avri": "he-IL-AvriNeural",
    "E-Hila": "he-IL-HilaNeural",
    "E-Madhur": "hi-IN-MadhurNeural",
    "E-Swara": "hi-IN-SwaraNeural",

    "E-Midhun": "ml-IN-MidhunNeural",
    "E-Sobhana": "ml-IN-SobhanaNeural",

    "E-Noemi": "hu-HU-NoemiNeural",
    "E-Tamas": "hu-HU-TamasNeural",
    "E-Ardi": "id-ID-ArdiNeural",
    "E-Gadis": "id-ID-GadisNeural",
    "E-Gudrun": "is-IS-GudrunNeural",
    "E-Gunnar": "is-IS-GunnarNeural",
    "E-Keita": "ja-JP-KeitaNeural",
    "E-Nanami": "ja-JP-NanamiNeural",
    "E-Dimas": "jv-ID-DimasNeural",
    "E-Siti": "jv-ID-SitiNeural",
    "E-HoaiMy": "vi-VN-HoaiMyNeural",
    "E-NamMinh": "vi-VN-NamMinhNeural",
    "E-Eka": "ka-GE-EkaNeural",
    "E-Giorgi": "ka-GE-GiorgiNeural",
    "E-Aigul": "kk-KZ-AigulNeural",
    "E-Daulet": "kk-KZ-DauletNeural",
    "E-Piseth": "km-KH-PisethNeural",
    "E-Sreymom": "km-KH-SreymomNeural",
    "E-Gagan": "kn-IN-GaganNeural",
    "E-Sapna": "kn-IN-SapnaNeural",
    "E-InJoon": "ko-KR-InJoonNeural",
    "E-SunHi": "ko-KR-SunHiNeural",
    "E-Rafiki": "sw-KE-RafikiNeural",
    "E-Zuri": "sw-KE-ZuriNeural",
    "E-Daudi": "sw-TZ-DaudiNeural",
    "E-Rehema": "sw-TZ-RehemaNeural",
    "E-Pallavi": "ta-IN-PallaviNeural",
    "E-Valluvar": "ta-IN-ValluvarNeural",
    "E-Kumar": "ta-LK-KumarNeural",
    "E-Saranya": "ta-LK-SaranyaNeural",
    "E-Kani": "ta-MY-KaniNeural",
    "E-Surya": "ta-MY-SuryaNeural",
    "E-Anbu": "ta-SG-AnbuNeural",
    "E-Venba": "ta-SG-VenbaNeural",
    "E-Mohan": "te-IN-MohanNeural",
    "E-Shruti": "te-IN-ShrutiNeural",
    "E-Niwat": "th-TH-NiwatNeural",
    "E-Premwadee": "th-TH-PremwadeeNeural",
    "E-Ahmet": "tr-TR-AhmetNeural",
    "E-Emel": "tr-TR-EmelNeural",
    "E-Ostap": "uk-UA-OstapNeural",
    "E-Polina": "uk-UA-PolinaNeural",
    "E-Gul": "ur-IN-GulNeural",
    "E-Salman": "ur-IN-SalmanNeural",
    "E-Asad": "ur-PK-AsadNeural",
    "E-Uzma": "ur-PK-UzmaNeural",
    "E-Madina": "uz-UZ-MadinaNeural",
    "E-Sardor": "uz-UZ-SardorNeural",
    "E-Dmitry": "ru-RU-DmitryNeural",
    "E-Svetlana": "ru-RU-SvetlanaNeural",
    "E-Alina": "ro-RO-AlinaNeural",
    "E-Emil": "ro-RO-EmilNeural",
    "E-Marek": "pl-PL-MarekNeural",
    "E-Zofia": "pl-PL-ZofiaNeural",
    "E-GulNawaz": "ps-AF-GulNawazNeural",
    "E-Latifa": "ps-AF-LatifaNeural",
    "E-Antonio": "pt-BR-AntonioNeural",
    "E-Francisca": "pt-BR-FranciscaNeural",
    "E-Duarte": "pt-PT-DuarteNeural",
    "E-Raquel": "pt-PT-RaquelNeural",
    "E-Sameera": "si-LK-SameeraNeural",
    "E-Thilini": "si-LK-ThiliniNeural",
    "E-Lukas": "sk-SK-LukasNeural",
    "E-Viktoria": "sk-SK-ViktoriaNeural",
    "E-Petra": "sl-SI-PetraNeural",
    "E-Rok": "sl-SI-RokNeural",
    "E-Muuse": "so-SO-MuuseNeural",
    "E-Ubax": "so-SO-UbaxNeural",
    "E-Anila": "sq-AL-AnilaNeural",
    "E-Ilir": "sq-AL-IlirNeural",
    "E-Nicholas": "sr-RS-NicholasNeural",
    "E-Sophie": "sr-RS-SophieNeural",
    "E-Sofie": "sv-SE-SofieNeural",
    "E-Mattias": "sv-SE-MattiasNeural",
    "E-Hillevi": "sv-SE-HilleviNeural",
    //////////////////////////////////////////////////
    "E-Keomany": "lo-LA-KeomanyNeural",
    "E-Chanthavong": "lo-LA-ChanthavongNeural",
    "E-Aleksandar": "mk-MK-AleksandarNeural",
    "E-Marija": "mk-MK-MarijaNeural",
    "E-Pernille": "nb-NO-PernilleNeural",
    "E-Finn": "nb-NO-FinnNeural",
    "E-Iselin": "nb-NO-IselinNeural",
  };

  if (
    (req.body.Flag == "fi-us" && req.body.Language == "English") ||
    req.body.Language == ""
  ) {
    speakerMap.default = "af_heart";
  } else if (req.body.Flag == "fi-za" && req.body.Language == "Afrikaans") {
    speakerMap.default = "af-ZA-AdriNeural";
  } else if (
    req.body.Flag == "fi-mm" &&
    req.body.Language == "Burmese (Myanmar)"
  ) {
    speakerMap.default = "my-MM-NilarNeural";
  } else if (
    req.body.Flag == "fi-be" &&
    req.body.Language == "Dutch (Belgium)"
  ) {
    speakerMap.default = "nl-BE-ArnaudNeural";
  } else if (
    req.body.Flag == "fi-ch" &&
    req.body.Language == "German (Switzerland)"
  ) {
    speakerMap.default = "de-CH-LeniNeural";
  } else if (
    req.body.Flag == "fi-at" &&
    req.body.Language == "German (Austria)"
  ) {
    speakerMap.default = "de-AT-IngridNeural";
  } else if (req.body.Flag == "fi-dk" && req.body.Language == "Danish") {
    speakerMap.default = "da-DK-JeppeNeural";
  } else if (req.body.Flag == "fi-gb-wls" && req.body.Language == "Welsh") {
    speakerMap.default = "cy-GB-AledNeural";
  } else if (req.body.Flag == "fi-za" && req.body.Language == "Zulu") {
    speakerMap.default = "zu-ZA-ThembaNeural";
  } else if (req.body.Flag == "fi-es-ct" && req.body.Language == "Catalan") {
    speakerMap.default = "ca-ES-EnricNeural";
  } else if (req.body.Flag == "fi-et" && req.body.Language == "Amharic") {
    speakerMap.default = "am-ET-MekdesNeural";
  } else if (req.body.Flag == "fi-ba" && req.body.Language == "Bosnian") {
    speakerMap.default = "bs-BA-GoranNeural";
  } else if (req.body.Flag == "fi-bg" && req.body.Language == "Bulgarian") {
    speakerMap.default = "bg-BG-BorislavNeural";
  } else if (req.body.Flag == "fi-gb" && req.body.Language == "English (UK)") {
    speakerMap.default = "bm_george";
  } else if (
    req.body.Flag == "fi-ca" &&
    req.body.Language == "English (Canada)"
  ) {
    speakerMap.default = "en-CA-LiamNeural";
  } else if (
    req.body.Flag == "fi-au" &&
    req.body.Language == "English (Australia)"
  ) {
    speakerMap.default = "en-AU-WilliamNeural";
  } else if (req.body.Flag == "fi-gr" && req.body.Language == "Greek") {
    speakerMap.default = "el-GR-NestorasNeural";
  } else if (
    req.body.Flag == "fi-ke" &&
    req.body.Language == "English (Kenya)"
  ) {
    speakerMap.default = "en-KE-ChilembaNeural";
  } else if (
    req.body.Flag == "fi-ng" &&
    req.body.Language == "English (Nigeria)"
  ) {
    speakerMap.default = "en-NG-AbeoNeural";
  } else if (
    req.body.Flag == "fi-nz" &&
    req.body.Language == "English (New Zealand)"
  ) {
    speakerMap.default = "en-NZ-MitchellNeural";
  } else if (
    req.body.Flag == "fi-ph" &&
    req.body.Language == "English (Philippines)"
  ) {
    speakerMap.default = "en-PH-JamesNeural";
  } else if (
    req.body.Flag == "fi-sg" &&
    req.body.Language == "English (Singapore)"
  ) {
    speakerMap.default = "en-SG-LunaNeural";
  } else if (
    req.body.Flag == "fi-tz" &&
    req.body.Language == "English (Tanzania)"
  ) {
    speakerMap.default = "en-TZ-ElimuNeural";
  } else if (
    req.body.Flag == "fi-za" &&
    req.body.Language == "English (South Africa)"
  ) {
    speakerMap.default = "en-ZA-LeahNeural";
  } else if (req.body.Flag == "fi-jp" && req.body.Language == "Japanese") {
    speakerMap.default = "jf_alpha";
  } else if (req.body.Flag == "fi-cn" && req.body.Language == "Mandarin") {
    speakerMap.default = "zf_xiaobei";
  } else if (req.body.Flag == "fi-es" && req.body.Language == "Spanish") {
    speakerMap.default = "ef_dora";
  } else if (req.body.Flag == "fi-fr" && req.body.Language == "French") {
    speakerMap.default = "ff_siwis";
  } else if (req.body.Flag == "fi-in" && req.body.Language == "Hindi") {
    speakerMap.default = "hf_alpha";
  } else if (req.body.Flag == "fi-it" && req.body.Language == "Italian") {
    speakerMap.default = "if_sara";
  } else if (
    req.body.Flag == "fi-br" &&
    req.body.Language == "Portuguese (Brazil)"
  ) {
    speakerMap.default = "pf_dora";
  } else if (
    req.body.Flag == "fi-cn" &&
    req.body.Language == "Chinese (Simplified)"
  ) {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (
    req.body.Flag == "fi-tw" &&
    req.body.Language == "Chinese (Taiwan)"
  ) {
    speakerMap.default = "zh-TW-YunJheNeural";
  } else if (
    req.body.Flag == "fi-hk" &&
    req.body.Language == "Chinese (Cantonese)"
  ) {
    speakerMap.default = "zh-HK-HiuGaaiNeural";
  }
  if (req.body.Flag == "fi-eg" && req.body.Language == "Arabic (Egypt)") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  }
  if (
    req.body.Flag == "fi-sa" &&
    req.body.Language == "Arabic (Saudi Arabia)"
  ) {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (
    req.body.Flag == "fi-bh" &&
    req.body.Language == "Arabic (Bahrain)"
  ) {
    speakerMap.default = "ar-BH-AliNeural";
  } else if (
    req.body.Flag == "fi-dz" &&
    req.body.Language == "Arabic (Algeria)"
  ) {
    speakerMap.default = "ar-DZ-AminaNeural";
  } else if (req.body.Flag == "fi-iq" && req.body.Language == "Arabic (Iraq)") {
    speakerMap.default = "ar-IQ-BasselNeural";
  } else if (
    req.body.Flag == "fi-jo" &&
    req.body.Language == "Arabic (Jordan)"
  ) {
    speakerMap.default = "ar-JO-SanaNeural";
  } else if (
    req.body.Flag == "fi-kw" &&
    req.body.Language == "Arabic (Kuwait)"
  ) {
    speakerMap.default = "ar-KW-NouraNeural";
  } else if (
    req.body.Flag == "fi-lb" &&
    req.body.Language == "Arabic (Lebanon)"
  ) {
    speakerMap.default = "ar-LB-LaylaNeural";
  } else if (
    req.body.Flag == "fi-ly" &&
    req.body.Language == "Arabic (Libya)"
  ) {
    speakerMap.default = "ar-LY-ImanNeural";
  } else if (
    req.body.Flag == "fi-ma" &&
    req.body.Language == "Arabic (Morocco)"
  ) {
    speakerMap.default = "ar-MA-JamalNeural";
  } else if (req.body.Flag == "fi-om" && req.body.Language == "Arabic (Oman)") {
    speakerMap.default = "ar-OM-AbdullahNeural";
  } else if (
    req.body.Flag == "fi-qa" &&
    req.body.Language == "Arabic (Qatar)"
  ) {
    speakerMap.default = "ar-QA-AmalNeural";
  } else if (
    req.body.Flag == "fi-sy" &&
    req.body.Language == "Arabic (Syria)"
  ) {
    speakerMap.default = "ar-SY-AmanyNeural";
  } else if (
    req.body.Flag == "fi-tn" &&
    req.body.Language == "Arabic (Tunisia)"
  ) {
    speakerMap.default = "ar-TN-HediNeural";
  } else if (req.body.Flag == "fi-ae" && req.body.Language == "Arabic (UAE)") {
    speakerMap.default = "ar-AE-FatimaNeural";
  } else if (
    req.body.Flag == "fi-ye" &&
    req.body.Language == "Arabic (Yemen)"
  ) {
    speakerMap.default = "ar-YE-MaryamNeural";
  } else if (req.body.Flag == "fi-nl" && req.body.Language == "Dutch") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-de" && req.body.Language == "German") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-hu" && req.body.Language == "Hungarian") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-kr" && req.body.Language == "Korean") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-pl" && req.body.Language == "Polish") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-pt" && req.body.Language == "Portuguese") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-ru" && req.body.Language == "Russian") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (req.body.Flag == "fi-tr" && req.body.Language == "Turkish") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  } else if (
    req.body.Flag == "fi-pk" &&
    req.body.Language == "Urdu (Pakistan)"
  ) {
    speakerMap.default =
      "ur-PK-AsadNeural";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Assamese (India)"
  ) {
    speakerMap.default = "Amit";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Bengali (India)"
  ) {
    speakerMap.default = "Arjun";
  } else if (
    req.body.Flag == "fi-bd" &&
    req.body.Language == "Bengali (Bangladesh)"
  ) {
    speakerMap.default = "bn-BD-NabanitaNeural";
  } else if (req.body.Flag == "fi-in" && req.body.Language == "Bodo (India)") {
    speakerMap.default = "Bikram";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Chhattisgarhi (India)"
  ) {
    speakerMap.default = "Bhanu";
  } else if (req.body.Flag == "fi-in" && req.body.Language == "Dogri (India)") {
    speakerMap.default = "Karan";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Gujarati (India)"
  ) {
    speakerMap.default = "Yash";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Kannada (India)"
  ) {
    speakerMap.default = "Suresh";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Kashmiri (India)"
  ) {
    speakerMap.default = "Anjali";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Malayalam (India)"
  ) {
    speakerMap.default = "Anjali";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Manipuri (India)"
  ) {
    speakerMap.default = "Laishram";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Marathi (India)"
  ) {
    speakerMap.default = "Sanjay";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Nepali (India)"
  ) {
    speakerMap.default = "Amrita";
  } else if (req.body.Flag == "fi-in" && req.body.Language == "Odia (India)") {
    speakerMap.default = "Manas";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Punjabi (India)"
  ) {
    speakerMap.default = "Divjot";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Sanskrit (India)"
  ) {
    speakerMap.default = "Aryan";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Sindhi (India)"
  ) {
    speakerMap.default = "Amit";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "Telugu (India)"
  ) {
    speakerMap.default = "Prakash";
  } else if (
    req.body.Flag == "fi-in" &&
    req.body.Language == "English (India)"
  ) {
    speakerMap.default = "Thoma";
  } else if (
    req.body.Flag == "fi-ie" &&
    req.body.Language == "English (Ireland)"
  ) {
    speakerMap.default = "en-IE-ConnorNeural";
  } else if (
    req.body.Flag == "fi-hk" &&
    req.body.Language == "English (Hong Kong)"
  ) {
    speakerMap.default = "en-HK-SamNeural";
  } else if (
    req.body.Flag == "fi-ca" &&
    req.body.Language == "French (Canada)"
  ) {
    speakerMap.default = "fr-CA-AntoineNeural";
  } else if (
    req.body.Flag == "fi-ch" &&
    req.body.Language == "French (Switzerland)"
  ) {
    speakerMap.default = "fr-CH-FabriceNeural";
  } else if (
    req.body.Flag == "fi-be" &&
    req.body.Language == "French (Belgium)"
  ) {
    speakerMap.default = "fr-CH-FabriceNeural";
  } else if (req.body.Flag == "fi-hr" && req.body.Language == "Croatian") {
    speakerMap.default = "hr-HR-GabrijelaNeural";
  } else if (
    req.body.Flag == "fi-ar" &&
    req.body.Language == "Spanish (Argentina)"
  ) {
    speakerMap.default = "es-AR-ElenaNeural";
  } else if (
    req.body.Flag == "fi-bo" &&
    req.body.Language == "Spanish (Bolivia)"
  ) {
    speakerMap.default = "es-BO-MarceloNeural";
  } else if (
    req.body.Flag == "fi-bo" &&
    req.body.Language == "Spanish (Bolivia)"
  ) {
    speakerMap.default = "es-BO-MarceloNeural";
  } else if (
    req.body.Flag == "fi-cl" &&
    req.body.Language == "Spanish (Chile)"
  ) {
    speakerMap.default = "es-CL-CatalinaNeural";
  } else if (
    req.body.Flag == "fi-co" &&
    req.body.Language == "Spanish (Colombia)"
  ) {
    speakerMap.default = "es-CO-GonzaloNeural";
  } else if (
    req.body.Flag == "fi-cr" &&
    req.body.Language == "Spanish (Costa Rica)"
  ) {
    speakerMap.default = "es-CR-JuanNeural";
  } else if (
    req.body.Flag == "fi-cu" &&
    req.body.Language == "Spanish (Cuba)"
  ) {
    speakerMap.default = "es-CU-BelkysNeural";
  } else if (
    req.body.Flag == "fi-do" &&
    req.body.Language == "Spanish (Dominican Republic)"
  ) {
    speakerMap.default = "es-DO-EmilioNeural";
  } else if (
    req.body.Flag == "fi-ec" &&
    req.body.Language == "Spanish (Ecuador)"
  ) {
    speakerMap.default = "es-EC-AndreaNeural";
  } else if (
    req.body.Flag == "fi-sv" &&
    req.body.Language == "Spanish (El Salvador)"
  ) {
    speakerMap.default = "es-SV-LorenaNeural";
  } else if (
    req.body.Flag == "fi-gq" &&
    req.body.Language == "Spanish (Equatorial Guinea)"
  ) {
    speakerMap.default = "es-GQ-JavierNeural";
  } else if (
    req.body.Flag == "fi-gt" &&
    req.body.Language == "Spanish (Guatemala)"
  ) {
    speakerMap.default = "es-GT-AndresNeural";
  } else if (
    req.body.Flag == "fi-hn" &&
    req.body.Language == "Spanish (Honduras)"
  ) {
    speakerMap.default = "es-HN-CarlosNeural";
  } else if (
    req.body.Flag == "fi-hn" &&
    req.body.Language == "Spanish (Mexico)"
  ) {
    speakerMap.default = "es-MX-DaliaNeural";
  } else if (
    req.body.Flag == "fi-ni" &&
    req.body.Language == "Spanish (Nicaragua)"
  ) {
    speakerMap.default = "es-NI-FedericoNeural";
  } else if (
    req.body.Flag == "fi-pa" &&
    req.body.Language == "Spanish (Panama)"
  ) {
    speakerMap.default = "es-PA-MargaritaNeural";
  } else if (
    req.body.Flag == "fi-py" &&
    req.body.Language == "Spanish (Paraguay)"
  ) {
    speakerMap.default = "es-PY-MarioNeural";
  } else if (
    req.body.Flag == "fi-pe" &&
    req.body.Language == "Spanish (Peru)"
  ) {
    speakerMap.default = "es-PE-AlexNeural";
  } else if (
    req.body.Flag == "fi-pr" &&
    req.body.Language == "Spanish (Puerto Rico)"
  ) {
    speakerMap.default = "es-PR-KarinaNeural";
  } else if (
    req.body.Flag == "fi-ve" &&
    req.body.Language == "Spanish (Venezuela)"
  ) {
    speakerMap.default = "es-VE-SebastianNeural";
  } else if (
    req.body.Flag == "fi-uy" &&
    req.body.Language == "Spanish (Uruguay)"
  ) {
    speakerMap.default = "es-UY-MateoNeural";
  } else if (req.body.Flag == "fi-us" && req.body.Language == "Spanish (US)") {
    speakerMap.default = "es-US-AlonsoNeural";
  } else if (req.body.Flag == "fi-ee" && req.body.Language == "Estonian") {
    speakerMap.default = "et-EE-AnuNeural";
  } else if (req.body.Flag == "fi-ir" && req.body.Language == "Persian") {
    speakerMap.default = "fa-IR-DilaraNeural";
  } else if (req.body.Flag == "fi-fi" && req.body.Language == "Finnish") {
    speakerMap.default = "fi-FI-HarriNeural";
  } else if (req.body.Flag == "fi-ph" && req.body.Language == "Filipino") {
    speakerMap.default = "fil-PH-AngeloNeural";
  } else if (req.body.Flag == "fi-ie" && req.body.Language == "Irish") {
    speakerMap.default = "ga-IE-ColmNeural";
  } else if (
    req.body.Flag == "fi-es" &&
    req.body.Language == "Galician (Spain)"
  ) {
    speakerMap.default = "gl-ES-RoiNeural";
  } else if (req.body.Flag == "fi-us" && req.body.Language == "Hebrew (US)") {
    speakerMap.default = "he-IL-AvriNeural";
  } else if (req.body.Flag == "fi-id" && req.body.Language == "Sundanese") {
    speakerMap.default = "id-ID-ArdiNeural";
  } else if (req.body.Flag == "fi-id" && req.body.Language == "Javanese") {
    speakerMap.default = "jv-ID-DimasNeural";
  } else if (req.body.Flag == "fi-is" && req.body.Language == "Icelandic") {
    speakerMap.default = "is-IS-GudrunNeural";
  } else if (req.body.Flag == "fi-ge" && req.body.Language == "Georgian") {
    speakerMap.default = "ka-GE-GiorgiNeural";
  } else if (
    req.body.Flag == "fi-kz" &&
    req.body.Language == "Kazakh (Kazakhstan)"
  ) {
    speakerMap.default = "kk-KZ-AigulNeural";
  } else if (
    req.body.Flag == "fi-kh" &&
    req.body.Language == "Khmer (Cambodia)"
  ) {
    speakerMap.default = "km-KH-PisethNeural";
  } else if (
    req.body.Flag === "fi-ke" &&
    req.body.Language === "Swahili (Kenya)"
  ) {
    speakerMap.default = "sw-KE-RafikiNeural";
  } else if (
    req.body.Flag === "fi-tz" &&
    req.body.Language === "Swahili (Tanzania)"
  ) {
    speakerMap.default = "sw-TZ-DaudiNeural";
  } else if (req.body.Flag === "fi-in" && req.body.Language === "Tamil") {
    speakerMap.default = "ta-IN-PallaviNeural";
  } else if (req.body.Flag === "fi-my" && req.body.Language === "Tamil") {
    speakerMap.default = "ta-MY-KaniNeural";
  } else if (req.body.Flag === "fi-sg" && req.body.Language === "Tamil") {
    speakerMap.default = "ta-SG-AnbuNeural";
  } else if (req.body.Flag === "fi-lk" && req.body.Language === "Tamil") {
    speakerMap.default = "ta-LK-KumarNeural";
  } else if (
    req.body.Flag === "fi-in" &&
    req.body.Language === "Telugu (India)"
  ) {
    speakerMap.default = "te-IN-MohanNeural";
  } else if (
    req.body.Flag === "fi-th" &&
    req.body.Language === "Thai (Thailand)"
  ) {
    speakerMap.default = "th-TH-NiwatNeural";
  } else if (req.body.Flag === "fi-tr" && req.body.Language === "Turkish") {
    speakerMap.default = "tr-TR-AhmetNeural";
  } else if (req.body.Flag === "fi-ua" && req.body.Language === "Ukrainian") {
    speakerMap.default = "uk-UA-OstapNeural";
  } else if (
    req.body.Flag === "fi-in" &&
    req.body.Language === "Urdu (India)"
  ) {
    speakerMap.default = "ur-IN-GulNeural";
  } else if (req.body.Flag === "fi-uz" && req.body.Language === "Uzbek") {
    speakerMap.default = "uz-UZ-MadinaNeural";
  } else if (req.body.Flag === "fi-vn" && req.body.Language === "Vietnamese") {
    speakerMap.default = "vi-VN-HoaiMyNeural";
  } else if (req.body.Flag === "fi-la" && req.body.Language === "Lao") {
    speakerMap.default = "lo-LA-ChanthavongNeural";
  } else if (req.body.Flag === "fi-lt" && req.body.Language === "Lithuanian") {
    speakerMap.default = "lt-LT-LeonasNeural";
  } else if (req.body.Flag === "fi-lv" && req.body.Language === "Latvian") {
    speakerMap.default = "lv-LV-EveritaNeural";
  } else if (req.body.Flag === "fi-mk" && req.body.Language === "Macedonian") {
    speakerMap.default = "mk-MK-AleksandarNeural";
  } else if (req.body.Flag === "fi-in" && req.body.Language === "Malayalam") {
    speakerMap.default = "ml-IN-MidhunNeural";
  } else if (req.body.Flag === "fi-in" && req.body.Language === "Marathi") {
    speakerMap.default = "mr-IN-AarohiNeural";
  } else if (req.body.Flag === "fi-my" && req.body.Language === "Malay") {
    speakerMap.default = "ms-MY-OsmanNeural";
  } else if (req.body.Flag === "fi-mt" && req.body.Language === "Maltese") {
    speakerMap.default = "mt-MT-GraceNeural";
  } else if (req.body.Flag === "fi-mm" && req.body.Language === "Burmese") {
    speakerMap.default = "my-MM-NilarNeural";
  } else if (req.body.Flag === "fi-no" && req.body.Language === "Norwegian") {
    speakerMap.default = "nb-NO-FinnNeural";
  } else if (req.body.Flag === "fi-np" && req.body.Language === "Nepali") {
    speakerMap.default = "ne-NP-HemkalaNeural";
  } else if (req.body.Flag === "fi-pl" && req.body.Language === "Polish") {
    speakerMap.default = "pl-PL-MarekNeural";
  } else if (
    req.body.Flag === "fi-af" &&
    req.body.Language === "Pashto (Afghanistan)"
  ) {
    speakerMap.default = "ps-AF-GulNawazNeural";
  } else if (req.body.Flag === "fi-ro" && req.body.Language === "Romanian") {
    speakerMap.default = "ro-RO-AlinaNeural";
  } else if (req.body.Flag === "fi-lk" && req.body.Language === "Sinhala") {
    speakerMap.default = "si-LK-SameeraNeural";
  } else if (req.body.Flag === "fi-sk" && req.body.Language === "Slovak") {
    speakerMap.default = "sk-SK-LukasNeural";
  } else if (req.body.Flag === "fi-si" && req.body.Language === "Slovenian") {
    speakerMap.default = "sl-SI-PetraNeural";
  } else if (req.body.Flag === "fi-so" && req.body.Language === "Somali") {
    speakerMap.default = "so-SO-MuuseNeural";
  } else if (req.body.Flag === "fi-al" && req.body.Language === "Albanian") {
    speakerMap.default = "sq-AL-AnilaNeural";
  } else if (req.body.Flag === "fi-rs" && req.body.Language === "Serbian") {
    speakerMap.default = "sr-RS-NicholasNeural";
  } else if (req.body.Flag === "fi-id" && req.body.Language === "Sundanese") {
    speakerMap.default = "su-ID-JajangNeural";
  } else if (req.body.Flag === "fi-se" && req.body.Language === "Swedish") {
    speakerMap.default = "sv-SE-MattiasNeural";
  } else if (
    req.body.Flag === "fi-mx" &&
    req.body.Language === "Spanish (Mexico)"
  ) {
    speakerMap.default = "es-MX-DaliaNeural";
  } else if (req.body.Flag === "fi-id" && req.body.Language === "Indonesian") {
    speakerMap.default = "id-ID-ArdiNeural";
  } else if (
    req.body.Flag === "fi-lk" &&
    req.body.Language === "Sinhala (Sri Lanka)"
  ) {
    speakerMap.default = "si-LK-ThiliniNeural";
  } else if (
    req.body.Flag === "fi-mn" &&
    req.body.Language === "Mongolian (Mongolia)"
  ) {
    speakerMap.default = "mn-MN-YesuiNeural";
  }

  if (req.body.Flag === "fi-cz" && req.body.Language === "Czech") {
    speakerMap.default =
      "public/audio/checkpoints/checkpoint_wavs/Brian_audio_00000016.wav";
  }

  // else {
  //  speakerMap.default = "en-US-AndrewMultilingualNeural"; // Default fallback
  //}
  // Fall back to "default" if the requested Speaker is not in the map
  //return speakerMap[req.body.Speaker] || "af_heart";
  return speakerMap[req.body.Speaker];
}

module.exports = getSpeaker;
