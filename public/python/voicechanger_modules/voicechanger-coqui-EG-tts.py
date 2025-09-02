from TTS.tts.configs.xtts_config import XttsConfig
from TTS.tts.models.xtts import Xtts
import torchaudio
import torch
import sys
import os
import whisper

lang =sys.argv[1]
SPEAKER_AUDIO_PATH =sys.argv[2]
path =sys.argv[3]
audio =sys.argv[4]
CONFIG_FILE_PATH =sys.argv[5]
VOCAB_FILE_PATH =sys.argv[6]
MODEL_PATH =sys.argv[7]
status = ""


config = XttsConfig()
config.load_json(CONFIG_FILE_PATH)
model = Xtts.init_from_config(config)
model.load_checkpoint(config, checkpoint_dir=MODEL_PATH, use_deepspeed=False, vocab_path=VOCAB_FILE_PATH)
model.cpu()
gpt_cond_latent, speaker_embedding = model.get_conditioning_latents(audio_path=[SPEAKER_AUDIO_PATH])

def EgyptianAR(text, lang, path):        
        if (os.path.exists(path)):
              os.remove(path)
        out = model.inference(
            text,
            lang,
            gpt_cond_latent,
            speaker_embedding,
            temperature=0.75,
        )
        torchaudio.save(path, torch.tensor(out["wav"]).unsqueeze(0), 24000)
        if sys.exit() == 1:
            status = "1"
        else:
            status = "0"
        return "status"

def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(audio)
   
   return segments["text"]

transcribed_text = transcribe(audio)


data = EgyptianAR(transcribed_text, lang, path)        
sys.stdout.write(data)       
