const catchAsync = require("../../utils/catchAsync");

exports.getStudioPage = catchAsync(async (req, res, next) => {
  res.status(200).render("studio", {
    title: "Audioly Studio",
  });
});

exports.getStudioVoiceListPage = catchAsync(async (req, res, next) => {
  res.status(200).render("voiceListView", {
    title: "Audioly Voice List",
  });
});

exports.getTexttoSpeechPage = catchAsync(async (req, res, next) => {
  res.status(200).render("textToSpeech", {
    title: "Audioly | Text To Speech",
  });
});
exports.getspeechToTextPage = catchAsync(async (req, res, next) => {
  res.status(200).render("speechToText", {
    title: "Audioly | Speech To Text",
  });
});
exports.getvoiceover = catchAsync(async (req, res, next) => {
  res.status(200).render("voiceover", {
    title: "Audioly | Voiceover",
  });
});
exports.getvoicecloning = catchAsync(async (req, res, next) => {
  res.status(200).render("voicecloning", {
    title: "Audioly | Voice Cloning",
  });
});
exports.getvoiceisolator = catchAsync(async (req, res, next) => {
  res.status(200).render("voiceisolator", {
    title: "Audioly | Voice Isolator",
  });
});
exports.getvoicedesign = catchAsync(async (req, res, next) => {
  res.status(200).render("voicedesign", {
    title: "Audioly | Voice Design",
  });
});
exports.getvoicedubbing = catchAsync(async (req, res, next) => {
  res.status(200).render("voicedubbing", {
    title: "Audioly | Voice Dubbing",
  });
});
exports.getaddvideosubtitle = catchAsync(async (req, res, next) => {
  res.status(200).render("addvideosubtitle", {
    title: "Audioly | Add Video Subtitle",
  });
});