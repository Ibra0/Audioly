import asyncio
import edge_tts
import os
import whisper
from googletrans import Translator
import sys

translation_lang = sys.argv[1]
voice = sys.argv[2] 
speed = sys.argv[3]
output_file = sys.argv[4]
audio = sys.argv[5]
        


if "-" in speed: 
     
   rate = speed
  


if "-" not in speed:     
   rate = "+" + speed
                   
        
async def translate_text(text, lang):
   async with Translator() as translator:
       result = await translator.translate(text, dest=lang)
   return result
            
def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(audio)
   
   return segments["text"]

async def main(transcribed_text, voice, rate, output_file):
   
    communicate = edge_tts.Communicate(text=transcribed_text, voice=voice, rate=rate)
    await communicate.save(output_file)
    return f"Saved to {output_file}"


transcribed_text = transcribe(audio)
translated_text = asyncio.run(translate_text(transcribed_text, translation_lang)).text

data = asyncio.run(main(translated_text, voice, rate, output_file))     
