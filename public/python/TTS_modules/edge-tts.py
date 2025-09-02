import asyncio
import sys
import edge_tts
import os

text  = sys.argv[1] 
voice = sys.argv[2] 
speed = sys.argv[3]
output_file = sys.argv[4]

        
if "-" in speed: 
     
   rate = speed
else:   
     rate = "+" + speed
        
if (os.path.exists(output_file)):
        os.remove(output_file)           
        

                      
async def main(text, voice, rate, output_file):
   
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    await communicate.save(output_file)
    return f"Saved to {output_file}"
     
data = asyncio.run(main(text, voice, rate, output_file))
             
sys.stdout.write(data)  