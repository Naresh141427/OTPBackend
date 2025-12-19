const crypto = require("crypto")

function otpGenerator(){
    return crypto.randomInt(100000, 1000000).toString()
}

module.exports = otpGenerator