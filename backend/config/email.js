const nodemailer = require("nodemailer")

const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail", 
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASS, 
    },
  })
}

const sendContactEmail = async (contactData) => {
  const transporter = createTransporter()

  try {
    const mailOptions = {
      from: `"Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${contactData.name}</p>
        <p><strong>Email:</strong> ${contactData.email}</p>
        <p><strong>Message:</strong></p>
        <p>${contactData.message}</p>
        <p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
      `,
    }

    const info = await transporter.sendMail(mailOptions)
    console.log("Email sent: ", info.response)
  } catch (error) {
    console.error("Failed to send email:", error)
  }
}

module.exports = { sendContactEmail }
