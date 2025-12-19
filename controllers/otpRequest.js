const {validationResult} = require("express-validator")
const { requestOtpService } = require("../services/otpRequest")



const requestOtp = async(req, res) => {

    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({
            error: errors.array()
        })
    }

    const {phone, purpose="login"} = req.body

    await requestOtpService(phone, purpose)

    res.status(200).json({
        message: "request sent successfully"
    })
    

}

module.exports = {requestOtp}