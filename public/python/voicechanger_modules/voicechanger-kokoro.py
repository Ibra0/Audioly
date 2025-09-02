from kokoro import KPipeline
import soundfile as sf
import sys
import os
import whisper

# 🇺🇸 'a' => American English, 🇬🇧 'b' => British English
# 🇯🇵 'j' => Japanese: pip install misaki[ja]
# 🇨🇳 'z' => Mandarin Chinese: pip install misaki[zh]

lang =sys.argv[1]
voice =sys.argv[2]
outputPath =sys.argv[3]
audio =sys.argv[4]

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

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(f'{audio}')
   
   return segments["text"]

transcribed_text = transcribe(audio)


data = generateSpeech(transcribed_text, lang, voice)

sys.stdout.write(data)