from kokoro import KPipeline
import soundfile as sf
import sys
import os
import whisper
from googletrans import Translator
import asyncio

# 🇺🇸 'a' => American English, 🇬🇧 'b' => British English
# 🇯🇵 'j' => Japanese: pip install misaki[ja]
# 🇨🇳 'z' => Mandarin Chinese: pip install misaki[zh]

translation_lang = sys.argv[1]
flag = sys.argv[2]

voice =sys.argv[3]
outputPath =sys.argv[4]
audio =sys.argv[5]

lang = ""

if flag == 'fi-us':
    lang = 'a'
elif flag == 'fi-gb':
    lang = 'b'
elif flag == 'fi-jp':
    lang = 'j'
elif flag == 'fi-cn':
    lang = 'z'
elif flag == 'fi-es':
    lang = 'e'
elif flag == 'fi-fr':
    lang = 'f'
elif flag == 'fi-in':
    lang = 'h'
elif flag == 'fi-it':
    lang = 'i'
elif flag == 'fi-br':
    lang = 'p'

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

async def translate_text(text, lang):
   async with Translator() as translator:
       result = await translator.translate(text, dest=lang)
   return result

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(f'{audio}')
   
   return segments["text"]



transcribed_text = transcribe(audio)
translated_text = asyncio.run(translate_text(transcribed_text, translation_lang)).text
data = generateSpeech(translated_text, lang, voice)

sys.stdout.write(data)




