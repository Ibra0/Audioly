import asyncio
import json
import csv
import re
import os
from pathlib import Path
from googletrans import Translator
import sys
inputLangs      = sys.argv[1]
languageCode           = sys.argv[2]
outputdirectory     = sys.argv[3]

print(inputLangs)
input_files_array = [f.strip() for f in inputLangs.split(",") if f.strip()]


print(f"Received files: {input_files_array}")
print(f"Target language: {languageCode}")
print(f"Output directory: {outputdirectory}")

async def translate_text(text, lang):
    async with Translator() as translator:
        result = await translator.translate(text, dest=lang)
        return result

class FileTranslator:
    def __init__(self):
        self.supported_formats = {'.srt', '.vtt', '.json', '.txt', '.tsv'}
    
    async def translate_file(self, input_path, output_path, target_lang):
        """Main method to translate files based on their extension"""
        input_path = Path(input_path)
        output_path = Path(output_path)
        
        if input_path.suffix.lower() not in self.supported_formats:
            raise ValueError(f"Unsupported file format: {input_path.suffix}")
        
        # Create output directory if it doesn't exist
        output_path.parent.mkdir(parents=True, exist_ok=True)
        
        if input_path.suffix.lower() == '.srt':
            await self._translate_srt(input_path, output_path, target_lang)
        elif input_path.suffix.lower() == '.vtt':
            await self._translate_vtt(input_path, output_path, target_lang)
        elif input_path.suffix.lower() == '.json':
            await self._translate_json(input_path, output_path, target_lang)
        elif input_path.suffix.lower() == '.txt':
            await self._translate_txt(input_path, output_path, target_lang)
        elif input_path.suffix.lower() == '.tsv':
            await self._translate_tsv(input_path, output_path, target_lang)
    
    async def _translate_srt(self, input_path, output_path, target_lang):
        """Translate SRT subtitle files"""
        with open(input_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Split into subtitle blocks
        blocks = re.split(r'\n\s*\n', content.strip())
        translated_blocks = []
        
        for block in blocks:
            if not block.strip():
                continue
                
            lines = block.strip().split('\n')
            if len(lines) >= 3:
                # Keep subtitle number and timing
                subtitle_num = lines[0]
                timing = lines[1]
                text_lines = lines[2:]
                
                # Translate subtitle text
                text_to_translate = '\n'.join(text_lines)
                if text_to_translate.strip():
                    translated_result = await translate_text(text_to_translate, target_lang)
                    translated_text = translated_result.text
                    
                    translated_block = f"{subtitle_num}\n{timing}\n{translated_text}"
                    translated_blocks.append(translated_block)
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write('\n\n'.join(translated_blocks))
    
    async def _translate_vtt(self, input_path, output_path, target_lang):
        """Translate VTT subtitle files"""
        with open(input_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        translated_lines = []
        i = 0
        
        while i < len(lines):
            line = lines[i].strip()
            
            # Keep WEBVTT header and metadata
            if line.startswith('WEBVTT') or line.startswith('NOTE') or '-->' in line or not line:
                translated_lines.append(lines[i])
                i += 1
                continue
            
            # Check if this is a cue identifier (optional)
            if i + 1 < len(lines) and '-->' in lines[i + 1]:
                translated_lines.append(lines[i])  # cue identifier
                translated_lines.append(lines[i + 1])  # timing
                i += 2
                
                # Collect subtitle text
                subtitle_text = []
                while i < len(lines) and lines[i].strip() and '-->' not in lines[i]:
                    subtitle_text.append(lines[i].strip())
                    i += 1
                
                if subtitle_text:
                    text_to_translate = '\n'.join(subtitle_text)
                    translated_result = await translate_text(text_to_translate, target_lang)
                    translated_lines.append(translated_result.text + '\n')
                
                translated_lines.append('\n')  # Empty line between cues
            else:
                # This might be subtitle text without identifier
                if '-->' not in line:
                    translated_result = await translate_text(line, target_lang)
                    translated_lines.append(translated_result.text + '\n')
                else:
                    translated_lines.append(lines[i])
                i += 1
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.writelines(translated_lines)
    
    async def _translate_json(self, input_path, output_path, target_lang):
        """Translate JSON files (translates string values recursively)"""
        with open(input_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        async def translate_recursive(obj):
            if isinstance(obj, dict):
                result = {}
                for key, value in obj.items():
                    result[key] = await translate_recursive(value)
                return result
            elif isinstance(obj, list):
                return [await translate_recursive(item) for item in obj]
            elif isinstance(obj, str) and obj.strip():
                translated_result = await translate_text(obj, target_lang)
                return translated_result.text
            else:
                return obj
        
        translated_data = await translate_recursive(data)
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(translated_data, f, ensure_ascii=False, indent=2)
    
    async def _translate_txt(self, input_path, output_path, target_lang):
        """Translate plain text files"""
        with open(input_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        if content.strip():
            translated_result = await translate_text(content, target_lang)
            translated_content = translated_result.text
        else:
            translated_content = content
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(translated_content)
    
    async def _translate_tsv(self, input_path, output_path, target_lang):
        """Translate TSV files (translates all text columns)"""
        translated_rows = []
        
        with open(input_path, 'r', encoding='utf-8') as f:
            reader = csv.reader(f, delimiter='\t')
            
            for row in reader:
                translated_row = []
                for cell in row:
                    if cell.strip():
                        try:
                            translated_result = await translate_text(cell, target_lang)
                            translated_row.append(translated_result.text)
                        except:
                            # If translation fails, keep original text
                            translated_row.append(cell)
                    else:
                        translated_row.append(cell)
                translated_rows.append(translated_row)
        
        with open(output_path, 'w', encoding='utf-8', newline='') as f:
            writer = csv.writer(f, delimiter='\t')
            writer.writerows(translated_rows)


# Batch translation function
async def translate_batch(file_paths, target_lang, output_dir=None):
    """Translate multiple files to the same target language"""
    translator = FileTranslator()
    
    for input_path in file_paths:
        input_path = Path(input_path)
        if not input_path.exists():
            print(f"⚠ File {input_path} not found, skipping...")
            continue
        
        # Generate output filename
        if output_dir:
            output_path = Path(output_dir) / f"{input_path.stem}_{target_lang}{input_path.suffix}"
        else:
            output_path = input_path.parent / f"{input_path.stem}_{target_lang}{input_path.suffix}"
        
        print(f"Translating {input_path} to {target_lang}...")
        try:
            await translator.translate_file(input_path, output_path, target_lang)
            print(f"✓ Successfully translated to {output_path}")
        except Exception as e:
            print(f"✗ Error translating {input_path}: {e}")
    return "success"    

         
   
def exit():
  sys.exit(0)
# Or translate specific files:
data = asyncio.run(translate_batch(input_files_array, languageCode, outputdirectory))
sys.stdout.write(data)
exit()
    
    
    
    
    
    