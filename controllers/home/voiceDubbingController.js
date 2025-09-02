const getSpeaker = require("../../utils/speakers");
const catchAsync = require("../../utils/catchAsync");
const { spawn } = require("node:child_process");
const fsExtra = require("fs-extra");
const getDubbingLanguge = require("../../utils/voiceDubbingLanguages");

exports.voiceDubbingdeleteFiles = catchAsync(async (req, res, next) => {
  let dir = "public/audio/upload/";
  let voiceDubbingdir = "public/audio/voiceDubbing";

  await fsExtra.emptyDir(dir);
  await fsExtra.emptyDir(voiceDubbingdir);

  next();
});

exports.voiceDubbing = catchAsync(async (req, res, next) => {
  console.log("Language: " + req.body.Language);
  console.log("Flag: " + req.body.Flag);
  console.log("Speaker: " + req.body.Speaker);
  var langList = req.body.Language.split(",");
  console.log("Language List: " + langList);
  const referenceSpeaker = getSpeaker(req);
  const LanguageCode = getDubbingLanguge(req);
  console.log("LanguageCode: " + LanguageCode);
  console.log("refernceSpeaker: " + referenceSpeaker);
  console.log("speedRate: " + req.body.speedRate);
  console.log(
    "Filepath: " +
      "public/audio/upload/" +
      req.file.originalname.replace(/\.[^/.]+$/, ".wav")
  );

  if (!req.file.path) {
    console.log("null input");

    res.status(201).json({
      status: "Failed",
    });
  } else {
    async function voiceDubbing(model, lang, voice, speed, outputpath, audio) {
      return new Promise((resolve, reject) => {
        const modelcall = spawn("python", [
          model,
          lang,
          voice,
          speed,
          outputpath,
          audio,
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
    async function voiceDubbingParler(model, lang, voice, outputpath, audio) {
      return new Promise((resolve, reject) => {
        const modelcall = spawn("public/python/urduTTSenv/bin/python", [
          model,
          lang,
          voice,

          outputpath,
          audio,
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
    async function EGTTSvoiceDubbing(model, lang, voice, outputpath, audio) {
      return new Promise((resolve, reject) => {
        const modelcall = spawn("python", [
          model,
          lang,
          voice,
          outputpath,
          audio,
          "public/python/AIModels/EGTTS-V0.1/config.json",
          "public/python/AIModels/EGTTS-V0.1/vocab.json",
          "public/python/AIModels/EGTTS-V0.1/",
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

    async function UrduvoiceDubbing(model, lang, voice, outputpath, audio) {
      return new Promise((resolve, reject) => {
        const modelcall = spawn("public/python/urduTTSenv/bin/python", [
          model,
          lang,
          voice,
          outputpath,
          audio,
          "public/python/AIModels/XTTS-v2-Urdu-FT/config.json",
          "public/python/AIModels/XTTS-v2-Urdu-FT/vocab.json",
          "public/python/AIModels/XTTS-v2-Urdu-FT/model.pth",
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
    if (
      req.body.Language == "" ||
      req.body.Language == "English" ||
      req.body.Language == "English (UK)" ||
      req.body.Language == "English (Australia)" ||
      req.body.Language == "English (Canada)" ||
      req.body.Language == "English (Hong Kong)" ||
      req.body.Language == "English (India)" ||
      req.body.Language == "English (Ireland)" ||
      req.body.Language == "English (Kenya)" ||
      req.body.Language == "English (New Zealand)" ||
      req.body.Language == "English (Nigeria)" ||
      req.body.Language == "English (Philippines)" ||
      req.body.Language == "English (Singapore)" ||
      req.body.Language == "English (Tanzania)" ||
      req.body.Language == "English (South Africa)"
    ) {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        if (req.body.Flag == "fi-us") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
              LanguageCode,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-af_heart" ||
        req.body.Speaker == "K-af_alloy" ||
        req.body.Speaker == "K-af_aoede" ||
        req.body.Speaker == "K-af_bella" ||
        req.body.Speaker == "K-af_jessica" ||
        req.body.Speaker == "K-af_kore" ||
        req.body.Speaker == "K-af_nicole" ||
        req.body.Speaker == "K-af_nova" ||
        req.body.Speaker == "K-af_river" ||
        req.body.Speaker == "K-af_sarah" ||
        req.body.Speaker == "K-af_sky" ||
        req.body.Speaker == "K-am_adam" ||
        req.body.Speaker == "K-am_echo" ||
        req.body.Speaker == "K-am_eric" ||
        req.body.Speaker == "K-am_fenrir" ||
        req.body.Speaker == "K-am_liam" ||
        req.body.Speaker == "K-am_michael" ||
        req.body.Speaker == "K-am_onyx" ||
        req.body.Speaker == "K-am_puck" ||
        req.body.Speaker == "K-am_santa"
      ) {
        if (req.body.Flag == "fi-us") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-bf_alice" ||
        req.body.Speaker == "K-bf_emma" ||
        req.body.Speaker == "K-bf_isabella" ||
        req.body.Speaker == "K-bf_lily" ||
        req.body.Speaker == "K-bm_daniel" ||
        req.body.Speaker == "K-bm_fable" ||
        req.body.Speaker == "K-bm_george" ||
        req.body.Speaker == "K-bm_lewis"
      ) {
        if (req.body.Flag == "fi-gb") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Thoma" ||
        req.body.Speaker == "Mary" ||
        req.body.Speaker == "Swapna" ||
        req.body.Speaker == "Dinesh" ||
        req.body.Speaker == "Meera" ||
        req.body.Speaker == "Jatin" ||
        req.body.Speaker == "Aakash" ||
        req.body.Speaker == "Sneha" ||
        req.body.Speaker == "Kabir" ||
        req.body.Speaker == "Tisha" ||
        req.body.Speaker == "Chingkhei" ||
        req.body.Speaker == "Thoiba" ||
        req.body.Speaker == "Priya" ||
        req.body.Speaker == "Tarun" ||
        req.body.Speaker == "Gauri" ||
        req.body.Speaker == "Nisha" ||
        req.body.Speaker == "Raghav" ||
        req.body.Speaker == "Kavya" ||
        req.body.Speaker == "Ravi" ||
        req.body.Speaker == "Vikas" ||
        req.body.Speaker == "Riya"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbingParler(
              "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
              LanguageCode,
              referenceSpeaker,

              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );
            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (req.body.Speaker == "E-Neerja" || req.body.Speaker == "E-Prabhat") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "E-Ana" ||
        req.body.Speaker == "E-Aria" ||
        req.body.Speaker == "E-Christopher" ||
        req.body.Speaker == "E-Eric" ||
        req.body.Speaker == "E-Guy" ||
        req.body.Speaker == "E-Jenny" ||
        req.body.Speaker == "E-Michelle" ||
        req.body.Speaker == "E-Roger" ||
        req.body.Speaker == "E-Steffan" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-us") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );
            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Libby" ||
        req.body.Speaker == "E-Maisie" ||
        req.body.Speaker == "E-Ryan" ||
        req.body.Speaker == "E-Sonia" ||
        req.body.Speaker == "E-Thomas"
      ) {
        if (req.body.Flag == "fi-gb") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Liam" ||
        req.body.Speaker == "E-Clara"
      ) {
        if (req.body.Flag == "fi-ca") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-William" ||
        req.body.Speaker == "E-Natasha"
      ) {
        if (req.body.Flag == "fi-au") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Sam" ||
        req.body.Speaker == "E-Yan"
      ) {
        if (req.body.Flag == "fi-hk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Connor" ||
        req.body.Speaker == "E-Emily"
      ) {
        if (req.body.Flag == "fi-ie") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Asilia" ||
        req.body.Speaker == "E-Chilemba"
      ) {
        if (req.body.Flag == "fi-ke") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Mitchell" ||
        req.body.Speaker == "E-Molly"
      ) {
        if (req.body.Flag == "fi-nz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Abeo" ||
        req.body.Speaker == "E-Ezinne"
      ) {
        if (req.body.Flag == "fi-ng") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Rosa" ||
        req.body.Speaker == "E-James"
      ) {
        if (req.body.Flag == "fi-ph") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Wayne" ||
        req.body.Speaker == "E-Luna"
      ) {
        if (req.body.Flag == "fi-sg") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Elimu" ||
        req.body.Speaker == "E-Imani"
      ) {
        if (req.body.Flag == "fi-tz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Leah" ||
        req.body.Speaker == "E-Luke"
      ) {
        if (req.body.Flag == "fi-za") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Arabic (Egypt)") {
      if (
        req.body.Speaker == "E-Salma" ||
        req.body.Speaker == "E-Shakir" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-eg") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas" ||
        req.body.Speaker == "Haytham"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await EGTTSvoiceDubbing(
            "public/python/voiceDubbing_modules/voicechanger-dubbing-coqui-EG-tts.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Japanese") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-jf_alpha" ||
        req.body.Speaker == "K-jf_gongitsune" ||
        req.body.Speaker == "K-jf_nezumi" ||
        req.body.Speaker == "K-jf_tebukuro" ||
        req.body.Speaker == "K-jm_kumo"
      ) {
        if (req.body.Flag == "fi-jp") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Keita" ||
        req.body.Speaker == "E-Nanami" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-jp") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            public / python / voiceDubbing_modules / coquiApiSpeak - dubbing.py,
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-ef_dora" ||
        req.body.Speaker == "K-em_alex" ||
        req.body.Speaker == "K-em_santa"
      ) {
        if (req.body.Flag == "fi-es") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "French") {
      if (
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (req.body.Speaker == "default" || req.body.Speaker == "K-ff_siwis") {
        if (req.body.Flag == "fi-fr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Denise" ||
        req.body.Speaker == "E-Eloise" ||
        req.body.Speaker == "E-Henri" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-fr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Chinese (Simplified)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Xiaoxiao" ||
        req.body.Speaker == "E-Xiaoyi" ||
        req.body.Speaker == "E-Yunjian" ||
        req.body.Speaker == "E-Yunxi" ||
        req.body.Speaker == "E-Yunxia" ||
        req.body.Speaker == "E-Yunyang" ||
        req.body.Speaker == "E-liaoning-Xiaobei" ||
        req.body.Speaker == "E-shaanxi-Xiaoni" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-cn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Mandarin") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-zf_xiaobei" ||
        req.body.Speaker == "K-zf_xiaoni" ||
        req.body.Speaker == "K-zf_xiaoxiao" ||
        req.body.Speaker == "K-zf_xiaoyi" ||
        req.body.Speaker == "K-zm_yunjian" ||
        req.body.Speaker == "K-zm_yunxi" ||
        req.body.Speaker == "K-zm_yunxia" ||
        req.body.Speaker == "K-zm_yunyang"
      ) {
        if (req.body.Flag == "fi-cn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Chinese (Cantonese)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-HiuGaai" ||
        req.body.Speaker == "E-HiuMaan" ||
        req.body.Speaker == "E-WanLung" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Chinese (Taiwan)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-HsiaoChen" ||
        req.body.Speaker == "E-HsiaoYu" ||
        req.body.Speaker == "E-YunJhe" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tw") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Portuguese") {
      if (req.body.Flag == "fi-pt") {
        if (
          req.body.Speaker == "default" ||
          req.body.Speaker == "Musk" ||
          req.body.Speaker == "Snoop" ||
          req.body.Speaker == "DiCaprio" ||
          req.body.Speaker == "Obama" ||
          req.body.Speaker == "Vin Diesel" ||
          req.body.Speaker == "Adam" ||
          req.body.Speaker == "Alice" ||
          req.body.Speaker == "Antoni" ||
          req.body.Speaker == "Arnold" ||
          req.body.Speaker == "Bill" ||
          req.body.Speaker == "Brian" ||
          req.body.Speaker == "Charlie" ||
          req.body.Speaker == "Charlotte" ||
          req.body.Speaker == "Chris" ||
          req.body.Speaker == "Clyde" ||
          req.body.Speaker == "Daniel" ||
          req.body.Speaker == "Dave" ||
          req.body.Speaker == "Domi" ||
          req.body.Speaker == "Dorothy" ||
          req.body.Speaker == "Drew" ||
          req.body.Speaker == "Elli" ||
          req.body.Speaker == "Emily" ||
          req.body.Speaker == "Ethan_whisper" ||
          req.body.Speaker == "Fin" ||
          req.body.Speaker == "Freya" ||
          req.body.Speaker == "George" ||
          req.body.Speaker == "Gigi" ||
          req.body.Speaker == "Giovanni" ||
          req.body.Speaker == "Glinda" ||
          req.body.Speaker == "Grace" ||
          req.body.Speaker == "Harry" ||
          req.body.Speaker == "James" ||
          req.body.Speaker == "Jeremy" ||
          req.body.Speaker == "Jessie" ||
          req.body.Speaker == "Joseph" ||
          req.body.Speaker == "Josh" ||
          req.body.Speaker == "Liam" ||
          req.body.Speaker == "Lily" ||
          req.body.Speaker == "Matthew" ||
          req.body.Speaker == "Michael" ||
          req.body.Speaker == "Mimi" ||
          req.body.Speaker == "Nicole_whisper" ||
          req.body.Speaker == "Patrick" ||
          req.body.Speaker == "Paul" ||
          req.body.Speaker == "Rachel" ||
          req.body.Speaker == "Sam" ||
          req.body.Speaker == "Sarah" ||
          req.body.Speaker == "Serena" ||
          req.body.Speaker == "Thomas"
        ) {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
              LanguageCode,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-pf_dora" ||
        req.body.Speaker == "K-pm_alex" ||
        req.body.Speaker == "K-pm_santa"
      ) {
        if (req.body.Flag == "fi-br") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Duarte" ||
        req.body.Speaker == "E-Raquel" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pt") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Italian") {
      if (
        // req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-if_sara" ||
        req.body.Speaker == "K-im_nicola"
      ) {
        if (req.body.Flag == "fi-it") {
          const result = await voiceDubbingParler(
            "public/python/kokoroTTS-test.py",
            req.body.Flag,
            referenceSpeaker
          );
          res.status(201).send("Process finished successfully!");
        }
      }
      if (
        req.body.Speaker == "E-Isabella" ||
        req.body.Speaker == "E-Diego" ||
        req.body.Speaker == "E-Elsa" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-it") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Hindi") {
      if (
        // req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-hf_alpha" ||
        req.body.Speaker == "K-hf_beta" ||
        req.body.Speaker == "K-hm_omega" ||
        req.body.Speaker == "K-hm_psi"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "Rohit" ||
        req.body.Speaker == "Divya" ||
        req.body.Speaker == "Aman" ||
        req.body.Speaker == "Rani"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbingParler(
              "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
              LanguageCode,
              referenceSpeaker,

              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );
            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Madhur" ||
        req.body.Speaker == "E-Swara" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "German") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Amala" ||
        req.body.Speaker == "E-Conrad" ||
        req.body.Speaker == "E-Katja" ||
        req.body.Speaker == "E-Killian" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-de") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Polish") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Marek" ||
        req.body.Speaker == "E-Zofia" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pl") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Turkish") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Ahmet" ||
        req.body.Speaker == "E-Emel" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Russian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Dmitry" ||
        req.body.Speaker == "E-Svetlana" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ru") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Dutch") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Colette" ||
        req.body.Speaker == "E-Fenna" ||
        req.body.Speaker == "E-Maarten" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-nl") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Czech") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        if (req.body.Flag == "fi-cz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
              LanguageCode,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Antonin" ||
        req.body.Speaker == "E-Vlasta" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-cz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Hungarian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "E-Noemi" ||
        req.body.Speaker == "E-Tamas" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hu") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Korean") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
            LanguageCode,
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-InJoon" ||
        req.body.Speaker == "E-SunHi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (
      req.body.Language == "Arabic (Saudi Arabia)" ||
      req.body.Language == "Arabic (Bahrain)" ||
      req.body.Language == "Arabic (Algeria)" ||
      req.body.Language == "Arabic (Iraq)" ||
      req.body.Language == "Arabic (Jordan)" ||
      req.body.Language == "Arabic (Kuwait)" ||
      req.body.Language == "Arabic (Lebanon)" ||
      req.body.Language == "Arabic (Libya)" ||
      req.body.Language == "Arabic (Morocco)" ||
      req.body.Language == "Arabic (Oman)" ||
      req.body.Language == "Arabic (Qatar)" ||
      req.body.Language == "Arabic (Syria)" ||
      req.body.Language == "Arabic (Tunisia)" ||
      req.body.Language == "Arabic (UAE)" ||
      req.body.Language == "Arabic (Yemen)"
    ) {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        if (req.body.Flag == "fi-sa") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/coquiApiSpeak-dubbing.py",
              LanguageCode,
              referenceSpeaker,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (req.body.Speaker == "E-Hamed" || req.body.Speaker == "E-Zariyah") {
        if (req.body.Flag == "fi-sa") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Fatima" ||
        req.body.Speaker == "E-Hamdan" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ae") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Ali" ||
        req.body.Speaker == "E-Laila" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-bh") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Amina" ||
        req.body.Speaker == "E-Ismael" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-dz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Bassel" ||
        req.body.Speaker == "E-Rana" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-iq") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Sana" ||
        req.body.Speaker == "E-Taim" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-jo") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Fahed" ||
        req.body.Speaker == "E-Noura"
      ) {
        if (req.body.Flag == "fi-kw") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Layla" ||
        req.body.Speaker == "E-Rami" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-lb") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Iman" ||
        req.body.Speaker == "E-Omar" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ly") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Jamal" ||
        req.body.Speaker == "E-Mouna" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ma") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Abdullah" ||
        req.body.Speaker == "E-Aysha" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-om") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Amal" ||
        req.body.Speaker == "E-Moaz" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-qa") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Amany" ||
        req.body.Speaker == "E-Laith" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sy") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Hedi" ||
        req.body.Speaker == "E-Reem" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-tn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
      if (
        req.body.Speaker == "E-Maryam" ||
        req.body.Speaker == "E-Saleh" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ye") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Urdu (Pakistan)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Musk" ||
        req.body.Speaker == "Snoop" ||
        req.body.Speaker == "DiCaprio" ||
        req.body.Speaker == "Obama" ||
        req.body.Speaker == "Vin Diesel" ||
        req.body.Speaker == "Adam" ||
        req.body.Speaker == "Alice" ||
        req.body.Speaker == "Antoni" ||
        req.body.Speaker == "Arnold" ||
        req.body.Speaker == "Bill" ||
        req.body.Speaker == "Brian" ||
        req.body.Speaker == "Charlie" ||
        req.body.Speaker == "Charlotte" ||
        req.body.Speaker == "Chris" ||
        req.body.Speaker == "Clyde" ||
        req.body.Speaker == "Daniel" ||
        req.body.Speaker == "Dave" ||
        req.body.Speaker == "Domi" ||
        req.body.Speaker == "Dorothy" ||
        req.body.Speaker == "Drew" ||
        req.body.Speaker == "Elli" ||
        req.body.Speaker == "Emily" ||
        req.body.Speaker == "Ethan_whisper" ||
        req.body.Speaker == "Fin" ||
        req.body.Speaker == "Freya" ||
        req.body.Speaker == "George" ||
        req.body.Speaker == "Gigi" ||
        req.body.Speaker == "Giovanni" ||
        req.body.Speaker == "Glinda" ||
        req.body.Speaker == "Grace" ||
        req.body.Speaker == "Harry" ||
        req.body.Speaker == "James" ||
        req.body.Speaker == "Jeremy" ||
        req.body.Speaker == "Jessie" ||
        req.body.Speaker == "Joseph" ||
        req.body.Speaker == "Josh" ||
        req.body.Speaker == "Liam" ||
        req.body.Speaker == "Lily" ||
        req.body.Speaker == "Matthew" ||
        req.body.Speaker == "Michael" ||
        req.body.Speaker == "Mimi" ||
        req.body.Speaker == "Nicole_whisper" ||
        req.body.Speaker == "Patrick" ||
        req.body.Speaker == "Paul" ||
        req.body.Speaker == "Rachel" ||
        req.body.Speaker == "Sam" ||
        req.body.Speaker == "Sarah" ||
        req.body.Speaker == "Serena" ||
        req.body.Speaker == "Thomas"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await UrduvoiceDubbing(
            "public/python/voiceDubbing_modules/coqui-dubbing-urdu-xtts.py",
            "ur",
            referenceSpeaker,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "Rohit" ||
        req.body.Speaker == "Divya" ||
        req.body.Speaker == "Aman" ||
        req.body.Speaker == "Rani"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Asad" ||
        req.body.Speaker == "E-Uzma" ||
        //req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-pk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Assamese (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Amit" ||
        req.body.Speaker == "Sita" ||
        req.body.Speaker == "Poonam" ||
        req.body.Speaker == "Rakesh"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Bengali (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Arjun" ||
        req.body.Speaker == "Aditi" ||
        req.body.Speaker == "Tapan" ||
        req.body.Speaker == "Rashmi" ||
        req.body.Speaker == "Arnav" ||
        req.body.Speaker == "Riya"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Tanishaa" ||
        req.body.Speaker == "E-Bashkar" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Bodo (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Bikram" ||
        req.body.Speaker == "Maya" ||
        req.body.Speaker == "Kalpana"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Chhattisgarhi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Bhanu" ||
        req.body.Speaker == "Champa"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Dogri (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Karan") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Gujarati (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Yash" ||
        req.body.Speaker == "Neha"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (req.body.Speaker == "E-Dhwani" || req.body.Speaker == "E-Niranjan") {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Kannada (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Suresh" ||
        req.body.Speaker == "Anu" ||
        req.body.Speaker == "Chetan" ||
        req.body.Speaker == "Vidya"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }

      if (
        req.body.Speaker == "E-Gagan" ||
        req.body.Speaker == "E-Sapna" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Kashmiri (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Anjali" ||
        req.body.Speaker == "Harish" ||
        req.body.Speaker == "Sanjay" ||
        req.body.Speaker == "Divya"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Malayalam (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Anjali" ||
        req.body.Speaker == "Anju" ||
        req.body.Speaker == "Harish"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Manipuri (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Laishram" ||
        req.body.Speaker == "Ranjit"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Marathi") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Sanjay" ||
        req.body.Speaker == "Sunita" ||
        req.body.Speaker == "Nikhil" ||
        req.body.Speaker == "Radha" ||
        req.body.Speaker == "Varun" ||
        req.body.Speaker == "Isha"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Nepali (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Amrita") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Odia") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Manas" ||
        req.body.Speaker == "Debjani"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Punjabi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Divjot" ||
        req.body.Speaker == "Gurpreet"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Sanskrit (India)") {
      if (req.body.Speaker == "default" || req.body.Speaker == "Aryan") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Sindhi (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Amit" ||
        req.body.Speaker == "Sita" ||
        req.body.Speaker == "Arjun" ||
        req.body.Speaker == "Aditi"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    } else if (req.body.Language == "Tamil") {
      if (
        //req.body.Speaker == "default" ||
        req.body.Speaker == "Kavitha" ||
        req.body.Speaker == "Jaya"
      ) {
        const result = await voiceDubbing(
          "public/python/parler-tts.py",
          //req.body.TTSBoxArea.replace(/(\r\n|\n|\r)/gm, ""),
          referenceSpeaker
        );
        res.status(201).send("Process finished successfully!");
      }

      if (
        req.body.Speaker == "E-Pallavi" ||
        req.body.Speaker == "E-Valluvar" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          console.log("original filename", outputFilePath);
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Kumar" ||
        req.body.Speaker == "E-Saranya" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-lk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Kani" ||
        req.body.Speaker == "E-Surya" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-my") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Anbu" ||
        req.body.Speaker == "E-Venba" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sg") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Telugu (India)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Prakash" ||
        req.body.Speaker == "Lalitha" ||
        req.body.Speaker == "Kiran"
      ) {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbingParler(
            "public/python/voiceDubbing_modules/parler-dubbing-tts.py",
            LanguageCode,
            referenceSpeaker,

            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );
          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
      if (
        req.body.Speaker == "E-Mohan" ||
        req.body.Speaker == "E-Shruti" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Afrikaans") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Adri" ||
        req.body.Speaker == "E-Willem" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-za") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Amharic") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "Prakash" ||
        req.body.Speaker == "Lalitha" ||
        req.body.Speaker == "Kiran" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-et") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Albanian") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Anila" ||
        req.body.Speaker == "E-Ilir" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-al") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Bengali (Bangladesh)") {
      if (
        req.body.Speaker == "E-Nabanita" ||
        req.body.Speaker == "E-Pradeep" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bd") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Azerbaijani") {
      if (
        req.body.Speaker == "E-Babek" ||
        req.body.Speaker == "E-Banu" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-az") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Bosnian") {
      if (
        req.body.Speaker == "E-Goran" ||
        req.body.Speaker == "E-Vesna" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ba") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Bulgarian") {
      if (
        req.body.Speaker == "E-Borislav" ||
        req.body.Speaker == "E-Kalina" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bg") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Burmese (Myanmar)") {
      if (
        req.body.Speaker == "E-Thiha" ||
        req.body.Speaker == "E-Nilar" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-mm") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Catalan") {
      if (
        req.body.Speaker == "E-Enric" ||
        req.body.Speaker == "E-Joana" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-es-ct") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Zulu") {
      if (
        req.body.Speaker == "E-Thando" ||
        req.body.Speaker == "E-Themba" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-za") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Welsh") {
      if (
        req.body.Speaker == "E-Aled" ||
        req.body.Speaker == "E-Nia" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-gb-wls") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Danish") {
      if (
        req.body.Speaker == "E-Christel" ||
        req.body.Speaker == "E-Jeppe" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-dk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "German (Austria)") {
      if (
        req.body.Speaker == "E-Ingrid" ||
        req.body.Speaker == "E-Jonas" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-at") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "German (Switzerland)") {
      if (
        req.body.Speaker == "E-Leni" ||
        req.body.Speaker == "E-Jan" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ch") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Greek") {
      if (
        req.body.Speaker == "E-Athina" ||
        req.body.Speaker == "E-Nestoras" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-gr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Dutch (Belgium)") {
      if (
        req.body.Speaker == "E-Arnaud" ||
        req.body.Speaker == "E-Dena" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-be") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "French (Canada)") {
      if (
        req.body.Speaker == "E-Antoine" ||
        req.body.Speaker == "E-Jean" ||
        req.body.Speaker == "E-Sylvie" ||
        req.body.Speaker == "E-Thierry" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ca") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "French (Switzerland)") {
      if (
        req.body.Speaker == "E-Ariane" ||
        req.body.Speaker == "E-Fabrice" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ch") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "French (Belgium)") {
      if (
        req.body.Speaker == "E-Gerard" ||
        req.body.Speaker == "E-Charline" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-be") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Croatian") {
      if (
        req.body.Speaker == "E-Gabrijela" ||
        req.body.Speaker == "E-Srecko" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-hr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Argentina)") {
      if (
        req.body.Speaker == "E-Elena" ||
        req.body.Speaker == "E-Tomas" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ar") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Bolivia)") {
      if (
        req.body.Speaker == "E-Marcelo" ||
        req.body.Speaker == "E-Sofia" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-bo") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Chile)") {
      if (
        req.body.Speaker == "E-Catalina" ||
        req.body.Speaker == "E-Lorenzo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cl") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Colombia)") {
      if (
        req.body.Speaker == "E-Gonzalo" ||
        req.body.Speaker == "E-Salome" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-co") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Costa Rica)") {
      if (
        req.body.Speaker == "E-Juan" ||
        req.body.Speaker == "E-Maria" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Chile)") {
      if (
        req.body.Speaker == "E-Catalina" ||
        req.body.Speaker == "E-Lorenzo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cl") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Colombia)") {
      if (
        req.body.Speaker == "E-Gonzalo" ||
        req.body.Speaker == "E-Salome" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-co") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Costa Rica)") {
      if (
        req.body.Speaker == "E-Juan" ||
        req.body.Speaker == "E-Maria" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Cuba)") {
      if (
        req.body.Speaker == "E-Belkys" ||
        req.body.Speaker == "E-Manuel" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-cu") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Dominican Republic)") {
      if (
        req.body.Speaker == "E-Emilio" ||
        req.body.Speaker == "E-Ramona" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-do") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Ecuador)") {
      if (
        req.body.Speaker == "E-Andrea" ||
        req.body.Speaker == "E-Luis" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ec") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Equatorial Guinea)") {
      if (
        req.body.Speaker == "E-Javier" ||
        req.body.Speaker == "E-Teresa" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-gq") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Guatemala)") {
      if (
        req.body.Speaker == "E-Andres" ||
        req.body.Speaker == "E-Marta" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-gt") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Honduras)") {
      if (
        req.body.Speaker == "E-Carlos" ||
        req.body.Speaker == "E-Karla" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-hn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Mexico)") {
      if (
        req.body.Speaker == "E-Dalia" ||
        req.body.Speaker == "E-Jorge" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mx") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Nicaragua)") {
      if (
        req.body.Speaker == "E-Federico" ||
        req.body.Speaker == "E-Yolanda" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ni") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Panama)") {
      if (
        req.body.Speaker == "E-Margarita" ||
        req.body.Speaker == "E-Roberto" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pa") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Peru)") {
      if (
        req.body.Speaker == "E-Alex" ||
        req.body.Speaker == "E-Camila" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pe") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Puerto Rico)") {
      if (
        req.body.Speaker == "E-Karina" ||
        req.body.Speaker == "E-Victor" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-pr") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Paraguay)") {
      if (
        req.body.Speaker == "E-Mario" ||
        req.body.Speaker == "E-Tania" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-py") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (El Salvador)") {
      if (
        req.body.Speaker == "E-Lorena" ||
        req.body.Speaker == "E-Rodrigo" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sv") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (US)") {
      if (
        req.body.Speaker == "E-Alonso" ||
        req.body.Speaker == "E-Paloma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-us") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Uruguay)") {
      if (
        req.body.Speaker == "E-Mateo" ||
        req.body.Speaker == "E-Valentina" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-uy") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Spanish (Venezuela)") {
      if (
        req.body.Speaker == "E-Paola" ||
        req.body.Speaker == "E-Sebastian" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-ve") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Estonian") {
      if (
        req.body.Speaker == "E-Anu" ||
        req.body.Speaker == "E-Kert" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ee") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Persian") {
      if (
        req.body.Speaker == "E-Dilara" ||
        req.body.Speaker == "E-Farid" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ir") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Finnish") {
      if (
        req.body.Speaker == "E-Harri" ||
        req.body.Speaker == "E-Noora" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-fi") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Filipino") {
      if (
        req.body.Speaker == "E-Angelo" ||
        req.body.Speaker == "E-Blessica" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ph") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Galician (Spain)") {
      if (
        req.body.Speaker == "E-Roi" ||
        req.body.Speaker == "E-Sabela" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-es") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Hebrew (US)") {
      if (
        req.body.Speaker == "E-Avri" ||
        req.body.Speaker == "E-Hila" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-us") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Indonesian") {
      if (
        req.body.Speaker == "E-Ardi" ||
        req.body.Speaker == "E-Gadis" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-id") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Icelandic") {
      if (
        req.body.Speaker == "E-Gudrun" ||
        req.body.Speaker == "E-Gunnar" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-is") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Javanese") {
      if (
        req.body.Speaker == "E-Dimas" ||
        req.body.Speaker == "E-Siti" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-id") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Vietnamese") {
      if (
        req.body.Speaker == "E-HoaiMy" ||
        req.body.Speaker == "E-NamMinh" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-vn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Georgian") {
      if (
        req.body.Speaker == "E-Aigul" ||
        req.body.Speaker == "E-Daulet" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ge") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Kazakh (Kazakhstan)") {
      if (
        req.body.Speaker == "E-Aigul" ||
        req.body.Speaker == "E-Daulet" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Khmer (Cambodia)") {
      if (
        req.body.Speaker == "E-Piseth" ||
        req.body.Speaker == "E-Sreymom" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-kh") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }

    //else if (req.body.Language == "Swahili (Kenya)") {
    if (
      req.body.Speaker == "E-Rafiki" ||
      req.body.Speaker == "E-Zuri" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ke") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}

    //else if (req.body.Language == "Thai (Thailand)") {
    if (
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Niwat" ||
      req.body.Speaker == "E-Premwadee" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-th") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}
    //else if (req.body.Language == "Ukrainian") {
    if (
      req.body.Speaker == "E-Ostap" ||
      req.body.Speaker == "E-Polina" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ua") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}
    else if (req.body.Language == "Urdu (India)") {
      if (
        req.body.Speaker == "E-Gul" ||
        req.body.Speaker == "E-Salman" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-in") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }

    //else if (req.body.Language == "Uzbek") {
    if (
      req.body.Speaker == "E-Madina" ||
      req.body.Speaker == "E-Sardor" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-uz") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}
    else if (req.body.Language == "Irish") {
      if (
        req.body.Speaker == "E-Colm" ||
        req.body.Speaker == "E-Orla" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-ie") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    } else if (req.body.Language == "Swahili (Tanzania)") {
      if (
        req.body.Speaker == "E-Daudi" ||
        req.body.Speaker == "E-Rehema" ||
        req.body.Speaker == "default" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-tz") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    //else if (req.body.Language == "Romanian") {
    if (
      req.body.Speaker == "E-Alina" ||
      req.body.Speaker == "E-Emil" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-ro") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}
    //else if (req.body.Language == "Pashto (Afghanistan)") {
    if (
      req.body.Speaker == "E-GulNawaz" ||
      req.body.Speaker == "E-Latifa" ||
      req.body.Speaker == "default" ||
      req.body.Speaker == "E-Andrew" ||
      req.body.Speaker == "E-Florian" ||
      req.body.Speaker == "E-Seraphina" ||
      req.body.Speaker == "E-Remy" ||
      req.body.Speaker == "E-Vivienne" ||
      req.body.Speaker == "E-Giuseppe" ||
      req.body.Speaker == "E-Hyunsu" ||
      req.body.Speaker == "E-Thalita" ||
      req.body.Speaker == "E-Brian" ||
      req.body.Speaker == "E-Ava" ||
      req.body.Speaker == "E-Emma"
    ) {
      if (req.body.Flag == "fi-af") {
        let outputFilePath =
          "audio/voiceDubbing/output-" +
          req.file.originalname.replace(/\.[^/.]+$/, ".wav");
        if (req.file) {
          await voiceDubbing(
            "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
            LanguageCode,
            referenceSpeaker,
            req.body.speedRate,
            "public/audio/voiceDubbing/output-" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            "public/audio/upload/" +
              req.file.originalname.replace(/\.[^/.]+$/, ".wav")
          );

          res.status(201).json({
            status: "success",
            data: {
              outputFilePath,
            },
          });
        } else {
          res.status(400).send("No file uploaded.");
        }
      }
    }
    //}
    //else
    if (req.body.Language == "Portuguese (Brazil)") {
      if (
        req.body.Speaker == "default" ||
        req.body.Speaker == "K-pf_dora" ||
        req.body.Speaker == "K-pm_alex" ||
        req.body.Speaker == "K-pm_santa"
      ) {
        if (req.body.Flag == "fi-br") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            const modelcall = await spawn("python", [
              "public/python/voiceDubbing_modules/voiceDubbing-kokoro.py",
              LanguageCode,
              req.body.Flag,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            ]);
            modelcall.stdout.on("data", (data) => {
              data = data.toString();
              res.status(201).json({
                status: "success",
                data: {
                  outputFilePath,
                },
              });
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }

      if (
        req.body.Speaker == "E-Antonio" ||
        req.body.Speaker == "E-Francisca" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma"
      ) {
        if (req.body.Flag == "fi-br") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Sinhala (Sri Lanka)") {
      if (
        req.body.Speaker == "E-Sameera" ||
        req.body.Speaker == "E-Thilini" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-lk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            const modelcall = await spawn("python", [
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
            ]);
            modelcall.stdout.on("data", (data) => {
              data = data.toString();
              res.status(201).json({
                status: "success",
                data: {
                  outputFilePath,
                },
              });
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Somali") {
      if (
        req.body.Speaker == "E-Muuse" ||
        req.body.Speaker == "E-Ubax" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-so") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Slovak") {
      if (
        req.body.Speaker == "E-Lukas" ||
        req.body.Speaker == "E-Viktoria" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-sk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Slovenian") {
      if (
        req.body.Speaker == "E-Lukas" ||
        req.body.Speaker == "E-Viktoria" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-si") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Serbian") {
      if (
        req.body.Speaker == "E-Nicholas" ||
        req.body.Speaker == "E-Sophie" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-rs") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Swedish") {
      if (
        req.body.Speaker == "E-Sofie" ||
        req.body.Speaker == "E-Mattias" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-se") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Lao") {
      if (
        req.body.Speaker == "E-Keomany" ||
        req.body.Speaker == "E-Chanthavong" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-la") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Macedonian") {
      if (
        req.body.Speaker == "E-Marija" ||
        req.body.Speaker == "E-Aleksandar" ||
        req.body.Speaker == "E-Hillevi" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mk") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Mongolian") {
      if (
        req.body.Speaker == "E-Yesui" ||
        req.body.Speaker == "E-Bataa" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-mn") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
    if (req.body.Language == "Norwegian") {
      if (
        req.body.Speaker == "E-Pernille" ||
        req.body.Speaker == "E-Finn" ||
        req.body.Speaker == "E-Iselin" ||
        req.body.Speaker == "E-Andrew" ||
        req.body.Speaker == "E-Florian" ||
        req.body.Speaker == "E-Seraphina" ||
        req.body.Speaker == "E-Remy" ||
        req.body.Speaker == "E-Vivienne" ||
        req.body.Speaker == "E-Giuseppe" ||
        req.body.Speaker == "E-Hyunsu" ||
        req.body.Speaker == "E-Thalita" ||
        req.body.Speaker == "E-Brian" ||
        req.body.Speaker == "E-Ava" ||
        req.body.Speaker == "E-Emma" ||
        req.body.Speaker == "default"
      ) {
        if (req.body.Flag == "fi-no") {
          let outputFilePath =
            "audio/voiceDubbing/output-" +
            req.file.originalname.replace(/\.[^/.]+$/, ".wav");
          if (req.file) {
            await voiceDubbing(
              "public/python/voiceDubbing_modules/voiceDubbing-edge-tts.py",
              LanguageCode,
              referenceSpeaker,
              req.body.speedRate,
              "public/audio/voiceDubbing/output-" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav"),
              "public/audio/upload/" +
                req.file.originalname.replace(/\.[^/.]+$/, ".wav")
            );

            res.status(201).json({
              status: "success",
              data: {
                outputFilePath,
              },
            });
          } else {
            res.status(400).send("No file uploaded.");
          }
        }
      }
    }
  }
});
