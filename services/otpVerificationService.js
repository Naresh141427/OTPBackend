const hashOtp = require("../config/hashOtp")
const otpModel = require("../models/otpModel")





const normalizePhone = require("../config/phoneFormat")

const otpVerificationService = async (phone, purpose, otp)=>{
    const phoneNormalized = normalizePhone(phone)
    const otpRecord = await otpModel.getLatestValidOtp(phoneNormalized, purpose)

    if(!otpRecord){
        throw new Error("OTP not found or already used")
    }

    if(otpRecord.expires_at < new Date()){
        throw new Error("OTP expired")
    }

    const hashUserOtp = hashOtp(phoneNormalized, otp)
    if(hashUserOtp !== otpRecord.otp_hash){
        throw new Error("Invalid OTP")
    }

    await otpModel.markOtpAsUsed(otpRecord.id)

    return true

}

module.exports = otpVerificationService