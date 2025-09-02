import sys
import whisper
from whisper.utils import get_writer



model = whisper.load_model("turbo")

audioFile =sys.argv[1]
output =sys.argv[2]

                       
def transcribeAudio(audioFile, output):                       
                       
    result = model.transcribe(audioFile)
    # Save as an SRT file
    srt_writer = get_writer("srt", output)
    srt_writer(result, audioFile)
    # Save as a TSV file
    tsv_writer = get_writer("tsv", output)
    tsv_writer(result, audioFile)
    
    # Save as a VTT file
    vtt_writer = get_writer("vtt", output)
    vtt_writer(result, audioFile)

    # Save as a JSON file
    json_writer = get_writer("json", output)
    json_writer(result, audioFile)
    # Save as a TXT file with hard line breaks
    txt_writer = get_writer("txt", output)
    txt_writer(result, audioFile)

    return result["text"]    
    
    
data =  transcribeAudio(audioFile, output)    
sys.stdout.write(data)     