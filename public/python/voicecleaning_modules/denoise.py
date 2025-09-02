import os
import sys

inputFile= sys.argv[1]
outFile= sys.argv[2]

denoisecommand = "arnndn=m='public/python/voicecleaning_modules/rnnoise-models/somnolent-hogwash-2018-09-01/sh.rnnn'" 
def denoise(inputFile, outFile):
          os.system(f'ffmpeg -y -i "{inputFile}" -af {denoisecommand} "{outFile}"')
          return outFile
          
def exit():
    sys.exit(0)         
          
data = denoise(inputFile, outFile)

sys.stdout.write(data)
exit()