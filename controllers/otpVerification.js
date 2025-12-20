const {validationResult} = require("express-validator")
const otpVerificationService = require("../services/otpVerificationService")



const verifyOtp = async (req, res) => {
    
    try {

        const errors = validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({
                error: errors.array()
            })
        }

        const {phone, purpose="login", otp} = req.body
        
        const result = await otpVerificationService(phone, purpose, otp)
        if(result){
            return res.status(200).json({
                message: "OTP Verified successfully"
            })
        }

        return res.status(500).json({
            message:"Internal server error"
        })

        
    } catch (err) {
        console.log("Error while verifying OTP: ", err.message)

        if(err.message === "OTP not found or already used"){
            return res.status(400).json({
            message:err.message
            })
        }

        if(err.message === "OTP expired"){
            return res.status(400).json({
            message:err.message
            })
        }

        if(err.message === "Invalid OTP"){
            return res.status(400).json({
            message:err.message
            })
        }


        return res.status(500).json({
            message:"Internal server error"
        })

    }
}

module.exports = verifyOtp