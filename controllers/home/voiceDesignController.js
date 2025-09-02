const catchAsync = require("../../utils/catchAsync");
const { spawn } = require("node:child_process");
const fsExtra = require("fs-extra");

async function voiceDesign(model, text, description, outputpath) {
  return new Promise((resolve, reject) => {
    const modelcall = spawn("public/python/parlerMultilingualEnv/bin/python", [
      model,
      text,
      description,
      outputpath,
    ]);

    modelcall.stdout.on("data", (data) => {
      console.log("EGTTSModelCall data: " + data);
    });
    modelcall.stderr.on("data", (data) => {
      console.error(`Python stderr: ${data}`);
    });

    modelcall.on("close", (code) => {
      if (code === 0) {
        resolve("Process completed successfully!");
      } else {
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    modelcall.on("error", (err) => {
      reject(new Error(`Failed to start Python process: ${err.message}`));
    });
  });
}

exports.voiceDesignPost = catchAsync(async (req, res, next) => {
  let outputFilePath = "audio/voiceDesign/output.wav";

  const result = await voiceDesign(
    "public/python/voiceDesign_modules/parlerTTS_voiceDesign.py",
    req.body.voiceDesignDescriptionBoxArea,
    req.body.voiceDesignTextBoxArea,
    "public/audio/voiceDesign/output.wav"
  );
  res.status(201).json({
    status: "success",
    data: {
      outputFilePath,
    },
  });
});
