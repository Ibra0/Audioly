const express = require("express");
const router = express.Router();
const studioController = require("../controllers/studio/studioController");
const studioVoiceClonningController = require("../controllers/studio/voiceclonningController");
const homeController = require("../controllers/home/homeController");
const authController = require("../controllers/authController");


router.use(authController.protect);

router.get("/studio",  studioController.getStudioPage);
router.get("/voicelist",  studioController.getStudioVoiceListPage);
router.get("/texttospeech",  studioController.getTexttoSpeechPage);
router.get("/Speechtotext",  studioController.getspeechToTextPage);
router.get("/voiceover",  studioController.getvoiceover);
router.get("/voicecloning",   studioController.getvoicecloning);
router.get("/voiceisolator",  studioController.getvoiceisolator);
router.get("/voicedesign",  studioController.getvoicedesign);
router.get("/voicedubbing",  studioController.getvoicedubbing);
router.get("/addvideosubtitle",  studioController.getaddvideosubtitle);

router.post(
  "/voicecloning",
  
  studioVoiceClonningController.voiceCloningdeleteFiles,
  homeController.uploadAudio,
  homeController.convertWebmToWav,
  studioVoiceClonningController.voiceCloning
);

router.delete(
  "/deletefilevoiceisolator",

  homeController.VoiceIsolatorDeleteFiles,
);

module.exports = router;