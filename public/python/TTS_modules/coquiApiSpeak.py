import torch
from TTS.api import TTS
import torch
import sounddevice as sd
import sys
import os

device = "cuda" if torch.cuda.is_available() else "cpu"

tts = TTS(model_name="tts_models/multilingual/multi-dataset/xtts_v2", progress_bar=False).to(device)

input =sys.argv[1]
lang =sys.argv[2]
path =sys.argv[3]
outputPath =sys.argv[4]



def playSpeech(input,path, lang, outputPath):
    #if (os.path.exists(outputPath)):
    #          os.remove(outputPath)
    tts.tts_to_file(text=input, language=lang, speaker_wav=path, speed =1,file_path=outputPath)
    return path

data =playSpeech(input,path ,lang,outputPath)
sys.stdout.write(data)