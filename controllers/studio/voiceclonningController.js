const catchAsync = require("../../utils/catchAsync");
const { spawn } = require("node:child_process");
const fsExtra = require("fs-extra");

exports.voiceCloningdeleteFiles = catchAsync(async (req, res, next) => {
  let dir = "public/audio/upload/";
  let voicecloning = "public/audio/voicecloning";

  await fsExtra.emptyDir(dir);
  await fsExtra.emptyDir(voicecloning);

  next();
});

exports.voiceCloning = catchAsync(async (req, res, next) => {
  async function generalVoiceCloningModelCall(model, reqBody, lang, speaker) {
    return new Promise((resolve, reject) => {
      let modelcall = "";
      if (model == "public/python/TTS_modules/coquiApiSpeak.py") {
        modelcall = spawn("python", [
          model,
          reqBody,
          lang,
          speaker,
          `public/audio/voicecloning/output.wav`,
        ]);
      }

      modelcall.stdout.on("data", (data) => {
        console.log("GeneralVoiceCloningModelCall data: " + data);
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

  if (req.body.Language == "" || req.body.Language == "English") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "en",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  } 
  else if (req.body.Language == "Arabic (Saudi Arabia)") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "ar",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Chinese (Simplified)") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "zh-cn",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Czech") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "cs",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Dutch") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "nl",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "French") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "fr",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "German") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "de",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Hindi") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "hi",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Hindi") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "hi",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Hungarian") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "hu",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Italian") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "it",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Japanese") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "ja",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Korean") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "ko",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Polish") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "pl",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Portuguese") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "pt",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Russian") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "ru",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Spanish") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "es",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
  else if (req.body.Language == "Turkish") {
    const result = await generalVoiceCloningModelCall(
      "public/python/TTS_modules/coquiApiSpeak.py",
      req.body.TextBox.replace(/(\r\n|\n|\r)/gm, ""),
      "tr",
      req.file.path.replace(/\.[^/.]+$/, ".wav")
    );
    res.status(201).send("Process finished successfully!");
  }
});
