const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");
const authController = require("../controllers/authController");

router.post("/signup", authController.SignUp);
router.post("/login", authController.login);
router.get("/logout", authController.logout);

router.post("/forgotPassword", authController.forgotPassword);
router.patch("/resetPassword/:token", authController.resetPassword);
router.patch(
  "/updatepassword",
  authController.protect,
  authController.updatePassword
);

router.use(authController.protect);

router.get(
  "/me",
  authController.protect,
  usersController.getMe,
  usersController.getUser
);
router.patch(
  "/updateMe",
  usersController.uploadUserPhoto,
  usersController.resizeUserPhoto,
  authController.protect,
  usersController.updateMeUser
);
router.delete("/deleteMe", authController.protect, usersController.deleteMe);

router
  .route("/")
  .get(authController.protect,authController.restrictTo("admin"),usersController.getAllUsers)
  .delete(
    authController.protect,
    authController.restrictTo("admin"),
    usersController.deleteAllUsers
  );

router
  .route("/:id")
  .get(usersController.getUser)
  .patch(usersController.updateUser)
  .delete(
    authController.protect,
    authController.restrictTo("admin"),
    usersController.deleteUser
  );

module.exports = router;
