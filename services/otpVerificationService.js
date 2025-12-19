const hashOtp = require("../config/hashOtp")
const { getLatestValidOtp, markOtpAsUsed } = require("../repositories/otpRepository")




const otpVerificationService = async (phone, purspose, otp)=>{

    const otpRecord = await getLatestValidOtp(phone, purspose)

    if(!otpRecord){
        throw new Error("OTP not found or already used")
    }

    if(otpRecord.expires_at < new Date()){
        throw new Error("OTP expired")
    }

    const hashUserOtp = hashOtp(phone, otp)
    if(hashUserOtp !== otpRecord.otp_hash){
        throw new Error("Invalid OTP")
    }

    await markOtpAsUsed(otpRecord.id)

    return true

}

module.exports = otpVerificationService