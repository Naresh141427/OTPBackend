const {body} = require("express-validator")

const otpRequestValidator =[
    body("phone").notEmpty().withMessage("phone number required")
]

const otpVerifyValidator = [
    body("phone").notEmpty().withMessage("phone number required"),
    body("otp").notEmpty().withMessage("otp required")
]

module.exports =  {otpRequestValidator, otpVerifyValidator}