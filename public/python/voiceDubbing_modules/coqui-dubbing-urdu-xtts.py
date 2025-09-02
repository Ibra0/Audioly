import torch
import torchaudio
from tqdm import tqdm
from underthesea import sent_tokenize
from TTS.tts.configs.xtts_config import XttsConfig
from TTS.tts.models.xtts import Xtts
import soundfile as sf
import sys
import whisper
from googletrans import Translator
import asyncio
                 

lang             =sys.argv[1]
voice            =sys.argv[2]
outputPath       =sys.argv[3]
audio            =sys.argv[4]
CONFIG_FILE_PATH =sys.argv[5]
VOCAB_FILE_PATH  =sys.argv[6]
MODEL_PATH       =sys.argv[7]
                 

device = "cuda:0" if torch.cuda.is_available() else "cpu"
xtts_checkpoint =      MODEL_PATH
xtts_config     =      CONFIG_FILE_PATH
xtts_vocab      =      VOCAB_FILE_PATH

config = XttsConfig()
config.load_json(xtts_config)
XTTS_MODEL = Xtts.init_from_config(config)
XTTS_MODEL.load_checkpoint(config, checkpoint_path=xtts_checkpoint, vocab_path=xtts_vocab, use_deepspeed=False)
XTTS_MODEL.to(device)            

async def translate_text(text, lang):
   async with Translator() as translator:
       result = await translator.translate(text, dest=lang)
   return result

def playSpeech(input,lang,voice,outputPath):    
            
            # Inference
            tts_text = input
            #speaker_audio_file = "resources/snoop-voice/combined-snoop-voices.wav"
            lang = lang
            
            gpt_cond_latent, speaker_embedding = XTTS_MODEL.get_conditioning_latents(
                audio_path=[voice],
                gpt_cond_len=XTTS_MODEL.config.gpt_cond_len,
                max_ref_length=XTTS_MODEL.config.max_ref_len,
                sound_norm_refs=XTTS_MODEL.config.sound_norm_refs,
            )
            
            tts_texts = [tts_text]
            wav_chunks = []
            for text in tqdm(tts_texts):
                wav_chunk = XTTS_MODEL.inference(
                    text=text,
                    language=lang,
                    gpt_cond_latent=gpt_cond_latent,
                    speaker_embedding=speaker_embedding,
                    temperature=0.1,
                    length_penalty=0.1,
                    repetition_penalty=10.0,
                    top_k=10,
                    top_p=0.3,
                )
                wav_chunks.append(torch.tensor(wav_chunk["wav"]))
            
            out_wav = torch.cat(wav_chunks, dim=0).unsqueeze(0).cpu()
            
            torchaudio.save(outputPath, out_wav, 24000) # save each audio file 
            return outputPath 
 
 
def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(audio)
   
   return segments["text"]

transcribed_text = transcribe(audio)
translated_text = asyncio.run(translate_text(transcribed_text, lang)).text            
data =playSpeech(translated_text,lang, voice,outputPath)
sys.stdout.write(data)