
module.exports = {

    DB:{
        HOST: process.env.DB_HOST,
        USER: process.env.DB_USER,
        PASSWORD: process.env.DB_PASSWORD,
        NAME: process.env.DB_NAME,
        PORT: Number(process.env.DB_PORT),
    },

    JWT:{
        SECRET: process.env.JWT_SECRET,
        EXPIRES: process.env.JWT_EXPIRES_IN
    },

    PORT: Number(process.env.PORT),

    OTP:{
        SECRET: process.env.OTP_SECRET
    },

    SMS:{
        TWILIO_SID: process.env.TWILIO_ACCOUNT_SID,
        TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,
        TWILIO_PHONE: process.env.TWILIO_PHONE_NUMBER
    },

    NODE_ENV: process.env.NODE_ENV


}