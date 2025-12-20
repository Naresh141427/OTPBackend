const db = require("../config/db")
const  hashOtp  = require("../config/hashOtp")
const otpGenerator  = require("../config/otp")
const  sendOtpSms  = require("./smsService")
const otpModel = require("../models/otpModel")

const normalizePhone = require("../config/phoneFormat")

const requestOtpService = async (phone, purpose) => {
    const phoneNormalized = normalizePhone(phone)
    const otpRecord = await otpModel.getLatestValidOtp(phoneNormalized, purpose)

    const otp = otpGenerator()
    const hashedOtp = hashOtp(phoneNormalized, otp)

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    const result = await otpModel.createOtpRecord(phoneNormalized, hashedOtp, purpose ,expiresAt)
    
    if(result === 0){
        throw new Error("Failed to create OTP record")
    }

    await sendOtpSms(phoneNormalized, otp)
}

module.exports = {requestOtpService}