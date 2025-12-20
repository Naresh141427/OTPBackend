const twilio = require("twilio")
const env = require("../config/env")

const client = twilio(
    env.SMS.TWILIO_SID,
    env.SMS.TWILIO_AUTH_TOKEN

)


async function sendOtpSms(phone,otp){
    if(env.NODE_ENV === "production"){
        try {

            const message = await client.messages.create({
                body: `Your OTP for edupro login ${otp}, valid for 5 min.`,
                from: env.SMS.TWILIO_PHONE,
                to: phone.toString().startsWith("+") ? phone : `+91${phone}`
            })

            console.log(message.sid)
            return message.sid
        
        
        } catch (err) {
            console.log("Error while sending otp: ", err.message)
            
        }
    }else{
        console.log(`Your OTP for edupro login ${otp}, valid for 5 min.`)
    }
}

module.exports = sendOtpSms