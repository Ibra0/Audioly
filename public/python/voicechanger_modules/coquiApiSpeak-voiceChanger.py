import torch
from TTS.api import TTS
import sounddevice as sd
import sys
import os
import whisper

device = "cuda" if torch.cuda.is_available() else "cpu"

tts = TTS(model_name="tts_models/multilingual/multi-dataset/xtts_v2", progress_bar=False).to(device)

lang =sys.argv[1]
path =sys.argv[2]
outputPath =sys.argv[3]
audio =sys.argv[4]

def playSpeech(input,path, lang, outputPath):
    if (os.path.exists(outputPath)):
              os.remove(outputPath)
    tts.tts_to_file(text=input, language=lang, speaker_wav=path, speed =1, file_path=outputPath)
    return path

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(f'{audio}')
   
   return segments["text"]

transcribed_text = transcribe(audio)

data =playSpeech(transcribed_text,path ,lang,outputPath)

sys.stdout.write(data)