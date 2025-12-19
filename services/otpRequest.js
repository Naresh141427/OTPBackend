const db = require("../config/db")
const  hashOtp  = require("../config/hashOtp")
const otpGenerator  = require("../config/otp")
const  sendOtpSms  = require("./smsService")

const requestOtpService = async (phone, purpose) => {

    const otp = otpGenerator()
    const hashedOtp = hashOtp(phone, otp)

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    await db.execute(
        `
            UPDATE otp_verifications
            SET is_used = true
            wHERE phone = ? AND purpose = ? AND is_used = false
        `,
        [phone, purpose]
    )

    await db.execute(
        `
            INSERT INTO otp_verifications(phone,otp_hash,purpose,expires_at)
            VALUES (?, ?, ?, ?)
        `,
        [phone, hashedOtp, purpose ,expiresAt]
    )

    await sendOtpSms(phone, otp)
}

module.exports = {requestOtpService}