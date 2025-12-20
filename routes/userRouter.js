const express = require("express")
const { requestOtp } = require("../controllers/otpRequest")
const {otpRequestValidator, otpVerifyValidator} = require("../middlewares/validator")
const {phoneNormalizer} = require("../middlewares/validator")
const verifyOtp = require("../controllers/otpVerification")

const router = express.Router()

router.post("/request-otp", phoneNormalizer, otpRequestValidator, requestOtp)
router.post("/verify-otp", phoneNormalizer, otpVerifyValidator, verifyOtp)

module.exports = router