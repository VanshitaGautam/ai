const nodemailer = require("nodemailer")

exports.sendEmail = async (to, summary) => {

  const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }

  })

  await transporter.sendMail({

    from: process.env.EMAIL_USER,
    to: to,
    subject: "Sales Summary Report",
    text: summary

  })

}