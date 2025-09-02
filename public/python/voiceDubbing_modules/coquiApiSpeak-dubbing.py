import torch
from TTS.api import TTS
import sounddevice as sd
import sys
import os
import whisper
from googletrans import Translator
import asyncio


device = "cuda" if torch.cuda.is_available() else "cpu"

tts = TTS(model_name="tts_models/multilingual/multi-dataset/xtts_v2", progress_bar=False).to(device)

lang =sys.argv[1]
path =sys.argv[2]
outputPath =sys.argv[3]
audio =sys.argv[4]
                

async def translate_text(text, lang):
   async with Translator() as translator:
       result = await translator.translate(text, dest=lang)
   return result

def playSpeech(input,path, lang, outputPath):
    if (os.path.exists(outputPath)):
              os.remove(outputPath)
    tts.tts_to_file(text=input, language=lang, speaker_wav=path,file_path=outputPath)
    return path

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(f'{audio}')
   
   return segments["text"]

transcribed_text = transcribe(audio)
translated_text = asyncio.run(translate_text(transcribed_text, lang)).text

data =playSpeech(translated_text,path ,lang,outputPath)

sys.stdout.write(data)