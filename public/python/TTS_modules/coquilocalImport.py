from TTS.tts.configs.xtts_config import XttsConfig
from TTS.tts.models.xtts import Xtts
from scipy.io.wavfile import write
import sys
import os
import playsound
import torchaudio
import torch

input =f'{sys.argv[1]}'
lang =sys.argv[2]
audioInferencepath =sys.argv[3]
OUTPUTPATH =sys.argv[4]
CONFIG =sys.argv[5]
CHECKPOINT =sys.argv[6]

config = XttsConfig()
config.load_json(CONFIG)
model = Xtts.init_from_config(config)
model.load_checkpoint(config, checkpoint_dir=CHECKPOINT)
model.cpu()



def coquiLocalTTS(input, audioInferencepath, lang, OUTPUTPATH):
      outputs = model.synthesize(
          input,
          config,
          speaker_wav=audioInferencepath,
          gpt_cond_len=3,
          language=lang,
      )
      torchaudio.save(OUTPUTPATH, torch.tensor(outputs["wav"]).unsqueeze(0), 24000)  
      return "success"

      


data = coquiLocalTTS(input,audioInferencepath ,lang, OUTPUTPATH)
sys.stdout.write(data)

