import torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer
import soundfile as sf
import whisper
from googletrans import Translator
import sys
import asyncio

translation_lang = sys.argv[1]
voice =sys.argv[2]
outputPath =sys.argv[3]
audio = sys.argv[4]


device = "cuda:0" if torch.cuda.is_available() else "cpu"

model = ParlerTTSForConditionalGeneration.from_pretrained("ai4bharat/indic-parler-tts").to(device)
tokenizer = AutoTokenizer.from_pretrained("ai4bharat/indic-parler-tts")
description_tokenizer = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)

async def translate_text(text, lang):
   async with Translator() as translator:
       result = await translator.translate(text, dest=lang)
   return result

def playSpeech(text, voice, outputPath):
           
           prompt = text
           description = f"{voice}'s voice is monotone yet slightly fast in delivery, with a very close recording that almost has no background noise."
           
           description_input_ids = description_tokenizer(description, return_tensors="pt").to(device)
           prompt_input_ids = tokenizer(prompt, return_tensors="pt").to(device)
           
           generation = model.generate(input_ids=description_input_ids.input_ids, attention_mask=description_input_ids.attention_mask, prompt_input_ids=prompt_input_ids.input_ids, prompt_attention_mask=prompt_input_ids.attention_mask)
           audio_arr = generation.cpu().numpy().squeeze()
           sf.write(outputPath, audio_arr, model.config.sampling_rate)
           
           return outputPath

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(audio)
   
   return segments["text"]


transcribed_text = transcribe(audio)


translated_text = asyncio.run(translate_text(transcribed_text, translation_lang)).text
data = playSpeech(translated_text, voice, outputPath)

sys.stdout.write(data)  