const crypto = require("crypto");
const env = require("./env");

function hashOtp(phone, otp){
    return crypto
        .createHmac("sha256", env.OTP.SECRET)
        .update(`${phone}:${otp}`)
        .digest('hex')
}

module.exports = hashOtp