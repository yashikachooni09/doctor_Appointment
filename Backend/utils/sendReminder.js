const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD
  }
});

const sendReminder = async (email, patientName, doctorName, date, time, type = "confirmed") => {
  let subject, htmlContent;

  if (type === "confirmed") {
    subject = "Appointment Confirmed - Prescripto";
    htmlContent = `
      <p>Dear ${patientName},</p>
      <p>Your appointment with Dr. ${doctorName} has been <strong>confirmed</strong>.</p>
      <p><strong>Date:</strong> ${date}<br>
         <strong>Time:</strong> ${time}<br>
         <strong>Location:</strong> Prescripto Clinic / Online</p>
      <p>Please arrive at least 10 minutes before your appointment.</p>
      <p>Regards,<br>Prescripto Team</p>
    `;
  } else if (type === "cancelled") {
    subject = "Appointment Cancelled - Prescripto";
    htmlContent = `
      <p>Dear ${patientName},</p>
      <p>Your appointment with Dr. ${doctorName} on ${date} at ${time} has been <strong>cancelled</strong>.</p>
      <p>Regards,<br>Prescripto Team</p>
    `;
  }

  try {
    await transporter.sendMail({
      from: `"Prescripto" <${process.env.EMAIL}>`,
      to: email,
      subject,
      html: htmlContent
    });
    console.log("Email sent to", email);
  } catch (err) {
    console.error("Failed to send email:", err.message);
  }
};

module.exports = { sendReminder };
