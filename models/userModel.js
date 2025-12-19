const db = require("../config/db")

module.exports = {

    async getuserByPhoneNumber(phone){

        const [rows] = await db.execute(
            "SELECT * FROM otp_verifications WHERE phone = ?",
            [phone]
        )

        return rows[0]
    }
}