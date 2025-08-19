const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    }
});

const sendOtp = async (email, otp) => {
    const emailDetail = {
        from: process.env.EMAIL,
        to: email,
        subject: "Your OTP for Password Reset",
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px; background-color: #f9f9f9;">
            <h2 style="text-align: center; color: #4CAF50;">Password Reset Request</h2>
            <p>Hello,</p>
            <p>We received a request to reset your password. Please use the OTP below to proceed:</p>
            <div style="text-align: center; margin: 20px 0;">
                <span style="display: inline-block; background-color: #4CAF50; color: white; padding: 10px 20px; font-size: 24px; border-radius: 5px;">
                    ${otp}
                </span>
            </div>
            <p>This OTP is valid for the next 10 minutes.</p>
            <p>If you did not request a password reset, you can safely ignore this email.</p>
            <br>
            <p>Thanks,<br>The Support Team</p>
        </div>
        `
    };

    try {
        await transporter.sendMail(emailDetail);
        console.log("OTP email sent to", email);
    } catch (error) {
        console.error("Failed to send OTP email:", error);
    }
};

module.exports = {sendOtp};
