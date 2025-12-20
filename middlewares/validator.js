const {body} = require("express-validator")
const normalizePhone = require("../config/phoneFormat")

// normalize phone in request body before validators run
const phoneNormalizer = (req, res, next) => {
    if (req && req.body && req.body.phone !== undefined) {
        req.body.phone = normalizePhone(req.body.phone)
    }
    next()
}

const otpRequestValidator =[
    body("phone").notEmpty().withMessage("phone number required")
]

const otpVerifyValidator = [
    body("phone").notEmpty().withMessage("phone number required"),
    body("otp").notEmpty().withMessage("otp required").trim()
]

module.exports =  {otpRequestValidator, otpVerifyValidator, phoneNormalizer}