//const overwriteFile = (inputFilePath) => {
//  const tempOutputPath = `${inputFilePath}.tmp.wav`; // Temporary file for conversion
//
//  ffmpeg(inputFilePath)
//    .toFormat("wav")
//    .on("start", (commandLine) => {
//      console.log("FFmpeg process started:", commandLine);
//    })
//    .on("progress", (progress) => {
//      console.log(`Processing: ${progress.percent}% done`);
//    })
//    .on("end", () => {
//      console.log("Conversion complete! Overwriting the input file...");
//
//      // Delete the original file and rename the temp file to overwrite it
//      fs.unlinkSync(inputFilePath); // Delete the original input file
//      fs.renameSync(tempOutputPath, inputFilePath); // Rename temp file to original file name
//
//      console.log(
//        `Input file overwritten with the converted file: ${inputFilePath}`
//      );
//    })
//    .on("error", (err) => {
//      console.error("Error during conversion:", err);
//      // Clean up temp file if conversion failed
//      if (fs.existsSync(tempOutputPath)) {
//        fs.unlinkSync(tempOutputPath);
//      }
//    })
//    .save(tempOutputPath); // Save to a temporary file first
//  ffmpeg(inputFilePath).ffprobe((err, data) => {
//    if (err) {
//      console.error("Error reading the audio file:", err);
//      return;
//    }
//
//    // Inspect streams
//    if (data.streams.length === 0) {
//      console.log("No streams found! The file might be empty or invalid.");
//    } else {
//      console.log("Audio streams detected! The file has data.");
//    }
//
//    // Optional: print detailed information about the file
//    console.log(JSON.stringify(data, null, 2));
//  });
//};
const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");

//function overwriteFile(inputFilePath) {
//  const tempOutputPath = `${inputFilePath}.tmp.wav`; // Temporary file for conversion
//
//  ffmpeg(inputFilePath)
//    .toFormat("wav")
//    .on("start", (commandLine) => {
//      console.log("FFmpeg process started:", commandLine);
//    })
//    .on("progress", (progress) => {
//      console.log(`Processing: ${progress.percent}% done`);
//    })
//    .on("end", () => {
//      console.log("Conversion complete! Overwriting the input file...");
//
//      // Delete the original file and rename the temp file to overwrite it
//      fs.unlinkSync(inputFilePath); // Delete the original input file
//      fs.renameSync(tempOutputPath, inputFilePath); // Rename temp file to original file name
//
//      console.log(
//        `Input file overwritten with the converted file: ${inputFilePath}`
//      );
//    })
//    .on("error", (err) => {
//      console.error("Error during conversion:", err);
//      // Clean up temp file if conversion failed
//      if (fs.existsSync(tempOutputPath)) {
//        fs.unlinkSync(tempOutputPath);
//      }
//    })
//    .save(tempOutputPath); // Save to a temporary file first
//  ffmpeg(inputFilePath).ffprobe((err, data) => {
//    if (err) {
//      console.error("Error reading the audio file:", err);
//      return;
//    }
//
//    // Inspect streams
//    if (data.streams.length === 0) {
//      console.log("No streams found! The file might be empty or invalid.");
//    } else {
//      console.log("Audio streams detected! The file has data.");
//    }
//
//    // Optional: print detailed information about the file
//    console.log(JSON.stringify(data, null, 2));
//  });
//}

const path = require("path");

function overwriteFile(inputFilePath) {
  // Extract original filename without extension and create WAV output path
  const originalName = path.parse(inputFilePath).name;
  const outputDir = path.dirname(inputFilePath);
  const finalWavPath = path.join(outputDir, `${originalName}.wav`);
  const tempOutputPath = `${finalWavPath}.tmp`; // Temporary file for conversion

  console.log(`Converting ${inputFilePath} to WAV format...`);
  console.log(`Final output will be: ${finalWavPath}`);

  ffmpeg(inputFilePath)
    .toFormat("wav")
    .audioCodec("pcm_s16le") // Standard PCM 16-bit encoding for WAV
    .audioChannels(2) // Stereo output
    .audioFrequency(44100) // Standard sample rate
    .on("start", (commandLine) => {
      console.log("FFmpeg process started:", commandLine);
    })
    .on("progress", (progress) => {
      console.log(
        `Processing: ${progress.percent ? Math.round(progress.percent) : 0}% done`
      );
    })  
    .on("end", () => {
      console.log("Conversion complete! Finalizing WAV file...");
        
      try {
        // Remove original file if it exists and is different from output
        if (fs.existsSync(inputFilePath) && inputFilePath !== finalWavPath) {
          fs.unlinkSync(inputFilePath);
          console.log(`Original file deleted: ${inputFilePath}`);
        }
        
        // Rename temp file to final WAV file
        fs.renameSync(tempOutputPath, finalWavPath);
        
        console.log(`✅ Successfully created WAV file: ${finalWavPath}`);
        
        // Verify the output file
        verifyWavFile(finalWavPath);
      } catch (error) {
        console.error("Error finalizing file:", error);
        // Clean up temp file if it exists
        if (fs.existsSync(tempOutputPath)) {
          fs.unlinkSync(tempOutputPath);
        }
      } 
    })  
    .on("error", (err) => {
      console.error("❌ Error during conversion:", err);
      // Clean up temp file if conversion failed
      if (fs.existsSync(tempOutputPath)) {
        fs.unlinkSync(tempOutputPath);
        console.log("Temporary file cleaned up");
      }
    })
    .save(tempOutputPath); // Save to a temporary file first
}

// Helper function to verify the WAV file was created successfully
function verifyWavFile(wavFilePath) {
  ffmpeg.ffprobe(wavFilePath, (err, data) => {
    if (err) {
      console.error("Error reading the WAV file:", err);
      return;
    }

    // Check if file has streams
    if (!data.streams || data.streams.length === 0) {
      console.log(
        "⚠️  No streams found! The WAV file might be empty or invalid."
      );
      return;
    }

    // Find audio stream
    const audioStream = data.streams.find(
      (stream) => stream.codec_type === "audio"
    );

    if (audioStream) {
      console.log("✅ WAV file verification successful!");
      console.log(`   Format: ${data.format.format_name}`);
      console.log(`   Codec: ${audioStream.codec_name}`);
      console.log(`   Sample Rate: ${audioStream.sample_rate} Hz`);
      console.log(`   Channels: ${audioStream.channels}`);
      console.log(
        `   Duration: ${audioStream.duration || data.format.duration} seconds`
      );
      console.log(
        `   Bit Rate: ${audioStream.bit_rate || data.format.bit_rate} bps`
      );
    } else {
      console.log("⚠️  No audio stream found in the WAV file!");
    }
  });
}

module.exports = overwriteFile;
