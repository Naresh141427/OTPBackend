const db = require("../config/db")

const getLatestValidOtp = async(phone, purpose) => {

    const [rows] = await db.execute(
        `
            SELECT id,phone,otp_hash,expires_at,created_at
            FROM otp_verifications
            WHERE
                phone = ? AND 
                purpose = ? AND
                is_used = false
            ORDER BY
                created_at DESC
            LIMIT 1
        
        `,
        [phone, purpose]
    )

    return rows[0]
}


const markOtpAsUsed = async (id) => {
    await db.execute(
        `
            UPDATE otp_verifications
            SET is_used = true
            WHERE
                id = ?
        `,
        [id]
    )
}

module.exports = {
    getLatestValidOtp,
    markOtpAsUsed
}