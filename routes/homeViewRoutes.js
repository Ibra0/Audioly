const express = require("express");
const router = express.Router();
const homeController = require("../controllers/home/homeController");
const TTSController = require("../controllers/home/TTSController");
const voicechangerController = require("../controllers/home/voiceChangerController");
const voiceDubbingController = require("../controllers/home/voiceDubbingController");
const voiceDesignController = require("../controllers/home/voiceDesignController");
const authController = require("../controllers/authController");


router.use(authController.isLoggedIn);
router.get("/homepage", homeController.getHomePage);
router.get("/login", homeController.getLoginPage);
router.get("/forgotpassword", homeController.getForgotPasswordPage);
router.get("/signup", homeController.getSignupPage);
router.post("/homepage/ai", TTSController.postAIText);
router.post(
  "/homepage/inputbox",
  TTSController.TTSdeleteFiles,
  TTSController.postInputToSpeech
);
router.post("/homepage/voicedesign", voiceDesignController.voiceDesignPost);

router.post(
  "/homepage/translate",
  homeController.STTtranslationDeleteFiles,
  homeController.translate
);

router.post(
  "/homepage/voicechanger",

  voicechangerController.VoiceChangerdeleteFiles,
  homeController.uploadAudio,
  homeController.convertWebmToWav,
  voicechangerController.voiceChanger
);
router.post(
  "/homepage/voiceDubbing",
  voiceDubbingController.voiceDubbingdeleteFiles,
  homeController.uploadAudio,
  homeController.convertWebmToWav,
  voiceDubbingController.voiceDubbing
);

router.post(
  "/homepage/STT",
  homeController.STTdeleteFiles,
  homeController.uploadAudio,
  homeController.convertWebmToWav,
  homeController.postUploadAudio
);
router.post(
  "/homepage/VC",
  homeController.VCdeleteFiles,
  homeController.uploadAudio,
  homeController.convertWebmToWav,
  homeController.postVCUploadAudio
);

router.post(
  "/homepage/VT",
  homeController.deleteVideoFiles,
  homeController.uploadVideo,
  homeController.postUploadVideo
);
module.exports = router;
