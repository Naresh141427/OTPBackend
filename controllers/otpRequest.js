const {validationResult} = require("express-validator")
const { requestOtpService } = require("../services/otpRequestService")




const requestOtp = async(req, res) => {

    try {
        const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({
            error: errors.array()
        })
    }

    const {phone, purpose="login"} = req.body

    await requestOtpService(phone, purpose)

    res.status(200).json({
        message: "OTP sent successfully"
    })
    
        
    } catch (err) {
        console.error("Error while reqesting otp", err.message);
        if(err.message === "An unexpired OTP already exists for this phone number and purpose"){
            return res.status(400).json({
                message: err.message
            })
        }
        
    }

}

module.exports = {requestOtp}