import asyncio
import sys
import edge_tts
import os
import whisper


voice = sys.argv[1] 
speed = sys.argv[2]
output_file = sys.argv[3]
audio = sys.argv[4]
        


if "-" in speed: 
     
   rate = speed
else:   
     rate = "+" + speed
        
if (os.path.exists(output_file)):
        os.remove(output_file)           
        

            
def transcribe(audio):
   model = whisper.load_model("turbo")
   segments = model.transcribe(audio)
   
   return segments["text"]

async def main(transcribed_text, voice, rate, output_file):
   
    communicate = edge_tts.Communicate(transcribed_text, voice, rate=rate)
    await communicate.save(output_file)
    return f"Saved to {output_file}"


transcribed_text = transcribe(audio)

data = asyncio.run(main(transcribed_text, voice, rate, output_file))     
