const crypto = require("crypto");
const env = require("./env");

function hashOtp(phone, otp){
    return crypto
        .createHmac("sha256", env.OTP.SECRET)
        .update(`${otp}: ${phone}`)
        .digest('hex')
}

module.exports = hashOtp