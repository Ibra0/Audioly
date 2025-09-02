import torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer
import soundfile as sf
import sys
device = "cuda:0" if torch.cuda.is_available() else "cpu"

model = ParlerTTSForConditionalGeneration.from_pretrained("parler-tts/parler-tts-mini-expresso").to(device)
tokenizer = AutoTokenizer.from_pretrained("parler-tts/parler-tts-mini-expresso")
description_tokenizer = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)

text = sys.argv[1]
description = sys.argv[2]
outputpath = sys.argv[3]

def generateSpeech(text,description, outputpath):
                prompt = text
                description = description
                
                input_ids = description_tokenizer(description, return_tensors="pt").input_ids.to(device)
                prompt_input_ids = tokenizer(prompt, return_tensors="pt").input_ids.to(device)
                
                generation = model.generate(input_ids=input_ids, prompt_input_ids=prompt_input_ids)
                audio_arr = generation.cpu().numpy().squeeze()
                sf.write(outputpath, audio_arr, model.config.sampling_rate)
                return "success"
def exit():
    sys.exit(0)

data = generateSpeech(text, description,outputpath)

sys.stdout.write(data)

exit()