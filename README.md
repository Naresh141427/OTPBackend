# OTP Verification System

A Node.js-based OTP (One-Time Password) verification system using Express, MySQL, and Twilio for SMS delivery.

## Features

- Request OTP via SMS for user authentication
- Verify OTP with secure hashing
- Database storage for OTP management
- Environment-based configuration (production/development)
- Input validation using express-validator

## Prerequisites

- Node.js (v14 or higher)
- MySQL database
- Twilio account with SMS capabilities

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd otp-verification
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   - Create a MySQL database named `edupro_database`
   - Create the `otp_verifications` table:
     ```sql
     CREATE TABLE otp_verifications (
         id INT AUTO_INCREMENT PRIMARY KEY,
         phone VARCHAR(15) NOT NULL,
         otp_hash VARCHAR(255) NOT NULL,
         purpose VARCHAR(50) DEFAULT 'login',
         expires_at DATETIME NOT NULL,
         is_used BOOLEAN DEFAULT FALSE,
         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );
     ```

4. Configure environment variables:
   - Copy `.env` file and update the values:
     ```
     PORT=30001
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=edupro_database
     DB_PORT=3306
     JWT_SECRET=your_jwt_secret
     JWT_EXPIRES_IN=15m
     OTP_SECRET=your_otp_secret
     TWILIO_ACCOUNT_SID=your_twilio_sid
     TWILIO_AUTH_TOKEN=your_twilio_auth_token
     TWILIO_PHONE_NUMBER=your_twilio_phone_number
     NODE_ENV=production  # or 'development' for testing
     ```

## Usage

### Development

Run the server in development mode:
```bash
npm run dev
```

The server will start on `http://localhost:30001`

### Production

Set `NODE_ENV=production` in `.env` and run:
```bash
node server.js
```

## API Endpoints

### Request OTP
- **POST** `/user/request-otp`
- **Body**: `{"phone": "1234567890"}` (without country code for Indian numbers)
- **Response**: `{"message": "request sent successfully"}`

### Verify OTP
- **POST** `/user/verify-otp`
- **Body**: `{"phone": "1234567890", "otp": "123456"}`
- **Response**: Success or error message

## Testing

### With Real SMS (Production)
- Ensure Twilio account is set up with balance
- For trial accounts, verify recipient phone numbers in Twilio console
- Set `NODE_ENV=production`

### Without Sending SMS (Development)
- Set `NODE_ENV=development` or any value except "production"
- OTP will be logged to console instead of sending SMS
- Useful for testing with sample numbers

## Project Structure

```
├── config/
│   ├── db.js          # Database connection
│   ├── env.js         # Environment variables
│   ├── otp.js         # OTP generation
│   └── hashOtp.js     # OTP hashing
├── controllers/
│   ├── otpRequest.js      # OTP request handler
│   └── otpVerification.js # OTP verification handler
├── middlewares/
│   └── validator.js   # Input validation
├── models/
│   └── userModel.js   # User model (if used)
├── repositories/
│   └── otpRepository.js # OTP data access
├── routes/
│   └── userRouter.js  # User routes
├── services/
│   ├── otpRequest.js      # OTP request service
│   ├── otpVerificationService.js # OTP verification service
│   └── smsService.js      # SMS sending service
├── .env               # Environment variables
├── app.js             # Express app setup
├── package.json       # Dependencies
└── server.js          # Server entry point
```

## Security Notes

- OTPs are hashed before storage
- Previous OTPs are marked as used when requesting new ones
- OTPs expire after 5 minutes
- JWT tokens are used for authentication (if implemented)

## Dependencies

- express: Web framework
- mysql2: MySQL client
- twilio: SMS service
- express-validator: Input validation
- crypto: Hashing utilities
- dotenv: Environment variables

## License

ISC