const getLanguage = require("../../utils/languages");
const VTgetLanguage = require("../../utils/VTLanguges");
const overwriteFile = require("../../utils/convertToWav");
const catchAsync = require("../../utils/catchAsync");
const translatefiles = require("../../utils/translate-Files");
const denoise = require("../../utils/VC-denoise");
const { spawn } = require("node:child_process");
const multer = require("multer");
const fsExtra = require("fs-extra");
const translatte = require("translatte");
const fs = require("fs");

exports.getHomePage = catchAsync(async (req, res, next) => {
  res.status(200).render("homepage", {
    title: "Home Page",
  });
});

exports.getLoginPage = catchAsync(async (req, res, next) => {
  res.status(200).render("login", {
    title: "Login Page",
  });
});
exports.getForgotPasswordPage = catchAsync(async (req, res, next) => {
  res.status(200).render("forgotPassword", {
    title: "forgotpassword Page",
  });
});
exports.getSignupPage = catchAsync(async (req, res, next) => {
  res.status(200).render("signup", {
    title: "Signup Page",
  });
});

const storage = multer.diskStorage({
  filename: function (req, file, cb) {
    console.log("filename");
    console.log(file);
    const timeRegex = /\d{4}-\d{2}-\d{2}_\d{2}-\d{2}/g;
    let filename = "";
    if (timeRegex.test(file.originalname)) {
      filename = file.originalname.replace(timeRegex, "");
    }
   
    filename = file.originalname.replace(/\s+/g, "").replace(/#/g, "");

    if (file.fieldname === "video") {
      filename = "video.mp4";
    }
    // else if (file.fieldname === "audio") {
    //  filename = "audio.wav";
    // }

    console.log(filename);
    cb(null, filename);
  },
  destination: function (req, file, cb) {
    console.log("storage");
    console.log("storage", file);

    if (file.fieldname == "video") {
      cb(null, "public/video/upload");
    } else if (file.fieldname == "audio") {
      cb(null, "public/audio/upload");
    }
  },
});

const upload = multer({ storage });

exports.STTdeleteFiles = catchAsync(async (req, res, next) => {
  let dir = "public/audio/upload/";
  let Subtitlesdir = "public/audio/STT/text/";

  await fsExtra.emptyDir(dir);
  await fsExtra.emptyDir(Subtitlesdir);

  next();
});

exports.VCdeleteFiles = catchAsync(async (req, res, next) => {
  let denoiseDir = "public/audio/denoisedAudio";
  let uploadDir = "public/audio/upload/";
  await fsExtra.emptyDir(denoiseDir);
  await fsExtra.emptyDir(uploadDir);

  next();
});

exports.VoiceIsolatorDeleteFiles = catchAsync(async (req, res, next) => {
  let denoiseDir = "public/audio/denoisedAudio";
  let uploadDir = "public/audio/upload/";
  await fsExtra.emptyDir(denoiseDir);
  await fsExtra.emptyDir(uploadDir);
});

exports.STTtranslationDeleteFiles = catchAsync(async (req, res, next) => {
  let translated_subsdir = "public/audio/STT/translated_subs";

  await fsExtra.emptyDir(translated_subsdir);

  next();
});

exports.deleteVideoFiles = catchAsync(async (req, res, next) => {
  let audioDir = "public/video/audio/";
  let textDir = "public/video/Text/";
  let translatedDir = "public/video/translated-video/";
  let uploadDir = "public/video/upload/";
  let tempDir = "public/video/temp/";

  await fsExtra.emptyDir(audioDir);
  await fsExtra.emptyDir(textDir);
  await fsExtra.emptyDir(translatedDir);
  await fsExtra.emptyDir(uploadDir);
  await fsExtra.emptyDir(tempDir);

  next();
});

exports.uploadAudio = upload.single("audio");
exports.uploadVideo = upload.single("video");

exports.convertWebmToWav = catchAsync(async (req, res, next) => {
  overwriteFile(req.file.path);
  next();
});

exports.postUploadAudio = catchAsync(async (req, res, next) => {
  const audiopath =
    "audio/upload/" +
    req.file.originalname.replace(/\.[^/.]+$/, ".wav").replace(/\s+/g, "").replace(/#/g, "");
  console.log("audiopath", audiopath);
  //const audiopath = "audio/upload/audio.wav";
  console.log("filepath", audiopath);
  if (req.file) {
    const modelcall = await spawn("python", [
      "public/python/STT_modules/whisper_STT.py",
      "public/audio/upload/" +
        req.file.originalname.replace(/\.[^/.]+$/, ".wav").replace(/\s+/g, "").replace(/#/g, ""),
      //"public/audio/upload/audio.wav",

      "public/audio/STT/text",
    ]);
    modelcall.stdout.on("data", (data) => {
      data = data.toString();
      res.status(201).json({
        status: "success",
        data: {
          data,
          audiopath,
        },
      });
    });
  } else {
    res.status(400).send("No file uploaded.");
  }
});

exports.postUploadVideo = catchAsync(async (req, res, next) => {
  //const videopath =
  //  "video/translated-video/output-" + req.file.originalname.replace(/ +/g, "");
  const videopath = "video/translated-video/output-video.mp4";
  console.log(req.body.subType);
  var sub = "";
  if (req.body.subType === "Soft") {
    sub = "True";
  } else if (req.body.subType === "Hard") {
    sub = "False";
  }
  console.log([req.body.Language]);
  var langList = req.body.Language.split(",");
  const LanguageCode = VTgetLanguage(langList);
  var code = "";
  for (let i = 0; i < LanguageCode.length; i++) {
    code += LanguageCode[i];
    code += " ";
  }

  if (req.file) {
    const modelcall = await spawn("python", [
      "public/python/VTadd-subtitle.py",
      req.file.path,
      [code],
      sub,
      "public/video/audio",
      "public/video/Text",
      "public/video/temp",
      "public/video/translated-video/",
    ]);
    modelcall.stdout.on("data", (data) => {
      data = data.toString();
      console.log(data);
      res.status(201).json({
        status: "success",
        data: {
          data,
          videopath,
        },
      });
    });
  } else {
    res.status(400).send("No file uploaded.");
  }
});

exports.postVCUploadAudio = catchAsync(async (req, res, next) => {
  console.log("file path recorded audio:", req.file.path);

  let inputpath = req.file.originalname
    .replace(/ +/g, "")
    .replace(/\.[^/.]+$/, ".wav");
  const outputpath =
    "public/audio/denoisedAudio/output-" +
    req.file.originalname.replace(/ +/g, "").replace(/\.[^/.]+$/, ".wav");
  const outputFilePath =
    "audio/denoisedAudio/output-" +
    req.file.originalname.replace(/ +/g, "").replace(/\.[^/.]+$/, ".wav");

  //if (req.file) {
  const result = await denoise(
    "public/python/voicecleaning_modules/denoise.py",
    req.file.path,
    outputpath
  );
  res.status(201).json({
    status: "success",
    data: {
      outputFilePath: outputFilePath,
    },
  });
});

exports.translate = catchAsync(async (req, res, next) => {
  const LanguageCode = getLanguage(req);
  console.log("LanguageCode", LanguageCode);
  const data = await translatte(req.body.TextToTranslate, { to: LanguageCode });
  let translatedData = data.text;
  const translatedPaths = req.body.subtitlesArray.map(
    (file) =>
      `public/audio/STT/translated_subs/translated-${file.match(/[^\\/]+$/)[0]}`
  );

  const originalPaths = req.body.subtitlesArray.map(
    (file) => `public/audio/STT/text/${file.match(/[^\\/]+$/)[0]}`
  );

  // ✅ Translation tasks, each returning a promise
  const translateTasks = [
    translatefiles.translateSRT(
      originalPaths[0],
      translatedPaths[0],
      LanguageCode
    ),
    translatefiles.translateVTT(
      originalPaths[1],
      translatedPaths[1],
      LanguageCode
    ),
    translatefiles.translateJSON(
      originalPaths[2],
      translatedPaths[2],
      LanguageCode
    ),
    translatefiles.translateTSV(
      originalPaths[3],
      translatedPaths[3],
      LanguageCode
    ),
    translatefiles.translateTXT(
      originalPaths[4],
      translatedPaths[4],
      LanguageCode
    ),
  ];

  await Promise.all(translateTasks); // ✅ Ensures all translations finish before responding!

  res.status(201).json({
    status: "success",
    translatedPaths: translatedPaths,
    data: { translatedData },
  });
});
