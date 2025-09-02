from kokoro import KPipeline
import soundfile as sf
import sys
import os

# 🇺🇸 'a' => American English, 🇬🇧 'b' => British English
# 🇯🇵 'j' => Japanese: pip install misaki[ja]
# 🇨🇳 'z' => Mandarin Chinese: pip install misaki[zh]

text =sys.argv[1]
lang =sys.argv[2]
voice =sys.argv[3]
outputPath =sys.argv[4]

def generateSpeech(text,lang, voice): 
         if (os.path.exists(outputPath)):
              os.remove(outputPath)
              
         pipeline = KPipeline(lang_code=lang) # <= make sure lang_code matches voice
         generator = pipeline(
             text, voice=voice, # <= change voice here
             speed=1, split_pattern=r'\n+'
         )
         data = []
         for i, (gs, ps, audio) in enumerate(generator):
             data += audio
             sf.write(outputPath, data, 24000) # save each audio file 
         return lang

data = generateSpeech(text, lang, voice)

sys.stdout.write(data)




