const db = require("../config/db")

module.exports = {

    async createOtpRecord(phone, hashedOtp, purpose ,expiresAt){
        const [result] = await db.execute(
        `
            INSERT INTO otp_verifications(phone,otp_hash,purpose,expires_at)
            VALUES (?, ?, ?, ?)
        `,
        [phone, hashedOtp, purpose ,expiresAt]
        )

        return result.affectedRows
    },

    async getLatestValidOtp (phone, purpose)  {

    const [rows] = await db.execute(
        `
            SELECT *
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
},


async markOtpAsUsed (id) {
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

    
}