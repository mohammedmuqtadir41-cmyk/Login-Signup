const express = require("express");
const router = express.Router();

const {
  signup,
  signin,
  forgot,
  reset,
} = require("../controllers/auth.controllers");

const { validateSignin, validateSignup} = require("../middleware/auth.middleware")

router.post("/signup", validateSignup, signup);

router.post("/signin", validateSignin, signin);

router.post("/forgot-password", forgot);

router.post("/reset-password", reset);

module.exports = router;
